import { expect, test } from '@playwright/test';

const previewPath = '/landing-preview';

test('landing preview is unavailable without the explicit preview environment', async ({ request }) => {
  test.skip(process.env.DIL_LANDING_PREVIEW === 'true' || process.env.PLAYWRIGHT_DEV_SERVER === '1', 'Preview enabled');
  expect((await request.get(previewPath)).status()).toBe(404);
});

test.describe('DIL cinematic landing candidate', () => {
  test.skip(process.env.DIL_LANDING_PREVIEW !== 'true' && process.env.PLAYWRIGHT_DEV_SERVER !== '1', 'Opt-in preview');
  test.beforeEach(async ({ page }) => {
    // Never fetch third-party media during routine automated tests.
    await page.route('https://d8j0ntlcm91z4.cloudfront.net/**', route => route.abort());
    await page.route('https://fonts.googleapis.com/**', route => route.abort());
    await page.route('https://fonts.gstatic.com/**', route => route.abort());
  });

  test('exactly two sections, brand, metadata and working destinations', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(previewPath);
    await expect(page.locator('main > section')).toHaveCount(2);
    await expect(page.locator('footer')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/SCALING\s*THE\s*PLATFORM\s*FOR\s*YOUR\s*BUSINESS/i);
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(/ABOUT\s*OUR LABS/i);
    await expect(page.getByRole('link', { name: 'Get started' })).toHaveAttribute('href', '/#contact');
    await expect(page.getByRole('link', { name: 'Learn more' })).toHaveAttribute('href', '/#services');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('video')).toHaveCount(2);
    for (const video of await page.locator('video').all()) {
      await expect(video).toHaveAttribute('loop', '');
      await expect(video).toHaveAttribute('playsinline', '');
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1440);
  });

  test('mobile menu supports selection, Escape and no horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(previewPath);
    const menu = page.locator('button[aria-controls="cinematic-menu"]');
    await expect(menu).toHaveAccessibleName('Open menu');
    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await menu.click();
    await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'About' }).click();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(page).toHaveURL(/#about$/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });

  test('reduced motion does not request videos and allows opt-in motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(previewPath);
    await expect(page.getByRole('button', { name: 'Play motion' })).toBeVisible();
    await expect(page.locator('video[src]')).toHaveCount(0);
    await page.getByRole('button', { name: 'Play motion' }).click();
    await expect(page.locator('video[src]')).toHaveCount(2);
    await page.getByRole('button', { name: 'Pause motion' }).click();
    await expect(page.locator('video[src]')).toHaveCount(0);
  });
});
