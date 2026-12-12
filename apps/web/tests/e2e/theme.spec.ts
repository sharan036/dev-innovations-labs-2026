import { test, expect } from '@playwright/test';

for (const { width, height } of [{ width: 1440, height: 900 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
  test.describe(`light edition ${width}x${height}`, () => {
    test.use({ viewport: { width, height }, reducedMotion: 'reduce', colorScheme: 'light' });

    test('renders the light palette, preserving the original landing layout and portfolio', async ({ page }, testInfo) => {
      // Full-page screenshots can be slow on software-rendered CI browsers.
      test.setTimeout(60_000);
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => {
        if (message.type() === 'error' && /hydration|didn't match/i.test(message.text())) errors.push(message.text());
      });
      await page.goto('/');
      const root = page.locator('html');
      // First visits stay dark, even on a light-mode OS.
      await expect(root).toHaveAttribute('data-theme', 'dark');
      const geometry = () => page.locator('.hero-grid, .hero h1, .hero-stripe, .service, .work-card, .product-art, .process-list, .contact-section').evaluateAll(elements =>
        elements.map(element => {
          const { x, y, width, height } = element.getBoundingClientRect();
          return [x, y + scrollY, width, height];
        }));
      await page.evaluate(() => document.fonts.ready);
      const darkGeometry = await geometry();
      await page.getByRole('button', { name: 'Light mode' }).click();
      await expect(root).toHaveAttribute('data-theme', 'light');
      await expect(root).toHaveCSS('color-scheme', 'light');
      await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(248, 252, 253)');
      await expect(page.locator('.work-card').first()).toHaveCSS('background-color', 'rgb(255, 255, 255)');
      await expect(page.getByRole('button', { name: 'Light mode' })).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#work article')).toHaveCount(6);
      await expect(page.locator('#services article')).toHaveCount(6);
      await expect(page.locator('.hero-stripe')).toContainText(/STRATEGY.*DESIGN.*ENGINEERING.*DELIVERY/s);
      await expect(page.locator('.hero-landscape')).toHaveCSS('background-image', /silicon-valley\.svg/);
      await expect(page.locator('.hero-wordmark')).toHaveCount(0);
      await expect(page.locator('.services-grid')).toHaveCSS('--dil-visible', width > 900 ? '3' : width > 600 ? '2' : '1');
      await expect(page.locator('.services-grid')).toHaveCSS('scroll-snap-type', 'x mandatory');
      const lightGeometry = await geometry();
      expect(lightGeometry).toHaveLength(darkGeometry.length);
      for (let i = 0; i < darkGeometry.length; i++) {
        for (let j = 0; j < 4; j++) {
          expect(Math.abs(lightGeometry[i]![j]! - darkGeometry[i]![j]!)).toBeLessThanOrEqual(1);
        }
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
      await expect(page.locator('.innovation-scene')).toHaveAttribute('data-renderer', 'fallback');
      const broken = await page.locator('img').evaluateAll(async images => {
        await Promise.all(images.map(element => {
          const img = element as HTMLImageElement;
          img.loading = 'eager';
          return img.decode().catch(() => undefined);
        }));
        return images.filter(element => !(element as HTMLImageElement).naturalWidth).length;
      });
      expect(broken).toBe(0);
      await page.screenshot({ path: testInfo.outputPath(`light-${width}.png`), fullPage: true });
      await page.locator('.hero-actions').getByRole('link', { name: 'Explore our work' }).click();
      await expect(page).toHaveURL(/#work$/);
      if (width <= 900) {
        await page.getByRole('button', { name: 'Open navigation' }).click();
        await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
      }
      expect(errors).toEqual([]);
    });
  });
}

test('keeps dark default, remembers a keyboard selection, and syncs tabs', async ({ page, context }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/');
  const root = page.locator('html');
  const toggle = page.getByRole('button', { name: 'Light mode' });
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(root).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  const other = await context.newPage();
  try {
    await other.goto('/');
    await expect(other.locator('html')).toHaveAttribute('data-theme', 'light');
    await toggle.click();
    await expect(root).toHaveAttribute('data-theme', 'dark');
    await expect(other.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(other.getByRole('button', { name: 'Light mode' })).toHaveAttribute('aria-pressed', 'false');
    await page.emulateMedia({ colorScheme: 'light' });
    await expect(root).toHaveAttribute('data-theme', 'dark');
    expect(await page.evaluate(() => localStorage.getItem('dil-theme'))).toBe('dark');
  } finally { await other.close(); }
});

test('light mode can be selected when local storage is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new Error('Storage blocked'); };
    Storage.prototype.setItem = () => { throw new Error('Storage blocked'); };
  });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Light mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
