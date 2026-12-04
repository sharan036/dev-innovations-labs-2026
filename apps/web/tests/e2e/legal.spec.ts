import { test, expect } from '@playwright/test';

test('legacy product policy URLs return the preserved scoped documents and canonical metadata', async ({ request }) => {
  const paths = ['/privacy-policy', '/terms'] as const;
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    expect(html).toContain('BeerMug Filling');
    expect(html).toContain('dev.labs036@gmail.com');
    expect(html).toContain('https://app-privacy-policy-generator.nisrulz.com/');
    expect(html).toContain('https://devinnovations.co.in' + path);
    expect(html).toContain('noindex');
  }
  expect(await (await request.get('/privacy-policy')).text()).toContain('2024-02-06');
  expect(await (await request.get('/terms')).text()).toContain('Changes to These Terms and Conditions');
});

test('website data-use notice is distinct and linked from both forms', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route('**/api/submission-status', route => route.fulfill({ json: { enabled: true } }));
  await page.goto('/');
  const hiring = page.locator('#hiring form');
  const contact = page.locator('#contact form');
  for (const form of [hiring, contact]) await expect(form.getByRole('link', { name: /website data-use notice/i })).toHaveAttribute('href','/legal/privacy');
  await contact.getByLabel('Full name').fill('Local Test');
  const popupPromise = page.waitForEvent('popup');
  await contact.getByRole('link', { name: /website data-use notice/i }).click();
  const notice = await popupPromise;
  await expect(notice).toHaveURL(/\/legal\/privacy$/);
  await expect(notice.getByRole('heading',{level:1})).toHaveText('Website data-use notice');
  await expect(notice.locator('main')).toContainText('theme preference');
  await expect(notice.locator('main')).toContainText('review closed inquiries after 180 days');
  await expect(notice.locator('main')).toContainText('dil-website-v2');
  await expect(notice.locator('main')).toContainText('Privacy request');
  await expect(notice.locator('main')).not.toContainText('This privacy policy applies to the BeerMug Filling app');
  await expect(notice.getByRole('link',{name:'Return home'})).toHaveAttribute('href','/#home');
  await notice.close();
  await expect(contact.getByLabel('Full name')).toHaveValue('Local Test');
});

test('former projects URL redirects to the existing work section and the old hash still has a target', async ({ request }) => {
  const response = await request.get('/projects', {maxRedirects:0});
  expect(response.status()).toBe(307);
  const target = new URL(response.headers().location!, 'https://devinnovations.co.in');
  expect(target.pathname).toBe('/');
  expect(target.hash).toBe('#work');
  const html = await (await request.get('/')).text();
  expect(html).toContain('id="projects"');
});

for (const width of [1440, 390]) {
  test(`legal pages remain readable in both themes at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion:'reduce' });
    for (const path of ['/privacy-policy','/terms','/legal/privacy']) {
      await page.goto(path);
      await expect(page.getByRole('main').getByRole('heading',{level:1})).toHaveCount(1);
      await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1)).toBeTruthy();
      await page.getByRole('button',{name:'Light mode'}).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme','light');
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1)).toBeTruthy();
      await page.getByRole('button',{name:'Light mode'}).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
    }
    await page.screenshot({path:testInfo.outputPath(`legal-${width}.png`),fullPage:true});
  });
}

test('versioned notice remains noindex and both rendered forms carry its identifier', async ({ request }) => {
  const notice = await request.get('/legal/privacy');
  expect(notice.status()).toBe(200);
  const noticeHtml = await notice.text();
  expect(noticeHtml).toContain('dil-website-v2');
  expect(noticeHtml).toContain('noindex');
  expect(noticeHtml).toContain('hr@devinnovations.co.in');
  expect(noticeHtml).toContain('18 years or older');
  expect(noticeHtml).toContain('optional phone number and LinkedIn profile');
  expect(noticeHtml).toContain('outside India');
  const home = await request.get('/');
  const html = await home.text();
  expect(html.match(/name="noticeVersion"/g)).toHaveLength(2);
  expect(html.match(/value="dil-website-v2"/g)).toHaveLength(2);
});
