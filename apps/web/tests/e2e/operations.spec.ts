import { test, expect } from '@playwright/test';
test('legacy private routes converge on the disabled-by-default secure portal',async({page})=>{
  for(const path of ['/admin-verify','/setup-tfa','/secure-dashboard','/dashboard/certificates','/dashboard/certificate-list','/dashboard/verify']) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/admin-login$/);
    await expect(page.getByRole('heading',{name:'Secure administration is not enabled'})).toBeVisible();
    await expect(page.getByRole('button',{name:'Sign in with Google'})).toHaveCount(0);
  }
  const result=await page.request.get('/api/operations?op=list');
  expect(result.status()).toBe(503);
});
test('legacy QR links render minimal verification result and distinguish service failure',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.route('**/api/operations?op=verify&code=DIL-QA',route=>route.fulfill({json:{valid:true,certId:'DIL-QA',course:'Synthetic Training',issuedDate:'2026-12-02'}}));
  await page.goto('/verify/DIL-QA');
  await expect(page.getByText('Valid certificate',{exact:true})).toBeVisible();
  await expect(page.getByText('Recipient details are private.')).toBeVisible();
  await expect(page.getByText('Synthetic Training')).toBeVisible();
  await page.unrouteAll();
  await page.route('**/api/operations?op=verify&code=DIL-QA',route=>route.fulfill({status:502,json:{error:'Unavailable'}}));
  await page.getByRole('button',{name:'Verify certificate'}).click();
  await expect(page.getByText('Verification is currently unavailable.')).toBeVisible();
  await expect(page.getByText('Certificate not found')).toHaveCount(0);
});

test('operations pages share the brand chrome, theme preference and responsive layout', async ({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/admin-login');
  await expect(page.getByRole('link',{name:'Dev Innovations Labs home'})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Certificate administration'})).toBeVisible();
  await expect(page.getByRole('button',{name:'Sign in with Google'})).toHaveCount(0);
  await page.getByRole('button',{name:'Light mode'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await expect(page.getByRole('link',{name:'Verify a certificate'})).toBeVisible();
  await page.getByRole('link',{name:'Verify a certificate'}).click();
  await expect(page).toHaveURL(/\/verify$/);
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await expect(page.getByRole('heading',{name:'Certificate verification'})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.getByRole('button',{name:'Light mode'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
});

test('certificate lookup validates input and separates unknown certificate from service errors', async ({page})=>{
  await page.goto('/verify');
  const field=page.getByLabel('Certificate ID');
  await field.fill('bad code!');
  await page.getByRole('button',{name:'Verify certificate'}).click();
  await expect(page.getByRole('main').getByRole('alert')).toContainText('letters');
  await expect(page).toHaveURL(/\/verify$/);
  await page.route('**/api/operations?op=verify&code=DIL-UNKNOWN',route=>route.fulfill({json:{valid:false}}));
  await field.fill('DIL-UNKNOWN');
  await page.getByRole('button',{name:'Verify certificate'}).click();
  await expect(page).toHaveURL(/\/verify\/DIL-UNKNOWN$/);
  await expect(page.getByRole('heading',{name:'Certificate not found'})).toBeVisible();
  await expect(page.getByText('Recipient details are private.')).toHaveCount(0);
});

test('public verification renders a readable result in both themes and sizes',async({page},testInfo)=>{
  await page.route('**/api/operations?op=verify&code=DIL-QA',route=>route.fulfill({json:{valid:true,certId:'DIL-QA',course:'Synthetic Training',issuedDate:'2026-12-02'}}));
  for(const width of [1440,390]) {
    await page.setViewportSize({width,height:900});
    await page.goto('/verify/DIL-QA');
    await expect(page.getByRole('heading',{name:'Valid certificate'})).toBeVisible();
    for(const theme of ['dark','light'] as const) {
      if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:'Light mode'}).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await page.screenshot({path:testInfo.outputPath('verify-'+width+'-'+theme+'.png'),fullPage:true});
    }
  }
});

test('published certificate PNG appears on verification page and unavailable images do not invalidate the certificate',async({page})=>{
  const png=Buffer.from(await page.evaluate(()=>{const canvas=document.createElement('canvas');canvas.width=600;canvas.height=400;const context=canvas.getContext('2d')!;context.fillStyle='#03b1e3';context.fillRect(0,0,600,400);context.fillStyle='white';context.font='30px sans-serif';context.fillText('SYNTHETIC CERTIFICATE',20,100);return canvas.toDataURL('image/png').split(',')[1]!;}),'base64');
  let published=true,imageRequests=0;
  await page.route('**/api/operations?op=verify&code=DIL-QA-IMAGE',route=>route.fulfill({json:{valid:true,certId:'DIL-QA-IMAGE',course:'Synthetic Training',issuedDate:'2026-12-03',imagePreviewEnabled:true}}));
  await page.route('**/api/operations?op=image&code=DIL-QA-IMAGE',route=>{imageRequests++;expect(route.request().headers()['authorization']).toBeUndefined();return published?route.fulfill({contentType:'image/png',body:png}):route.fulfill({status:404,json:{error:'Unavailable'}});});
  await page.setViewportSize({width:390,height:844});
  await page.goto('/verify/DIL-QA-IMAGE');
  await expect(page.getByRole('heading',{name:'Valid certificate'})).toBeVisible();
  const image=page.getByRole('img',{name:'Published certificate artwork for DIL-QA-IMAGE'});
  await expect(image).toBeVisible();
  await expect.poll(()=>image.evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBe(600);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  published=false;
  await page.getByRole('button',{name:'Verify certificate'}).click();
  await expect(page.getByText('No certificate image has been published for this ID.')).toBeVisible();
  await expect(page.getByRole('heading',{name:'Valid certificate'})).toBeVisible();
  await expect(image).toHaveCount(0);expect(imageRequests).toBe(2);
  await page.route('**/api/operations?op=verify&code=DIL-INVALID-IMAGE',route=>route.fulfill({json:{valid:false,imagePreviewEnabled:true}}));
  await page.goto('/verify/DIL-INVALID-IMAGE');
  await expect(page.getByRole('heading',{name:'Certificate not found'})).toBeVisible();
  await expect(page.getByRole('region',{name:'Certificate image'})).toHaveCount(0);
});
