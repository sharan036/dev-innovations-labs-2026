import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';

async function theme(page:Page,value:'dark'|'light'){
  const current=await page.locator('html').getAttribute('data-theme');
  if(current!==value)await page.getByRole('button',{name:'Light mode'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme',value);
}

for(const width of [390,1440]) {
  test('login, TOTP and dashboard layouts remain usable in both themes at '+width+'px',async({page},testInfo)=>{
    await page.setViewportSize({width,height:900});
    for(const value of ['dark','light'] as const) {
      await page.goto('/ui-fixture?screen=login');
      await theme(page,value);
      await expect(page.getByRole('button',{name:'Sign in with Google'})).toBeVisible();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await page.screenshot({path:testInfo.outputPath('login-'+value+'.png'),fullPage:true});
      await page.getByRole('button',{name:'Sign in with Google'}).click();
      await page.getByRole('button',{name:'Generate setup QR'}).click();
      await expect(page.getByAltText('Authenticator setup QR')).toBeVisible();
      await expect(page.getByText('SYNTHETIC-TEST-ONLY')).not.toBeVisible();
      await expect(page.getByRole('button',{name:'Verify & enroll'})).toBeDisabled();
      await page.screenshot({path:testInfo.outputPath('enrollment-'+value+'.png'),fullPage:true});
      await page.getByText('Enter setup key manually').click();
      await expect(page.getByText('SYNTHETIC-TEST-ONLY')).toBeVisible();
      await page.getByLabel('Six-digit code').fill('123456');
      await expect(page.getByRole('button',{name:'Verify & enroll'})).toBeEnabled();
      await page.goto('/ui-fixture?screen=challenge');
      await theme(page,value);
      await page.getByLabel('Six-digit code').fill('123456');
      await expect(page.getByRole('button',{name:'Verify',exact:true})).toBeEnabled();
      await page.screenshot({path:testInfo.outputPath('challenge-'+value+'.png'),fullPage:true});
      await page.getByRole('button',{name:'Verify',exact:true}).click();
      await expect(page.getByRole('heading',{name:'Existing certificates'})).toBeVisible();
      await page.getByLabel('Search certificates').fill('not a match');
      await expect(page.getByText('No records match your search.')).toBeVisible();
      await page.getByLabel('Search certificates').fill('Synthetic');
      await expect(page.getByRole('table')).toBeVisible();
      await page.getByLabel('Recipient',{exact:true}).fill('Synthetic Recipient');
      await page.getByLabel('Course',{exact:true}).fill('Synthetic Training');
      await page.getByRole('button',{name:'Issue certificate & generate QR'}).click();
      await expect(page.getByRole('link',{name:'Download QR'})).toHaveAttribute('download','DIL-QA-FIXTURE-qr.png');
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await page.screenshot({path:testInfo.outputPath('dashboard-'+value+'.png'),fullPage:true});
      await page.getByRole('button',{name:'Sign out'}).click();
      await expect(page.getByRole('button',{name:'Sign in with Google'})).toBeVisible();
      await expect(page.getByRole('table')).toHaveCount(0);
    }
  });
}

test('existing certificate image is composed, downloaded, archived, published/hidden, and saved to mock Drive', async({page},testInfo)=>{
  await page.setViewportSize({width:390,height:900});
  let archived=0;const publications:boolean[]=[];
  await page.route('**/api/operations?op=imageVisibility',route=>{const request=route.request();expect(request.headers()['authorization']).toBe('Bearer synthetic-admin-token');const body=request.postDataJSON();expect(body.certId).toBe('DIL-QA-EXISTING');publications.push(body.public);return route.fulfill({json:{certId:body.certId,public:body.public}});});
  const objectPath='gs://heartfelt-6a946.firebasestorage.app/certificates/dil-v2/DIL-QA-EXISTING.png';
  await page.route('**/api/operations?op=archive&certId=DIL-QA-EXISTING',async route=>{
    archived++;const request=route.request();expect(request.method()).toBe('POST');expect(request.headers()['authorization']).toBe('Bearer synthetic-admin-token');expect(request.headers()['content-type']).toBe('image/png');expect(request.postDataBuffer()?.subarray(0,8)).toEqual(Buffer.from([137,80,78,71,13,10,26,10]));
    await route.fulfill({json:{saved:true,certId:'DIL-QA-EXISTING',objectPath}});
  });
  await page.route('https://accounts.google.com/gsi/client',route=>route.fulfill({contentType:'application/javascript',body:`window.google={accounts:{oauth2:{initTokenClient:(options)=>({requestAccessToken:()=>options.callback({access_token:'synthetic-drive-token',scope:'https://www.googleapis.com/auth/drive.file'})})}}};`}));
  const uploads:string[]=[];
  await page.route('https://www.googleapis.com/upload/drive/v3/files?**',async route=>{
    const request=route.request();
    uploads.push(request.method());
    expect(request.headers()['authorization']).toBe('Bearer synthetic-drive-token');
    if(request.method()==='POST') {
      expect(request.postDataJSON()).toEqual({name:'DIL-QA-EXISTING.png',mimeType:'image/png'});
      await route.fulfill({status:200,headers:{'access-control-allow-origin':'*','access-control-expose-headers':'Location',Location:'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&upload_id=fixture'}});
    } else {
      expect(request.method()).toBe('PUT');
      expect(request.headers()['content-type']).toBe('image/png');
      await route.fulfill({json:{id:'syntheticFileId',name:'DIL-QA-EXISTING.png'},headers:{'access-control-allow-origin':'*'}});
    }
  });
  await page.goto('/ui-fixture?screen=export');
  await page.getByLabel('Select an existing certificate').selectOption('DIL-QA-EXISTING');
  await expect(page.getByRole('link',{name:'Download QR'})).toHaveAttribute('download','DIL-QA-EXISTING-qr.png');
  const template=await page.evaluate(()=>{const canvas=document.createElement('canvas');canvas.width=900;canvas.height=650;const ctx=canvas.getContext('2d')!;ctx.fillStyle='#f7f4eb';ctx.fillRect(0,0,900,650);ctx.strokeStyle='#0086a8';ctx.lineWidth=12;ctx.strokeRect(25,25,850,600);ctx.fillStyle='#10202f';ctx.font='bold 42px sans-serif';ctx.fillText('SYNTHETIC CERTIFICATE',85,190);ctx.font='24px sans-serif';ctx.fillText('For browser testing only',100,255);return canvas.toDataURL('image/png').split(',')[1]!;});
  await page.getByLabel('Upload certificate template (PNG or JPEG)').setInputFiles({name:'synthetic.png',mimeType:'image/png',buffer:Buffer.from(template,'base64')});
  await expect(page.getByAltText('Certificate preview with verification QR')).toBeVisible();
  await expect(page.getByText('900 × 650 px')).toBeVisible();
  const pngDownload=page.waitForEvent('download');await page.getByRole('link',{name:'Download PNG'}).click();const png=await pngDownload;expect(png.suggestedFilename()).toBe('DIL-QA-EXISTING.png');expect(readFileSync(await png.path()).subarray(0,8)).toEqual(Buffer.from([137,80,78,71,13,10,26,10]));
  const pdfDownload=page.waitForEvent('download');await page.getByRole('button',{name:'Download PDF'}).click();const pdf=await pdfDownload;expect(pdf.suggestedFilename()).toBe('DIL-QA-EXISTING.pdf');expect(readFileSync(await pdf.path()).subarray(0,5).toString()).toBe('%PDF-');
  await page.getByRole('button',{name:'Save PNG to certificate storage'}).click();await expect(page.getByText(objectPath,{exact:true})).toBeVisible();expect(archived).toBe(1);
  const publish=page.getByRole('button',{name:'Publish image',exact:true});
  await expect(publish).toBeDisabled();
  await page.getByRole('checkbox',{name:'I have permission to make this certificate image public.'}).check();
  await publish.click();
  await expect(page.getByText('Published on the public verification page.',{exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Hide image',exact:true}).click();
  await expect(page.getByText('Hidden from public verification.',{exact:true})).toBeVisible();
  expect(publications).toEqual([true,false]);expect(archived).toBe(1);
  await expect(page.getByRole('button',{name:'Save PNG to Drive'})).toBeEnabled();
  await page.getByRole('button',{name:'Save PNG to Drive'}).click();
  await expect(page.getByRole('link',{name:'Open saved PNG in Drive'})).toHaveAttribute('href','https://drive.google.com/file/d/syntheticFileId/view');
  expect(uploads).toEqual(['POST','PUT']);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  await page.screenshot({path:testInfo.outputPath('certificate-export-mobile.png'),fullPage:true});
  await page.setViewportSize({width:1440,height:900});await theme(page,'light');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(1440);
  await expect(page.getByAltText('Certificate preview with verification QR')).toBeVisible();
  await page.screenshot({path:testInfo.outputPath('certificate-export-desktop-light.png'),fullPage:true});
  await page.getByLabel('Select an existing certificate').selectOption('DIL-QA-FIXTURE');
  await expect(page.getByAltText('Certificate preview with verification QR')).toHaveCount(0);
  await expect(page.getByRole('link',{name:'Open saved PNG in Drive'})).toHaveCount(0);
  await expect(page.getByText(objectPath,{exact:true})).toHaveCount(0);
});
