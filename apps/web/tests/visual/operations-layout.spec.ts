import { test, expect, type Page } from '@playwright/test';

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
