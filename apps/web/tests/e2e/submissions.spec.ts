import { test, expect } from '@playwright/test';

test.use({ reducedMotion: 'reduce' });

test('Hiring is a homepage anchor and the legacy careers URL redirects', async ({ page, request }) => {
  const redirect = await request.get('/careers', { maxRedirects: 0 });
  expect(redirect.status()).toBe(307);
  expect(new URL(redirect.headers().location!, 'https://devinnovations.co.in').hash).toBe('#hiring');
  await page.setViewportSize({ width: 901, height: 900 });
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Hiring' }).click();
  await expect(page).toHaveURL(/#hiring$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  const header = page.locator('.header-inner');
  const fits = await header.evaluate(el => el.scrollWidth <= el.clientWidth + 1);
  expect(fits).toBeTruthy();
  await expect(page.locator('#hiring select[name="role"] option')).toHaveCount(11);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Hiring' }).click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).not.toBeVisible();
  await expect(page).toHaveURL(/#hiring$/);
});

test('contact validation, pending, server error, retry and confirmed success', async ({ page }) => {
  await page.route('**/api/submission-status', route => route.fulfill({ json: { enabled: true } }));
  await page.goto('/#contact');
  const form = page.locator('#contact form');
  await expect(form).toHaveAttribute('method','post');
  await expect(form).toHaveAttribute('action','/api/contact');
  let posts = 0;
  await page.route('**/api/contact', async route => {
    posts += 1;
    const body = route.request().postData()!;
    expect(body).toContain('Local Test');
    expect(body).toContain('test@example.invalid');
    expect(body).toContain('Web development');
    expect(body).toContain('A local mock inquiry');
    if (posts === 1) {
      await new Promise(resolve => setTimeout(resolve, 250));
      await route.fulfill({ status: 422, json: { message: 'Review the highlighted fields.', errors: { subject: 'Check this subject.' } } });
    } else await route.fulfill({ status: 200, json: { accepted: true, message: 'Your inquiry has been received.' } });
  });
  await form.getByRole('button', { name: 'Send inquiry' }).click();
  expect(posts).toBe(0);
  await form.getByLabel('Full name').fill('Local Test');
  await form.getByLabel('Email address').fill('test@example.invalid');
  await form.getByLabel('Subject / service').fill('Web development');
  await form.getByLabel('Project details').fill('A local mock inquiry test.');
  await form.getByRole('checkbox').check();
  await form.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(form.getByRole('button', { name: 'Sending…' })).toBeDisabled();
  await expect(form.getByRole('alert')).toContainText('Review the highlighted fields.');
  await expect(form.getByLabel('Subject / service')).toHaveAttribute('aria-invalid','true');
  await expect(form.getByLabel('Project details')).toHaveValue('A local mock inquiry test.');
  await form.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(form.getByRole('status')).toContainText('Your inquiry has been received.');
  expect(posts).toBe(2);
  await expect(form.getByLabel('Full name')).toHaveValue('');
});

test('hiring submits role ID and optional PDF and keeps fields if submission fails', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route('**/api/submission-status', route => route.fulfill({ json: { enabled: true } }));
  await page.goto('/#hiring');
  const form = page.locator('#hiring form');
  await expect(form).toHaveAttribute('method','post');
  await expect(form).toHaveAttribute('action','/api/hiring');
  await form.getByLabel('Full name').fill('Test Applicant');
  await form.getByLabel('Email address').fill('test@example.invalid');
  await form.getByLabel('Phone number').fill('+91 1234567890');
  await form.getByLabel('LinkedIn profile').fill('https://www.linkedin.com/in/test');
  await form.getByLabel('Role of interest').selectOption('FE-FRESHER');
  await form.getByLabel('Cover letter').fill('This is a local test application.');
  await form.getByLabel('Resume (optional)').setInputFiles({ name: 'test.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.7\n%%EOF') });
  await form.getByRole('checkbox').check();
  let posts = 0;
  await page.route('**/api/hiring', async route => {
    posts++;
    expect(route.request().postData()).toContain('FE-FRESHER');
    expect(route.request().postData()).toContain('test.pdf');
    await route.fulfill(posts === 1 ? { status: 502, json: { message: 'We could not confirm receipt.' } } : { status: 200, json: { accepted: true, message: 'Your application has been received.' } });
  });
  await form.getByRole('button', { name: 'Submit application' }).click();
  await expect(form.getByRole('alert')).toContainText('We could not confirm receipt.');
  await expect(form.getByLabel('Role of interest')).toHaveValue('FE-FRESHER');
  await expect(form.getByLabel('Full name')).toHaveValue('Test Applicant');
  await form.getByRole('button', { name: 'Submit application' }).click();
  await expect(form.getByRole('status')).toContainText('Your application has been received.');
  expect(posts).toBe(2);
});

test('preview API refuses live writes and rejects cross-origin requests', async ({ request }) => {
  for (const endpoint of ['/api/contact', '/api/hiring']) {
    const url = new URL(endpoint, process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3100');
    const cross = await request.post(endpoint,{headers:{origin:'https://other.example.invalid'},multipart:{name:'Test'}});
    expect(cross.status()).toBe(403);
    const disabled = await request.post(endpoint,{headers:{origin:url.origin},multipart:{name:'Test'}});
    expect(disabled.status()).toBe(503);
    expect((await disabled.json()).message).toContain('not enabled');
  }
});

for (const width of [1440, 768, 390]) {
  test(`new sections fit both themes at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/#hiring');
    await expect(page.locator('#hiring form')).toBeVisible();
    await expect(page.locator('#contact form')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
    await page.getByRole('button', { name: 'Light mode' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme','light');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
    await page.locator('#hiring').screenshot({path:`test-results/hiring-light-${width}.png`});
    await page.locator('#contact').screenshot({path:`test-results/contact-light-${width}.png`});
  });
}

test('disabled preview blocks personal data entry and network submission', async ({ page, request }) => {
  const status = await request.get('/api/submission-status');
  expect(await status.json()).toEqual({ enabled: false });
  expect(status.headers()['cache-control']).toContain('no-store');
  await page.goto('/');
  for (const section of ['#contact', '#hiring']) {
    const form = page.locator(section + ' form');
    await expect(form.getByText('Online submissions are currently paused.', { exact: false })).toBeVisible();
    await expect(form.getByLabel('Full name')).toBeDisabled();
    await expect(form.getByRole('button', { name: /send inquiry|submit application/i })).toBeDisabled();
    await expect(form.getByRole('link', { name: 'Contact us directly by email.' })).toHaveAttribute('href', /^mailto:/);
  }
  await expect(page.getByLabel('Resume (optional)')).toBeDisabled();
});

test('availability failure leaves both forms disabled', async ({ page }) => {
  await page.route('**/api/submission-status', route => route.fulfill({ status: 503, json: { enabled: true } }));
  await page.goto('/');
  await expect(page.getByText('Online submissions are currently paused.', { exact: false })).toHaveCount(2);
  await expect(page.locator('#contact form').getByLabel('Full name')).toBeDisabled();
  await expect(page.locator('#hiring form').getByLabel('Full name')).toBeDisabled();
});

test('no JavaScript means no active personal data inputs', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto((process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3100') + '/');
    await expect(page.locator('#contact form').getByLabel('Full name')).toBeDisabled();
    await expect(page.locator('#hiring form').getByLabel('Full name')).toBeDisabled();
  } finally { await context.close(); }
});
