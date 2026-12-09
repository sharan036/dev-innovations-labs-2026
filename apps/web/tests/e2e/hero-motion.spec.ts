import { test, expect } from '@playwright/test';

test.describe('Opt-in homepage sphere video', () => {
  test.skip(process.env.NEXT_PUBLIC_DIL_HERO_VIDEO !== 'true', 'Video candidate is explicitly opt-in');

  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    test(`preserves homepage and contained artwork at ${viewport.width}px`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.route('https://d8j0ntlcm91z4.cloudfront.net/**', route => route.abort());
      await page.goto('/');
      const scene = page.locator('[data-hero-motion]');
      await expect(scene).toBeVisible();
      await expect(scene.locator('video')).toHaveCSS('object-fit', 'contain');
      await expect(scene.locator('video')).not.toHaveAttribute('src', /.+/);
      await expect(scene).toHaveAttribute('data-motion', 'paused');
      await expect(page.getByRole('heading', { level: 1 })).toContainText(/Building.*a brighter.*digital.*future/s);
      await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveCount(7);
      await expect(page.locator('#contact form')).toBeVisible();
      await expect(page.locator('#hiring')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
      const copy = await page.locator('.hero-copy').boundingBox();
      const visual = await scene.boundingBox();
      expect(copy).not.toBeNull();
      expect(visual).not.toBeNull();
      if (copy && visual) {
        if (viewport.width > 900) expect(visual.x).toBeGreaterThanOrEqual(copy.x + copy.width - 1);
        else expect(visual.y).toBeGreaterThanOrEqual(copy.y + copy.height - 1);
      }
      await page.getByRole('button', { name: 'Light mode' }).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
      await expect(scene).toBeVisible();
      await scene.getByRole('button', { name: 'Play motion' }).click();
      await expect(scene.getByRole('button', { name: 'Retry motion' })).toBeVisible();
      await expect(scene).toHaveAttribute('data-renderer', 'poster');
      await expect(scene.locator('.scene-fallback-art')).toBeVisible();
    });
  }
});
