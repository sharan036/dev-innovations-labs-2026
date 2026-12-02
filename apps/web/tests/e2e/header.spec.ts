import { test, expect } from '@playwright/test';

test('desktop navigation rolls labels on hover and keyboard focus without duplicate accessible names', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const services = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Services', exact: true });
  const roller = services.locator('.nav-roller');
  await expect(roller).toHaveCSS('transform', 'none');
  await services.hover();
  await expect(roller).not.toHaveCSS('transform', 'none');
  await page.mouse.move(0, 150);
  await expect(roller).toHaveCSS('transform', 'none');
  await page.keyboard.press('Tab');
  await services.focus();
  await expect(services).toBeFocused();
  await expect(roller).not.toHaveCSS('transform', 'none');
  await expect(services).toHaveAccessibleName('Services');
});

test('scroll hides the fixed header, reveals it on upward scroll, highlights the active section and switches theme in place', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const header = page.locator('.site-header');
  await expect(header).toHaveCSS('position', 'fixed');
  await page.evaluate(() => window.scrollTo({ top: 64, behavior: 'instant' }));
  await expect(header).toHaveAttribute('data-elevated', 'true');
  await expect(header).toHaveAttribute('data-scroll-hidden', 'false');
  await page.evaluate(() => window.scrollTo({ top: document.querySelector('#work')!.getBoundingClientRect().top + scrollY, behavior: 'instant' }));
  await expect(header).toHaveAttribute('data-scroll-hidden', 'true');
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Our work' })).toHaveAttribute('aria-current', 'location');
  await expect.poll(async () => (await header.boundingBox())!.y + (await header.boundingBox())!.height).toBeLessThanOrEqual(1);
  await page.evaluate(() => window.scrollBy({ top: -45, behavior: 'instant' }));
  await expect(header).toHaveAttribute('data-scroll-hidden', 'false');
  await expect.poll(async () => (await header.boundingBox())!.y).toBeGreaterThanOrEqual(-1);
  await page.getByRole('button', { name: 'Light mode' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(header).toHaveAttribute('data-elevated', 'true');
  await expect(header).toHaveAttribute('data-scroll-hidden', 'false');
  // A focused link must remain reachable even after a down-scroll.
  await page.evaluate(() => window.scrollBy({ top: 250, behavior: 'instant' }));
  await expect(header).toHaveAttribute('data-scroll-hidden', 'true');
  await page.keyboard.press('Tab');
  await expect.poll(async () => (await header.boundingBox())!.y).toBeGreaterThanOrEqual(-1);
  await page.evaluate(() => { (document.activeElement as HTMLElement).blur(); window.scrollTo({ top: 0, behavior: 'instant' }); });
  await expect(header).toHaveAttribute('data-elevated', 'false');
  await expect(header).toHaveAttribute('data-scroll-hidden', 'false');
});

test('mobile menu enters from the right, remains visible while open, and closes accessibly', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const header = page.locator('.site-header');
  const menu = page.locator('#mobile-navigation');
  const toggle = page.getByRole('button', { name: 'Open navigation' });
  await expect(menu).toHaveAttribute('inert', '');
  await expect(menu).not.toBeVisible();
  await toggle.click();
  await expect(menu).toHaveAttribute('data-open', 'true');
  await expect(menu).toBeVisible();
  await expect(menu).not.toHaveAttribute('inert', '');
  await expect(menu).toHaveCSS('clip-path', 'inset(0px)');
  await page.evaluate(() => window.scrollTo({ top: 1600, behavior: 'instant' }));
  await expect(header).toHaveAttribute('data-scroll-hidden', 'false');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('inert', '');
  await expect(menu).not.toBeVisible();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await menu.getByRole('link', { name: 'Our work' }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(menu).not.toBeVisible();
  await expect(menu).toHaveAttribute('inert', '');
});

test('reduced motion keeps the fixed bar available and disables rolling animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const header = page.locator('.site-header');
  const link = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Services' });
  await link.hover();
  await expect(link.locator('.nav-roller')).toHaveCSS('transform', 'none');
  await page.evaluate(() => window.scrollTo({ top: 1800, behavior: 'instant' }));
  await expect(header).toHaveAttribute('data-elevated', 'true');
  await expect(header).toHaveAttribute('data-scroll-hidden', 'false');
  await expect.poll(async () => (await header.boundingBox())!.y).toBeGreaterThanOrEqual(-1);
});


for (const width of [1440, 768, 390]) {
  test(`header hides earlier after deliberate scrolling and ignores small jitter at ${width}px`, async ({ page }) => {
    test.setTimeout(60_000);
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    // The renderer has its own WebGL interaction test. Isolate the header's
    // transition from continuous software-GPU work when it is still in view.
    await page.getByRole('button', { name: 'Pause motion' }).evaluate(button => (button as HTMLButtonElement).click());
    await expect(page.locator('.innovation-scene')).toHaveAttribute('data-motion', 'paused');
    const header = page.locator('.site-header');
    await page.evaluate(() => window.scrollTo({ top: 64, behavior: 'instant' }));
    await expect(header).toHaveAttribute('data-elevated', 'true');
    await expect(header).toHaveAttribute('data-scroll-hidden', 'false');

    await page.evaluate(() => window.scrollTo({ top: 160, behavior: 'instant' }));
    await expect(header).toHaveAttribute('data-scroll-hidden', 'true');
    await expect.poll(() => header.evaluate(element => element.getBoundingClientRect().bottom), { timeout: 15_000 }).toBeLessThanOrEqual(1);

    await page.evaluate(async () => {
      window.scrollBy({ top: -2, behavior: 'instant' });
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    });
    await expect(header).toHaveAttribute('data-scroll-hidden', 'true');
    await page.evaluate(() => window.scrollBy({ top: -18, behavior: 'instant' }));
    await expect(header).toHaveAttribute('data-scroll-hidden', 'false');
    await expect.poll(() => header.evaluate(element => element.getBoundingClientRect().top), { timeout: 15_000 }).toBeGreaterThanOrEqual(-1);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(header).toHaveAttribute('data-elevated', 'false');
    await expect(header).toHaveAttribute('data-scroll-hidden', 'false');
  });
}
