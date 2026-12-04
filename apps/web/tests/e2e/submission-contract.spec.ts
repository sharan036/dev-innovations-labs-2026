import { test, expect } from '@playwright/test';
import { positions } from '../../src/content/hiring';
import { createSubmissionHandler, type SubmissionKind } from '../../src/server/submissions';

// Exercise the real adapter with a fake versioned endpoint. This is deliberately
// NOT an implementation or a simulation of the private Google Sheets backend.
test('browser submissions preserve both versioned consent contracts without live writes', async ({ page }) => {
  const calls: { kind: string; fields: Record<string, unknown> }[] = [];
  let rejectHiring = true;
  const fakeFetch: typeof fetch = async (input, init) => {
    const url = new URL(String(input));
    expect(url.origin).toBe('https://app-3rconxdx6q-uc.a.run.app');
    expect(init?.method).toBe('POST');
    if (url.pathname === '/contactus/consent-v1') {
      calls.push({ kind: 'contact', fields: JSON.parse(String(init?.body)) });
    } else {
      expect(url.pathname).toBe('/hiring/consent-v1');
      expect(init?.body).toBeInstanceOf(FormData);
      const data = init!.body as FormData;
      expect(data.has('resume')).toBe(false);
      calls.push({ kind: 'hiring', fields: Object.fromEntries(data.entries()) });
      if (rejectHiring) return new Response('synthetic upstream failure', { status: 503 });
    }
    return new Response(url.pathname === '/contactus/consent-v1'
      ? 'Your message and consent acknowledgment have been saved.'
      : 'Your application and consent acknowledgment have been saved.');
  };
  const handle = createSubmissionHandler(positions, () => true, fakeFetch);
  await page.route('**/api/submission-status', route => route.fulfill({ json: { enabled: true } }));
  await page.route(/\/api\/(contact|hiring)$/, async route => {
    const incoming = route.request();
    const kind = new URL(incoming.url()).pathname.split('/').pop() as SubmissionKind;
    const bytes = incoming.postDataBuffer();
    expect(bytes).not.toBeNull();
    const result = await handle(new Request(incoming.url(), {
      method: incoming.method(),
      headers: await incoming.allHeaders(),
      body: new Uint8Array(bytes!),
    }), kind);
    await route.fulfill({ status: result.status, headers: { 'content-type': 'application/json' }, body: await result.text() });
  });

  await page.goto('/#contact');
  const contact = page.locator('#contact form');
  await contact.getByLabel('Full name').fill('Synthetic inquiry');
  await contact.getByLabel('Email address').fill('synthetic@example.invalid');
  await contact.getByLabel('Subject / service').fill('=1+2');
  await contact.getByLabel('Project details').fill('Synthetic integration test only.');
  await contact.getByRole('checkbox').check();
  await contact.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(contact.getByRole('status')).toContainText('Your inquiry has been received.');
  expect(calls).toEqual([{ kind: 'contact', fields: {
    name: 'Synthetic inquiry', email: 'synthetic@example.invalid',
    subject: '=1+2', message: 'Synthetic integration test only.',
    consent: 'yes', noticeVersion: 'dil-website-v2',
  } }]);

  const hiring = page.locator('#hiring form');
  await hiring.getByLabel('Full name').fill('Synthetic applicant');
  await hiring.getByLabel('Email address').fill('synthetic@example.invalid');
  await expect(hiring.getByLabel('Phone number')).not.toHaveAttribute('required', '');
  await expect(hiring.getByLabel('LinkedIn profile')).not.toHaveAttribute('required', '');
  await hiring.getByLabel('Role of interest').selectOption('FE-FRESHER');
  await hiring.getByLabel('Cover letter').fill('Synthetic integration test only.');
  await expect(hiring.locator('input[type=file]')).toHaveCount(0);
  await hiring.getByRole('checkbox').check();
  await hiring.getByRole('button', { name: 'Submit application' }).click();
  await expect(hiring.getByRole('alert')).toContainText('could not confirm receipt');
  expect(calls).toHaveLength(2);
  await expect(hiring.getByLabel('Full name')).toHaveValue('Synthetic applicant');
  const role = positions.find(position => position.id === 'FE-FRESHER')!;
  expect(calls[1]).toEqual({ kind: 'hiring', fields: {
    name: 'Synthetic applicant', email: 'synthetic@example.invalid', phone: '',
    linkedin: '', coverLetter: 'Synthetic integration test only.',
    id: role.id, title: role.title, location: role.location,
    consent: 'yes', noticeVersion: 'dil-website-v2',
  } });
  rejectHiring = false;
  await hiring.getByRole('button', { name: 'Submit application' }).click();
  await expect(hiring.getByRole('status')).toContainText('Your application has been received.');
  expect(calls).toHaveLength(3);
  expect(calls[2]).toEqual(calls[1]);
});

test('enabled hiring accepts an optional PDF and sends v3 to the real adapter without live writes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let forwards = 0;
  const handle = createSubmissionHandler(positions, () => true, async (url, init) => {
    forwards++;
    expect(String(url)).toMatch(/\/hiring\/resume-v1$/);
    const data = init?.body as FormData;
    const file = data.get('resume');
    expect(file).toBeInstanceOf(File);
    expect((file as File).name).toBe('resume.pdf');
    expect(data.get('noticeVersion')).toBe('dil-website-v3');
    return new Response('Your application and consent acknowledgment have been saved.');
  }, Date.now, () => true);
  await page.route('**/api/submission-status', route => route.fulfill({ json: { enabled: true, resumeUploads: true } }));
  await page.route('**/api/hiring', async route => {
    const incoming = route.request();
    const response = await handle(new Request(incoming.url(), {
      method: incoming.method(), headers: await incoming.allHeaders(),
      body: new Uint8Array(incoming.postDataBuffer()!),
    }), 'hiring');
    await route.fulfill({ status: response.status, json: await response.json() });
  });
  await page.goto('/#hiring');
  const form = page.locator('#hiring form');
  await expect(form.getByLabel('Résumé (optional)')).toBeVisible();
  await expect(page.locator('#contact input[type=file]')).toHaveCount(0);
  await form.getByLabel('Full name').fill('Synthetic Applicant');
  await form.getByLabel('Email address').fill('test@example.invalid');
  await form.getByLabel('Role of interest').selectOption('FE-FRESHER');
  await form.getByLabel('Cover letter').fill('Synthetic application test only.');
  await form.getByLabel('Résumé (optional)').setInputFiles({ name: 'invalid.pdf', mimeType: 'application/pdf', buffer: Buffer.from('not pdf') });
  await form.getByRole('checkbox').check();
  await form.getByRole('button', {name:'Submit application'}).click();
  await expect(form.getByRole('alert')).toContainText('Review the highlighted fields');
  await expect(form.getByLabel('Résumé (optional)')).toHaveAttribute('aria-invalid','true');
  expect(forwards).toBe(0);
  await form.getByLabel('Résumé (optional)').setInputFiles({ name: 'synthetic.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF\n') });
  await form.getByRole('button', {name:'Submit application'}).click();
  await expect(form.getByRole('status')).toContainText('Your application has been received.');
  expect(forwards).toBe(1);
  await expect(form.getByLabel('Résumé (optional)')).toHaveValue('');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});
