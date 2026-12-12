import { expect, test } from '@playwright/test';

test('editorial motion reveals sections once without replacing the original homepage', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('.dil-editorial')).toBeVisible();
  await expect(page.locator('.dil-halftone')).toBeVisible();
  await expect(page.locator('.innovation-scene canvas')).toHaveCount(0);
  await expect(page.locator('.hero-actions a').first()).toHaveAttribute('href', '#contact');
  const card = page.locator('#work .work-card').first();
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveAttribute('data-dil-entered', 'true');
  await page.locator('#home').scrollIntoViewIfNeeded();
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveAttribute('data-dil-entered', 'true');
  await expect(page.locator('main > section')).toHaveCount(8);
  await expect(page.locator('head meta[name="google-adsense-account"]')).toHaveAttribute('content', 'ca-pub-5438517061877572');
});

for (const width of [390, 768, 1440]) {
  test(`reduced motion and layout remain usable at ${width}px in both themes`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('.hero-copy h1')).toHaveCSS('animation-name', 'none');
    await expect(page.locator('.hero-copy h1')).toHaveCSS('opacity', '1');
    for (const theme of ['dark', 'light']) {
      if (theme === 'light') await page.getByRole('button', { name: 'Light mode' }).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
      await expect(page.locator('#contact form')).toBeVisible();
      await expect(page.locator('#hiring form')).toBeVisible();
      await expect(page.locator('.work-card')).toHaveCount(6);
    }
  });
}

test('server-rendered content remains visible without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, reducedMotion: 'reduce' });
  try {
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('.hero-copy h1')).toBeVisible();
    await expect(page.locator('#services .service')).toHaveCount(6);
    await expect(page.locator('#work .work-card').first()).toHaveCSS('opacity', '1');
  } finally { await context.close(); }
});
