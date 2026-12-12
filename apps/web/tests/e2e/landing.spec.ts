import { test, expect } from '@playwright/test';

test.use({ colorScheme: 'dark' });

for (const { width, height } of [{ width: 1440, height: 900 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
  test.describe(`${width}x${height}`, () => {
    test.use({ viewport: { width, height }, reducedMotion: 'reduce' });
    test('renders all landing sections, accessible links, and no horizontal overflow', async ({ page }, testInfo) => {
      // Full-page screenshots can be slow on software-rendered CI browsers.
      test.setTimeout(60_000);
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      await expect(page.getByRole('button', { name: 'Light mode' })).toHaveAttribute('aria-pressed', 'false');
      await expect(page.getByRole('heading', { level: 1 })).toContainText(/Building.*a brighter.*digital.*future/s);
      await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveCount(7);
      await expect(page.locator('#process-heading')).toContainText(/Great ideas become.*great products/s);
      await expect(page.locator('#about-heading')).toContainText(/Your partner in.*digital innovation/s);
      await expect(page.locator('#about .principles')).toContainText('Quality and care in every detail');
      await expect(page.locator('#contact-heading')).toContainText(/Your next idea.*Let’s build it/s);
      await expect(page.locator('.work-caption')).toContainText('Original concept illustrations accompany the other projects.');
      await expect(page.locator('.hiring-note')).toContainText('available opportunities');
      await expect(page.locator('#services article')).toHaveCount(6);
      await expect(page.locator('#work article')).toHaveCount(6);
      await expect(page.getByRole('link', { name: 'Visit project: HeartFelt' })).toHaveAttribute('href', 'https://theheartfelt.in/');
      await expect(page.getByRole('link', { name: 'Visit project: TheROAC' })).toHaveAttribute('href', 'https://www.theroac.com/');
      await expect(page.getByRole('img', { name: /HeartFelt live homepage/ })).toBeVisible();
      await expect(page.getByRole('img', { name: /TheROAC live homepage/ })).toBeVisible();
      await expect(page.locator('#work').getByRole('heading', { name: 'Neuros' })).toHaveCount(0);
      await expect(page.getByRole('link', { name: 'Visit project: DIL Agent' })).toHaveAttribute('href', 'https://agent.devinnovations.co.in/');
      await expect(page.getByRole('link', { name: 'Visit project: LeadOps' })).toHaveAttribute('href', 'https://sharan036.github.io/LeadOps/');
      await expect(page.getByRole('link', { name: 'View in Chrome Web Store: ChatBridge' })).toHaveAttribute('href', 'https://chromewebstore.google.com/detail/gjplnkmabalogapddcpmpmncmidkmdkl?utm_source=item-share-cb');
      await expect(page.getByRole('link', { name: 'Visit project: MODRAN' })).toHaveAttribute('href', 'https://soulbound-flare.vercel.app/');
      await expect(page.getByRole('link', { name: 'Explore MODRAN' })).toHaveAttribute('href', 'https://soulbound-flare.vercel.app/');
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
      await expect(page.locator('.velvet-home')).toHaveAttribute('data-velvet-motion', 'off');
      await expect(page.locator('video[data-velvet-video][src]')).toHaveCount(0);
      await expect(page.getByRole('button', { name: 'Play motion' })).toBeVisible();
      await page.screenshot({ path: testInfo.outputPath(`landing-${width}.png`), fullPage: true });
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

