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
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('video[data-velvet-video][src]')).toHaveCount(0);
  await expect(page.locator('.velvet-home')).toHaveAttribute('data-velvet-motion','off');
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

test('media failure leaves the homepage content usable', async ({ page }) => {
  await page.route('https://d8j0ntlcm91z4.cloudfront.net/**', route => route.abort());
  await page.route('https://images.higgs.ai/**', route => route.abort());
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('.velvet-stage')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Explore our work' })).toHaveAttribute('href', '#work');
  await expect(page.locator('.velvet-card').first().locator('.velvet-static-icon')).toBeVisible();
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
