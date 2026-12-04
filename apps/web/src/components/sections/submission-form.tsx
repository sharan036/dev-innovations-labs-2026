'use client';

import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { positions } from '@/content/hiring';
import { contact, services } from '@/content/site';
import { NOTICE_VERSION, RESUME_NOTICE_VERSION } from '@/content/privacy';

type Kind = 'contact' | 'hiring';
type Fields = Record<string, string>;
type State = { status: 'idle' | 'pending' | 'success' | 'error'; message: string; errors: Fields };
const initial: State = { status: 'idle', message: '', errors: {} };

function InputField({ label, error, id, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; id: string }) {
  return <div className="form-field">
    <label htmlFor={id}>{label}{props.required ? ' *' : ''}</label>
    <input id={id} {...props} aria-invalid={!!error} aria-describedby={error ? id + '-error' : props['aria-describedby']}/>
    {error && <span className="field-error" id={id + '-error'}>{error}</span>}
  </div>;
}
function MessageField({ label, error, id, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string; id: string }) {
  return <div className="form-field">
    <label htmlFor={id}>{label}{props.required ? ' *' : ''}</label>
    <textarea id={id} {...props} aria-invalid={!!error} aria-describedby={error ? id + '-error' : undefined}/>
    {error && <span className="field-error" id={id + '-error'}>{error}</span>}
  </div>;
}

