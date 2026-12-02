import { test, expect } from '@playwright/test';
import { positions } from '../../src/content/hiring';
import { createSubmissionHandler, type SubmissionKind } from '../../src/server/submissions';

// Exercise the real adapter with a fake legacy endpoint. This is deliberately
// NOT an implementation or a simulation of the private Google Sheets backend.
test('browser submissions preserve both legacy contracts without live writes', async ({ page }) => {
  const calls: { kind: string; fields: Record<string, unknown> }[] = [];
  let rejectHiring = true;
  const fakeFetch: typeof fetch = async (input, init) => {
    const url = new URL(String(input));
    expect(url.origin).toBe('https://app-3rconxdx6q-uc.a.run.app');
    expect(init?.method).toBe('POST');
    if (url.pathname === '/contactus') {
      calls.push({ kind: 'contact', fields: JSON.parse(String(init?.body)) });
    } else {
      expect(url.pathname).toBe('/hiring');
      expect(init?.body).toBeInstanceOf(FormData);
      const data = init!.body as FormData;
      const file = data.get('resume');
      expect(file).toBeInstanceOf(File);
      expect((file as File).name).toBe('synthetic.pdf');
      expect((file as File).type).toBe('application/pdf');
      expect(await (file as File).text()).toBe('%PDF-1.7\n%%EOF');
      calls.push({ kind: 'hiring', fields: Object.fromEntries([...data.entries()].filter(([key]) => key !== 'resume')) });
      if (rejectHiring) return new Response('synthetic upstream failure', { status: 503 });
    }
    return new Response(null, { status: 204 });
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
  } }]);

  const hiring = page.locator('#hiring form');
  await hiring.getByLabel('Full name').fill('Synthetic applicant');
  await hiring.getByLabel('Email address').fill('synthetic@example.invalid');
  await hiring.getByLabel('Phone number').fill('+91 1234567890');
  await hiring.getByLabel('LinkedIn profile').fill('https://www.linkedin.com/in/synthetic');
  await hiring.getByLabel('Role of interest').selectOption('FE-FRESHER');
  await hiring.getByLabel('Cover letter').fill('Synthetic integration test only.');
  await hiring.getByLabel('Resume (optional)').setInputFiles({
    name: 'synthetic.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.7\n%%EOF'),
  });
  await hiring.getByRole('checkbox').check();
  await hiring.getByRole('button', { name: 'Submit application' }).click();
  await expect(hiring.getByRole('alert')).toContainText('could not confirm receipt');
  expect(calls).toHaveLength(2);
  await expect(hiring.getByLabel('Full name')).toHaveValue('Synthetic applicant');
  const role = positions.find(position => position.id === 'FE-FRESHER')!;
  expect(calls[1]).toEqual({ kind: 'hiring', fields: {
    name: 'Synthetic applicant', email: 'synthetic@example.invalid', phone: '+91 1234567890',
    linkedin: 'https://www.linkedin.com/in/synthetic', coverLetter: 'Synthetic integration test only.',
    id: role.id, title: role.title, location: role.location,
  } });
  rejectHiring = false;
  await hiring.getByRole('button', { name: 'Submit application' }).click();
  await expect(hiring.getByRole('status')).toContainText('Your application has been received.');
  expect(calls).toHaveLength(3);
  expect(calls[2]).toEqual(calls[1]);
});
