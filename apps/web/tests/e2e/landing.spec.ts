import { test, expect } from '@playwright/test';

for (const { width, height } of [{ width: 1440, height: 900 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
  test.describe(`${width}x${height}`, () => {
    test.use({ viewport: { width, height }, reducedMotion: 'reduce' });
    test('renders all landing sections, accessible links, and no horizontal overflow', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toContainText(/Engineering.*ideas into.*digital.*products/s);
      await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveCount(6);
      await expect(page.locator('#services article')).toHaveCount(6);
      await expect(page.locator('#work article')).toHaveCount(3);
      await expect(page.getByRole('link', { name: 'Explore Purrcels' })).toHaveAttribute('href', 'https://purrcels.devinnovations.co.in/');
      await expect(page.getByRole('link', { name: 'Send an inquiry' })).toHaveAttribute('href', /^mailto:hr@devinnovations\.co\.in/);
      await expect(page.getByRole('link', { name: 'Chat on WhatsApp' })).toHaveAttribute('href', /^https:\/\/api\.whatsapp\.com\//);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https:\/\/devinnovations\.co\.in\/?$/);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      const broken = await page.locator('img').evaluateAll(async images => {
        await Promise.all(images.map(element => {
          const img = element as HTMLImageElement;
          img.loading = 'eager';
          return img.decode().catch(() => undefined);
        }));
        return images.filter(element => !(element as HTMLImageElement).naturalWidth).length;
      });
      expect(broken).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
      expect(errors).toEqual([]);
      await page.screenshot({ path: `test-results/landing-${width}.png`, fullPage: true });
    });

    test('navigation and contact call-to-action work', async ({ page }) => {
      await page.goto('/');
      if (width <= 900) {
        const toggle = page.getByRole('button', { name: 'Open navigation' });
        await toggle.click();
        await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(toggle).toBeFocused();
        await toggle.click();
        await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Services' }).click();
        await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).not.toBeVisible();
      } else {
        await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Services' }).click();
      }
      await expect(page).toHaveURL(/#services$/);
      await page.locator('.hero-actions').getByRole('link', { name: 'Start a project' }).click();
      await expect(page).toHaveURL(/#contact$/);
      await expect(page.getByRole('heading', { name: /Your next idea/ })).toBeVisible();
    });
  });
}