export function SubmissionForm({ kind }: { kind: Kind }) {
  const hiring = kind === 'hiring';
  const [state, setState] = useState<State>(initial);
  const [availability, setAvailability] = useState<'checking' | 'enabled' | 'unavailable'>('checking');
  const [resumeUploads, setResumeUploads] = useState(false);
  const locked = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.status === 'error') formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);
  useEffect(() => {
    const abort = new AbortController();
    async function checkAvailability() {
      try {
        const response = await fetch('/api/submission-status', { cache: 'no-store', signal: AbortSignal.any([abort.signal, AbortSignal.timeout(5000)]) });
        const result: unknown = await response.json();
        if (!abort.signal.aborted) {
          const enabled = response.ok && !!result && typeof result === 'object' && 'enabled' in result && result.enabled === true;
          setAvailability(enabled ? 'enabled' : 'unavailable');
          setResumeUploads(enabled && 'resumeUploads' in result && result.resumeUploads === true);
        }
      } catch {
        if (!abort.signal.aborted) setAvailability('unavailable');
      }
    }
    void checkAvailability();
    return () => abort.abort();
  }, []);
  const prefix = kind + '-';
  const uploadFlow = hiring && resumeUploads;
  const pending = state.status === 'pending';
  const errors = state.errors;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current || availability !== 'enabled') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    locked.current = true;
    setState({ status: 'pending', message: 'Sending…', errors: {} });
    try {
      const response = await fetch('/api/' + kind, { method: 'POST', body: data, signal: AbortSignal.timeout(uploadFlow ? 55_000 : 30_000) });
      const result: unknown = await response.json();
      const payload = result && typeof result === 'object' ? result as Record<string, unknown> : {};
      const message = typeof payload.message === 'string' ? payload.message : 'Unable to confirm receipt. Please contact us by email.';
      if (response.ok && payload.accepted === true) {
        form.reset();
        setState({ status: 'success', message, errors: {} });
      } else {
        const fieldErrors = payload.errors && typeof payload.errors === 'object' ? Object.fromEntries(Object.entries(payload.errors).filter(([, value]) => typeof value === 'string')) : {};
        setState({ status: 'error', message, errors: fieldErrors });
      }
    } catch {
      setState({ status: 'error', message: 'We could not confirm receipt. Your details are still here. Please contact us by email before submitting again.', errors: {} });
    } finally { locked.current = false; }
  }

  return <form ref={formRef} className="submission-form" method="post" action={'/api/' + kind} encType="multipart/form-data" onSubmit={submit} aria-labelledby={prefix + 'form-title'} aria-busy={pending}>
    <div className="form-heading">
      <div><p className="form-kicker">{hiring ? 'CAREER INTEREST' : 'PROJECT INQUIRY'}</p><h3 id={prefix + 'form-title'}>{hiring ? 'Introduce yourself.' : 'Tell us what you need.'}</h3></div>
      <span className="form-index" aria-hidden="true">{hiring ? '01' : '02'}</span>
    </div>
    <p className="form-detail">Fields marked * are required. Read our <a href="/legal/privacy" target="_blank" rel="noopener noreferrer">website data-use notice (opens in a new tab)</a> before sharing your information. You can withdraw your agreement by emailing <a href={`mailto:${contact.email}?subject=Privacy%20request`}>{contact.email}</a>.</p>
    {availability !== 'enabled' && <p className="form-detail form-availability" aria-live="polite">{availability === 'checking' ? <><span className="loading-skeleton" aria-hidden="true"/> Checking online submission availability…</> : <>Online submissions are currently paused. Please do not enter personal information while the service is unavailable. <a href={`mailto:${contact.email}?subject=${hiring ? 'Career%20inquiry' : 'Project%20inquiry'}`}>Contact us directly by email.</a></>}</p>}
    <fieldset disabled={pending || availability !== 'enabled'} className="form-fields">
      <div className="form-row">
        <InputField id={prefix+'name'} name="name" label="Full name" placeholder="Your name" autoComplete="name" required maxLength={100} error={errors.name}/>
        <InputField id={prefix+'email'} name="email" label="Email address" placeholder="you@example.com" type="email" autoComplete="email" required maxLength={255} error={errors.email}/>
      </div>
      {hiring ? <>
        <div className="form-row">
          <InputField id={prefix+'phone'} name="phone" label="Phone number (optional)" placeholder="+91…" type="tel" autoComplete="tel" maxLength={25} error={errors.phone}/>
          <InputField id={prefix+'linkedin'} name="linkedin" label="LinkedIn profile (optional)" placeholder="https://www.linkedin.com/in/…" type="url" autoComplete="url" maxLength={500} error={errors.linkedin}/>
        </div>
        <div className="form-field">
          <label htmlFor={prefix+'role'}>Role of interest *</label>
          <select id={prefix+'role'} name="role" defaultValue="" required aria-invalid={!!errors.role} aria-describedby={errors.role ? prefix+'role-error' : undefined}>
            <option value="" disabled>Choose a role</option>
            {positions.map(position => <option key={position.id} value={position.id}>{position.title} · {position.level}</option>)}
          </select>
          {errors.role && <span className="field-error" id={prefix+'role-error'}>{errors.role}</span>}
        </div>
        <MessageField id={prefix+'cover'} name="coverLetter" label="Cover letter" placeholder="Tell us about your experience, skills and what you would like to build." rows={4} required minLength={10} maxLength={2000} error={errors.coverLetter}/>
        {uploadFlow ? <>
          <InputField id={prefix+'resume'} name="resume" label="Résumé (optional)" type="file" accept=".pdf,application/pdf" aria-describedby={prefix+'resume-help'} error={errors.resume}/>
          <p className="form-detail" id={prefix+'resume-help'}>PDF only, up to 2 MiB. Do not include identity documents or unrelated sensitive information. We scan attachments before storing them privately.</p>
        </> : <p className="form-detail">You can submit an application with your cover letter. Résumé attachment is currently unavailable.</p>}
        <p className="form-detail">Applications are for adults (18+). A phone number and LinkedIn profile are optional.</p>
      </> : <>
        <InputField id={prefix+'subject'} name="subject" label="Subject / service" placeholder="What are you interested in?" list="inquiry-services" required maxLength={200} error={errors.subject}/>
        <datalist id="inquiry-services">{services.map(service => <option key={service.title} value={service.title}/>)}</datalist>
        <MessageField id={prefix+'message'} name="message" label="Project details" placeholder="Share your goals, requirements and any useful context." rows={5} required minLength={10} maxLength={2000} error={errors.message}/>
      </>}
      <input type="hidden" name="noticeVersion" value={uploadFlow ? RESUME_NOTICE_VERSION : NOTICE_VERSION}/>
      <input name="website_url" tabIndex={-1} autoComplete="off" hidden aria-hidden="true"/>
      <div className="consent-field">
        <label className="consent-label"><input type="checkbox" name="consent" value="yes" required aria-invalid={!!errors.consent} aria-describedby={errors.consent ? prefix+'consent-error' : undefined}/><span>{hiring ? (uploadFlow ? 'I am 18 or older and agree to share these details and any attached résumé with Dev Innovations Labs for recruitment and follow-up, including private storage and malware scanning.' : 'I am 18 or older and agree to share these details with Dev Innovations Labs for recruitment and follow-up.') : 'I agree to share these details with Dev Innovations Labs for responding to my inquiry.'} *</span></label>
        {errors.consent && <span className="field-error" id={prefix+'consent-error'}>{errors.consent}</span>}
      </div>
      <button type="submit" className="button button-cyan form-submit" disabled={pending || availability !== 'enabled'}>{pending ? 'Sending…' : hiring ? 'Submit application' : 'Send inquiry'} <Send size={17} aria-hidden="true"/></button>
    </fieldset>
    <div className="form-status" role={state.status === 'error' ? 'alert' : 'status'} aria-live={state.status === 'error' ? 'assertive' : 'polite'} data-status={state.status}>
      {state.message}
      {state.status === 'error' && <a href={`mailto:${contact.email}?subject=${hiring ? 'Career%20inquiry' : 'Project%20inquiry'}`}>Contact us by email <ArrowUpRight size={14} aria-hidden="true"/></a>}
    </div>
  </form>;
}
