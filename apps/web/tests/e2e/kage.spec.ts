import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';

test('the exact Kage document is local, byte-verified, and frameable only on the same origin', async ({ page, request }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors: string[] = [];
  const failed: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && /Content Security Policy|Refused to|\[kage\]/i.test(message.text())) {
      if (process.env.PLAYWRIGHT_REQUIRE_WEBGL === '1' || !message.text().includes('[kage]')) errors.push(message.text());
    }
  });
  page.on('response', response => {
    if (response.url().includes('/landing-pages/') && response.status() >= 400) failed.push(response.url());
  });
  const response = await page.goto('/kage');
  expect(response?.headers()['x-frame-options']).toBe('DENY');
  const doc = await request.get('/landing-pages/kage.html');
  expect(doc.ok()).toBeTruthy();
  expect(createHash('sha256').update(await doc.body()).digest('hex')).toBe('c8e06b90397ac246baf0ab6f32f5f6b570acc6fe03c7009f711b579fb72d9f49');
  expect(doc.headers()['x-frame-options']).toBe('SAMEORIGIN');
  expect(doc.headers()['content-security-policy']).toContain("frame-ancestors 'self'");
  const local = page.frameLocator('iframe[title="Kage — Where stillness reveals the unseen"]');
  await expect(page.locator('.landing-page-frame')).toHaveAttribute('data-state', 'ready', { timeout: 90_000 });
  await expect(local.locator('#hero h1')).toContainText(/Where stillness\s+reveals the\s+unseen/i);
  await expect(local.locator('#gl')).toBeAttached();
  await expect(local.locator('section[data-cam]')).toHaveCount(5);
  await expect(local.locator('.chip')).toHaveCount(4);
  await expect(local.locator('#pre')).not.toBeVisible({ timeout: 90_000 });
  const frame = page.frames().find(frame => frame.url().includes('/landing-pages/kage.html'));
  expect(frame).toBeDefined();
  const data = await frame!.evaluate(() => ({
    primary: getComputedStyle(document.documentElement).getPropertyValue('--vermilion').trim(),
    bodyFont: getComputedStyle(document.body).fontFamily,
    bodyWeight: getComputedStyle(document.body).fontWeight,
    overflow: document.documentElement.scrollWidth > innerWidth + 1,
    localStylesheet: !!document.querySelector('link[href="secret-pathways-assets/fonts.css"]'),
    webgl: !!(window as unknown as { __kage?: { renderer?: unknown } }).__kage?.renderer,
    canvasWidth: document.querySelector<HTMLCanvasElement>('#gl')?.width ?? 0,
  }));
  expect(data.primary.toLowerCase()).toBe('#e0231c');
  expect(data.bodyFont).toContain('Onest');
  expect(data.bodyWeight).toBe('300');
  expect(data.overflow).toBe(false);
  expect(data.localStylesheet).toBe(true);
  if (process.env.PLAYWRIGHT_REQUIRE_WEBGL === '1') {
    expect(data.webgl).toBe(true);
    expect(data.canvasWidth).toBeGreaterThan(0);
  }
  await page.screenshot({ path: 'test-results/kage-desktop.png' });
  await local.locator('.nav-link[href="#gate"]').click();
  await expect.poll(() => frame!.evaluate(() => scrollY), { timeout: 30_000 }).toBeGreaterThan(0);
  await expect(local.locator('#gate h2')).toBeVisible();
  await page.screenshot({ path: 'test-results/kage-chapter.png' });
  expect(failed).toEqual([]);
  expect(errors).toEqual([]);
});

test('the original mobile menu and chapter navigation work in the local document', async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/kage');
  const local = page.frameLocator('iframe[title="Kage — Where stillness reveals the unseen"]');
  await expect(local.locator('#pre')).toBeAttached();
  await expect(local.locator('#pre')).not.toBeVisible({ timeout: 90_000 });
  const menu = local.getByRole('button', { name: 'Menu', exact: true });
  await expect(menu).toBeVisible();
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await menu.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await page.screenshot({ path: 'test-results/kage-mobile.png' });
  await menu.click();
  await local.locator('.nav-link[href="#pathways"]').click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  const frame = page.frames().find(frame => frame.url().includes('/landing-pages/kage.html'));
  await expect.poll(() => frame!.evaluate(() => scrollY), { timeout: 30_000 }).toBeGreaterThan(0);
});
