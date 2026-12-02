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
  await page.reload();
  await expect(page.getByText('Verification is currently unavailable.')).toBeVisible();
  await expect(page.getByText('Certificate not found')).toHaveCount(0);
});
