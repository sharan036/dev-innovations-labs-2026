import { test, expect } from '@playwright/test';

test('website liveness route is safe and uncached', async ({ request }) => {
  const response = await request.get('/api/health');
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).toEqual({ status: 'ok' });
  expect(response.headers()['cache-control']).toContain('no-store');
  expect(response.headers()['x-robots-tag']).toContain('noindex');
});

test('keyboard skip link moves focus to the main content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('initial rendering and brand assets are lightweight', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.locator('.innovation-scene canvas')).toHaveCount(0);
  await expect(page.locator('.innovation-scene')).toHaveAttribute('data-motion','paused');
  const asset = await request.get('/brand/logo-nav.webp');
  expect(asset.ok()).toBeTruthy();
  expect((await asset.body()).length).toBeLessThan(25000);
  expect(asset.headers()['cache-control']).toContain('max-age=86400');
});

test('non-indexable operational routes stay excluded from the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of ['/admin-login', '/verify', '/api/', '/legal/privacy']) expect(sitemap).not.toContain(path);
  for (const path of ['/admin-login', '/verify', '/verify/DIL-FAKE']) {
    expect(await (await request.get(path)).text()).toContain('noindex');
  }
});

test('lazy 3D offers a loading skeleton without covering the landing content', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Play motion' })).toBeVisible();
  await page.waitForLoadState('networkidle');
  // Hold subsequent script requests so the loading UI can be checked reliably.
  let release!: () => void;
  const barrier = new Promise<void>(resolve => { release = resolve; });
  await page.route('**/_next/static/chunks/*.js', async route => {
    await barrier;
    await route.continue();
  });
  try {
    await page.getByRole('button', { name: 'Play motion' }).click();
    await expect(page.locator('.scene-loading')).toContainText('Loading 3D illustration');
    await expect(page.locator('.scene-loading .loading-skeleton')).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.scene-fallback-art')).toBeVisible();
  } finally { release(); }
});

test('server-side form validation focuses the first invalid field', async ({ page }) => {
  await page.route('**/api/submission-status', route => route.fulfill({ json: { enabled: true } }));
  await page.route('**/api/contact', route => route.fulfill({ status: 422, json: { message: 'Review the highlighted fields.', errors: { email: 'Enter a valid email address.' } } }));
  await page.goto('/#contact');
  const form = page.locator('#contact form');
  await form.getByLabel('Full name').fill('Local QA');
  await form.getByLabel('Email address').fill('local@example.invalid');
  await form.getByLabel('Subject / service').fill('QA only');
  await form.getByLabel('Project details').fill('Local dummy validation test.');
  await form.getByRole('checkbox').check();
  await form.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(form.getByRole('alert')).toContainText('Review the highlighted fields');
  await expect(form.getByLabel('Email address')).toBeFocused();
  await expect(form.getByLabel('Email address')).toHaveAttribute('aria-invalid','true');
});
