import type { Position } from '../content/hiring';
import { NOTICE_VERSION, RESUME_NOTICE_VERSION } from '../content/privacy.ts';

export type SubmissionKind = 'contact' | 'hiring';
type ConsentEvidence = Readonly<{ consent: 'yes'; noticeVersion: typeof NOTICE_VERSION | typeof RESUME_NOTICE_VERSION }>;
const MAX_RESUME_BYTES = 2 * 1024 * 1024;
export type ContactData = ConsentEvidence & Readonly<{ name: string; email: string; subject: string; message: string }>;
export type HiringData = ConsentEvidence & Readonly<{ name: string; email: string; phone: string; linkedin: string; coverLetter: string; id: string; title: string; location: string; resume?: File }>;
type Errors = Record<string, string>;
type Validation<T> = { ok: true; data: T } | { ok: false; errors: Errors };

const backendBase = 'https://app-3rconxdx6q-uc.a.run.app';
const sharedFields = ['name', 'email', 'consent', 'noticeVersion', 'website_url'] as const;
const contactFields = new Set<string>([...sharedFields, 'subject', 'message']);
const hiringFields = new Set<string>([...sharedFields, 'phone', 'linkedin', 'role', 'coverLetter']);
const acknowledgements = {
  contact: 'Your message and consent acknowledgment have been saved.',
  hiring: 'Your application and consent acknowledgment have been saved.',
} as const;

// No unrequested personal data or file parts should be accepted or echoed.
function validateFields(form: FormData, allowed: ReadonlySet<string>, errors: Errors, allowResume = false) {
  for (const [field, value] of form) {
    if (allowResume && field === 'resume' && (value instanceof File || value === '')) continue;
    if (!allowed.has(field) || typeof value !== 'string') {
      errors.form = 'This form accepts only the listed text fields. File uploads are not accepted.';
      return;
    }
  }
}

function textField(form: FormData, key: string, errors: Errors, min: number, max: number, multiline = false): string {
  const values = form.getAll(key);
  const raw = values[0];
  const value = typeof raw === 'string' ? raw.trim() : '';
  if (values.length !== 1 || typeof raw !== 'string' || value.length < min || value.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value) || (!multiline && /[\r\n\t]/.test(value))) {
    errors[key] = 'Enter a valid value between ' + min + ' and ' + max + ' characters.';
  }
  return value;
}

function basicFields(form: FormData, errors: Errors, noticeVersion: ConsentEvidence['noticeVersion'] = NOTICE_VERSION) {
  const name = textField(form, 'name', errors, 1, 100);
  const email = textField(form, 'email', errors, 3, 255);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
  if (form.getAll('consent').length !== 1 || form.get('consent') !== 'yes') errors.consent = 'Please confirm you agree to share these details.';
  if (form.getAll('noticeVersion').length !== 1 || form.get('noticeVersion') !== noticeVersion) errors.consent = 'The privacy notice has changed or is missing. Reload the page and review it before submitting.';
  if (form.getAll('website_url').length > 1 || (form.has('website_url') && form.get('website_url') !== '')) errors.form = 'Unable to accept this submission.';
  return { name, email, consent: 'yes' as const, noticeVersion };
}

export function validateContact(form: FormData): Validation<ContactData> {
  const errors: Errors = {};
  validateFields(form, contactFields, errors);
  const basic = basicFields(form, errors);
  const subject = textField(form, 'subject', errors, 1, 200);
  const message = textField(form, 'message', errors, 10, 2000, true);
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data: { ...basic, subject, message } };
}

export async function validateHiring(form: FormData, positions: readonly Position[], uploadsEnabled = false): Promise<Validation<HiringData>> {
  const errors: Errors = {};
  const uploadFlow = uploadsEnabled && form.get('noticeVersion') === RESUME_NOTICE_VERSION;
  validateFields(form, hiringFields, errors, uploadFlow);
  const basic = basicFields(form, errors, uploadFlow ? RESUME_NOTICE_VERSION : NOTICE_VERSION);
  const phone = form.has('phone') ? textField(form, 'phone', errors, 0, 25) : '';
  if (phone && (!/^\+?[\d ().-]+$/.test(phone) || phone.replace(/\D/g, '').length < 7 || phone.replace(/\D/g, '').length > 15)) errors.phone = 'Enter a valid phone number.';
  const linkedin = form.has('linkedin') ? textField(form, 'linkedin', errors, 0, 500) : '';
  if (linkedin) try {
    const url = new URL(linkedin);
    if (url.protocol !== 'https:' || url.username || url.password || !['linkedin.com', 'www.linkedin.com'].includes(url.hostname) || !url.pathname.startsWith('/in/') || url.pathname.length <= 4) throw new Error();
  } catch { errors.linkedin = 'Enter an HTTPS LinkedIn profile URL.'; }
  const role = textField(form, 'role', errors, 1, 30);
  const position = positions.find(item => item.id === role);
  if (!position) errors.role = 'Choose a role from the list.';
  const coverLetter = textField(form, 'coverLetter', errors, 10, 2000, true);
  let resume: File | undefined;
  if (form.has('resume')) {
    const files = form.getAll('resume');
    const file = files[0];
    if (!uploadFlow || files.length !== 1 || (file !== '' && !(file instanceof File))) {
      errors.resume = 'Choose one PDF résumé only when uploads are available.';
    } else if (file === '' || (file.name === '' && file.size === 0)) {
      // Browsers submit an empty file control when no optional file was chosen.
    } else if (file.size === 0 || file.size > MAX_RESUME_BYTES || file.type !== 'application/pdf' || !/\.pdf$/i.test(file.name)) {
      errors.resume = 'Choose a PDF résumé no larger than 2 MiB.';
    } else {
      const header = await file.slice(0, 9).text();
      const trailer = await file.slice(-1024).text();
      if (!/^%PDF-(?:1\.[0-7]|2\.0)[\r\n]/.test(header) || !/%%EOF[\t\r\n ]*$/.test(trailer)) errors.resume = 'Choose a valid PDF résumé.';
      else resume = file;
    }
  }
  if (Object.keys(errors).length || !position) return { ok: false, errors };
  return { ok: true, data: { ...basic, phone, linkedin, coverLetter, id: position.id, title: position.title, location: position.location, ...(resume ? { resume } : {}) } };
}

// Limit actual streamed bytes, not only the client-supplied Content-Length.
export async function readBoundedForm(request: Request, limit: number): Promise<FormData> {
  const type = request.headers.get('content-type') ?? '';
  const length = request.headers.get('content-length');
  if (!/^multipart\/form-data;\s*boundary=/i.test(type) || (length !== null && (!/^\d+$/.test(length) || Number(length) > limit)) || !request.body) throw new Error('Invalid request body');
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) { await reader.cancel(); throw new Error('Request too large'); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return new Response(bytes, { headers: { 'content-type': type } }).formData();
}

// The existing backend returns these exact HTTP 200 messages only after a
// confirmed one-row write. A generic 2xx (e.g. a gateway HTML response) is not
// a receipt. Compare the streamed body against the known short message; never
// buffer arbitrary responses, expose their contents, or retry on uncertainty.
async function confirmedReceipt(response: Response, kind: SubmissionKind): Promise<boolean> {
  if (response.status !== 200 || !response.body) {
    await response.body?.cancel().catch(() => undefined);
    return false;
  }
  const expected = new TextEncoder().encode(acknowledgements[kind]);
  const reader = response.body.getReader();
  let offset = 0;
  let done = false;
  try {
    for (;;) {
      const part = await reader.read();
      if (part.done) {
        done = true;
        return offset === expected.byteLength;
      }
      if (offset + part.value.byteLength > expected.byteLength) return false;
      for (const byte of part.value) {
        if (byte !== expected[offset]) return false;
        offset += 1;
      }
    }
  } finally {
    if (!done) await reader.cancel().catch(() => undefined);
    reader.releaseLock();
  }
}

// Use only versioned consent endpoints; the legacy endpoint must never be used as a fallback. No client-supplied URL,
// sheet ID, tab name, role title, or location is trusted. No retries on mutations.
export async function sendConsentSubmission(kind: 'contact', data: ContactData, fetcher?: typeof fetch): Promise<boolean>;
export async function sendConsentSubmission(kind: 'hiring', data: HiringData, fetcher?: typeof fetch): Promise<boolean>;
export async function sendConsentSubmission(kind: SubmissionKind, data: ContactData | HiringData, fetcher: typeof fetch = fetch): Promise<boolean> {
  let body: BodyInit;
  const headers = new Headers();
  if (kind === 'hiring' && 'id' in data) {
    const multipart = new FormData();
    for (const [key, value] of Object.entries(data)) {
      if (key === 'resume' && value instanceof File) multipart.set(key, value, 'resume.pdf');
      else if (typeof value === 'string') multipart.set(key, value);
    }
    body = multipart;
  } else {
    headers.set('content-type', 'application/json');
    body = JSON.stringify(data);
  }
  try {
    const response = await fetcher(backendBase + (kind === 'contact' ? '/contactus/consent-v1' : (data.noticeVersion === RESUME_NOTICE_VERSION ? '/hiring/resume-v1' : '/hiring/consent-v1')), {
      method: 'POST', body, headers, redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(kind === 'contact' ? 10_000 : data.noticeVersion === RESUME_NOTICE_VERSION ? 48_000 : 20_000),
    });
    return await confirmedReceipt(response, kind);
  } catch { return false; }
}

// A small per-instance safety gate, not a replacement for distributed abuse controls
// at the hosting edge and the authoritative backend. Stores no applicant/inquiry data.
export function createSubmissionHandler(positions: readonly Position[], enabled: () => boolean, fetcher: typeof fetch = fetch, clock: () => number = Date.now, resumesEnabled: () => boolean = () => false) {
  const windowMs = 60_000;
  const limits: Record<SubmissionKind, { start: number; count: number }> = {
    contact: { start: 0, count: 0 }, hiring: { start: 0, count: 0 },
  };
  function admit(kind: SubmissionKind) {
    const entry = limits[kind];
    const now = clock();
    if (now - entry.start >= windowMs) { entry.start = now; entry.count = 0; }
    if (entry.count >= 30) return false;
    entry.count += 1;
    return true;
  }
  let activeHiring = 0;
  const reply = (status: number, body: object) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

  return async function handleSubmission(request: Request, kind: SubmissionKind) {
    const origin = request.headers.get('origin');
    const requestURL = new URL(request.url);
    // Next can normalize a loopback hostname internally; the actual Host header
    // is a browser-controlled destination, unlike an arbitrary forwarded-host header.
    const host = request.headers.get('host');
    const allowedOrigins = new Set([requestURL.origin, 'https://devinnovations.co.in']);
    if (host && /^[a-z0-9.\-]+(?::\d+)?$/i.test(host)) allowedOrigins.add(requestURL.protocol + '//' + host);
    if (!origin || !allowedOrigins.has(origin) || request.headers.get('sec-fetch-site') === 'cross-site') return reply(403, { message: 'This request must originate from the website.' });
    if (!enabled()) return reply(503, { message: 'Online submissions are not enabled yet. Please use our email contact instead.' });
    if (!admit(kind)) return reply(429, { message: 'Too many requests. Please wait a minute or use email.' });
    const largeHiring = kind === 'hiring' && resumesEnabled();
    if (largeHiring && activeHiring >= 2) return reply(429, { message: 'Please wait a moment before submitting.' });
    if (largeHiring) activeHiring++;
    try {
      let form: FormData;
      try { form = await readBoundedForm(request, kind === 'contact' ? 16_384 : largeHiring ? MAX_RESUME_BYTES + 65_536 : 32_768); }
      catch { return reply(400, { message: 'Invalid or oversized submission. Check the fields and try again.' }); }
      let accepted = false;
      if (kind === 'contact') {
        const result = validateContact(form);
        if (!result.ok) return reply(422, { message: 'Review the highlighted fields.', errors: result.errors });
        accepted = await sendConsentSubmission('contact', result.data, fetcher);
      } else {
        const result = await validateHiring(form, positions, largeHiring);
        if (!result.ok) return reply(422, { message: 'Review the highlighted fields.', errors: result.errors });
        accepted = await sendConsentSubmission('hiring', result.data, fetcher);
      }
      if (!accepted) return reply(502, { message: 'We could not confirm receipt. Please contact us by email before submitting again.' });
      return reply(200, { accepted: true, message: kind === 'contact' ? 'Your inquiry has been received.' : 'Your application has been received.' });
    } finally { if (largeHiring) activeHiring--; }
  };
}
