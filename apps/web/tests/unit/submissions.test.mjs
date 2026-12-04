import test from 'node:test';
import assert from 'node:assert/strict';
import { positions } from '../../src/content/hiring.ts';
import { validateContact, validateHiring, sendConsentSubmission, readBoundedForm, createSubmissionHandler } from '../../src/server/submissions.ts';

const acknowledgements = {
  contact: 'Your message and consent acknowledgment have been saved.',
  hiring: 'Your application and consent acknowledgment have been saved.',
};
const contact = () => new FormData();
function validContact() {
  const form = contact();
  for (const [key, value] of Object.entries({name:'Test User',email:'test@example.invalid',subject:'Web development',message:'A local test of the inquiry form.',consent:'yes',noticeVersion:'dil-website-v2'})) form.set(key,value);
  return form;
}
function validApplication() {
  const form = new FormData();
  for (const [key,value] of Object.entries({name:'Test Applicant',email:'test@example.invalid',phone:'+91 1234567890',linkedin:'https://www.linkedin.com/in/test',coverLetter:'I am interested in this field.',role:'FE-FRESHER',consent:'yes',noticeVersion:'dil-website-v2'})) form.set(key,value);
  return form;
}
test('contact validates and forwards precisely the versioned JSON contract', async () => {
  const parsed = validateContact(validContact());
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.data,{name:'Test User',email:'test@example.invalid',subject:'Web development',message:'A local test of the inquiry form.',consent:'yes',noticeVersion:'dil-website-v2'});
  const calls=[];
  const result = await sendConsentSubmission('contact', parsed.data, async (url,init) => {calls.push([url,init]);return new Response(acknowledgements.contact);});
  assert.equal(result,true);
  assert.match(calls[0][0], /\/contactus\/consent-v1$/);
  assert.deepEqual(JSON.parse(calls[0][1].body),parsed.data);
});
test('rejects invalid contact and missing consent, duplicate and spam fields', () => {
  for (const [field,value] of [['name',' '],['email','invalid'],['subject','x'.repeat(201)],['message','short'],['consent',''],['website_url','bot']]) {
    const form=validContact(); form.set(field,value); assert.equal(validateContact(form).ok,false,field);
  }
  const form=validContact(); form.append('name','another'); assert.equal(validateContact(form).ok,false);
});
test('hiring maps the selected original role to trusted legacy ID, title and location', async () => {
  const form=validApplication();
  const parsed=await validateHiring(form,positions);
  assert.equal(parsed.ok,true);
  assert.equal(parsed.data.id,'FE-FRESHER'); assert.equal(parsed.data.title,'Frontend Developer (React / Next.js)'); assert.equal(parsed.data.location,'Remote');
  assert.equal('resume' in parsed.data,false);
  assert.equal(positions.length,10);
  const calls=[];
  assert.equal(await sendConsentSubmission('hiring',parsed.data,async(url,init)=>{calls.push([url,init]);return new Response(acknowledgements.hiring);}),true);
  assert.match(calls[0][0],/\/hiring\/consent-v1$/);
  const forwarded=calls[0][1].body;
  assert.ok(forwarded instanceof FormData);
  assert.equal(forwarded.get('id'),'FE-FRESHER');
  assert.equal(forwarded.get('title'),parsed.data.title);
  assert.equal(forwarded.has('resume'),false);
  assert.equal(forwarded.get('consent'),'yes');
  assert.equal(forwarded.get('noticeVersion'),'dil-website-v2');
});
test('hiring rejects forged role, malformed profile URL, phone and all uploaded PDFs', async () => {
  for (const [field,value] of [['role','unknown'],['linkedin','javascript:alert(1)'],['phone','abc'],['coverLetter','short'],['consent','']]) {
    const form=validApplication();form.set(field,value);assert.equal((await validateHiring(form,positions)).ok,false,field);
  }
  for (const file of [new File(['%PDF-1.7\n%%EOF'],'valid.pdf',{type:'application/pdf'}),new File(['not PDF'],'resume.pdf',{type:'application/pdf'}),new File(['%PDF-'],'resume.exe',{type:'application/pdf'}),new File(['%PDF-',new Uint8Array(2*1024*1024)],'resume.pdf',{type:'application/pdf'})]) {
    const form=validApplication();form.set('resume',file);assert.equal((await validateHiring(form,positions)).ok,false);
  }
  assert.equal((await validateHiring(validApplication(),positions)).ok,true);
});
test('upstream non-2xx, redirects and network failures do not become success',async()=>{
  const parsed=validateContact(validContact());
  assert.equal(await sendConsentSubmission('contact',parsed.data,async()=>new Response('private',{status:500})),false);
  assert.equal(await sendConsentSubmission('contact',parsed.data,async()=>new Response(null,{status:302})),false);
  assert.equal(await sendConsentSubmission('contact',parsed.data,async()=>{throw new Error('network')}),false);
});
test('bounded form reader rejects unsupported media type and oversized requests',async()=>{
  const form=validContact();
  assert.equal((await readBoundedForm(new Request('https://example.invalid',{method:'POST',body:form}),8192)).get('name'),'Test User');
  await assert.rejects(readBoundedForm(new Request('https://example.invalid',{method:'POST',body:'plain'}),8192));
  await assert.rejects(readBoundedForm(new Request('https://example.invalid',{method:'POST',body:form}),20));
});


test('enabled handler validates before forwarding, maps data, and acknowledges only upstream success', async () => {
  const calls=[];
  const handle=createSubmissionHandler(positions,()=>true,async(url,init)=>{
    calls.push([url,init]);
    return new Response(url.endsWith('/contactus/consent-v1') ? acknowledgements.contact : acknowledgements.hiring);
  });
  const request = (body,origin='http://127.0.0.1:3100') => new Request('http://localhost:3100/api', {method:'POST',headers:{origin,host:'127.0.0.1:3100'},body});
  assert.equal((await handle(request(validContact(),'https://wrong.invalid'),'contact')).status,403);
  const invalid=validContact();invalid.set('email','bad');
  assert.equal((await handle(request(invalid),'contact')).status,422);
  assert.equal(calls.length,0);
  const contactResult=await handle(request(validContact()),'contact');
  assert.equal(contactResult.status,200);assert.equal((await contactResult.json()).accepted,true);
  const applicationResult=await handle(request(validApplication()),'hiring');
  assert.equal(applicationResult.status,200);assert.equal((await applicationResult.json()).accepted,true);
  assert.equal(calls.length,2);
  assert.match(calls[0][0],/\/contactus\/consent-v1$/);
  assert.equal(calls[1][1].body.get('id'),'FE-FRESHER');
  const failing=createSubmissionHandler(positions,()=>true,async()=>new Response('private error',{status:500}));
  const response=await failing(request(validContact()),'contact');
  assert.equal(response.status,502);assert.ok(!(await response.text()).includes('private error'));
});
test('handler limits bursts with no live forwarding in disabled mode', async()=>{
  let now=100_000, calls=0;
  const fetcher=async()=>{calls++;return new Response(acknowledgements.contact)};
  const request=()=>new Request('http://localhost:3100/api',{method:'POST',headers:{origin:'http://localhost:3100'},body:validContact()});
  const disabled=createSubmissionHandler(positions,()=>false,fetcher,()=>now);
  assert.equal((await disabled(request(),'contact')).status,503);
  assert.equal(calls,0);
  const limited=createSubmissionHandler(positions,()=>true,fetcher,()=>now);
  for(let i=0;i<30;i++) assert.equal((await limited(request(),'contact')).status,200);
  assert.equal((await limited(request(),'contact')).status,429);assert.equal(calls,30);
  now+=60_000;
  assert.equal((await limited(request(),'contact')).status,200);
});

test('rejects undeclared fields and file parts without forwarding or reflecting their contents', async () => {
  for (const kind of ['contact', 'hiring']) {
    for (const [key, value] of [
      ['unexpected', 'private unrelated data'],
      ['attachment', new File(['private data'], 'document.txt')],
      ['website_url', new File([''], 'empty.txt')],
      [kind === 'contact' ? 'message' : 'coverLetter', new File(['not text'], 'file.txt')],
      [kind === 'contact' ? 'subject' : 'title', kind === 'contact' ? new File(['text'], 'field.txt') : 'forged role title'],
    ]) {
      const form = kind === 'contact' ? validContact() : validApplication();
      form.set(key, value);
      const result = kind === 'contact' ? validateContact(form) : await validateHiring(form, positions);
      assert.equal(result.ok, false, kind + ':' + key);
      assert.ok(!JSON.stringify(result).includes('private unrelated data'));
    }
  }
});

test('only exact route-specific HTTP 200 durable-write acknowledgements are accepted', async () => {
  const inquiry = validateContact(validContact()).data;
  const application = (await validateHiring(validApplication(), positions)).data;
  for (const [kind, data] of [['contact', inquiry], ['hiring', application]]) {
    assert.equal(await sendConsentSubmission(kind, data, async () => new Response(acknowledgements[kind])), true);
    for (const [status, body] of [
      [200, '<html>OK</html>'],
      [200, acknowledgements[kind === 'contact' ? 'hiring' : 'contact']],
      [200, acknowledgements[kind] + ' extra'],
      [200, 'x'.repeat(4096)],
      [201, acknowledgements[kind]],
      [204, null],
    ]) {
      assert.equal(await sendConsentSubmission(kind, data, async () => new Response(body, { status })), false, kind + ':' + status);
    }
  }
});

test('ambiguous upstream 200 preserves an unconfirmed result and does not retry', async () => {
  let calls = 0;
  const handle = createSubmissionHandler(positions, () => true, async () => {
    calls++;
    return new Response('<html>Not the receipt contract</html>');
  });
  const result = await handle(new Request('https://devinnovations.co.in/api/contact', {
    method: 'POST', headers: { origin: 'https://devinnovations.co.in' }, body: validContact(),
  }), 'contact');
  assert.equal(result.status, 502);
  assert.match((await result.json()).message, /before submitting again/);
  assert.equal(calls, 1);
});

test('receipt comparison accepts split chunks, rejects truncated receipts and cancels oversized responses', async () => {
  const inquiry = validateContact(validContact()).data;
  const bytes = new TextEncoder().encode(acknowledgements.contact);
  const split = new ReadableStream({
    start(controller) {
      controller.enqueue(bytes.slice(0, 12));
      controller.enqueue(bytes.slice(12));
      controller.close();
    },
  });
  assert.equal(await sendConsentSubmission('contact', inquiry, async () => new Response(split)), true);
  assert.equal(await sendConsentSubmission('contact', inquiry, async () => new Response(bytes.slice(0, -1))), false);
  let cancelled = false;
  const oversized = new ReadableStream({
    start(controller) { controller.enqueue(new Uint8Array(bytes.length + 1)); },
    cancel() { cancelled = true; },
  });
  assert.equal(await sendConsentSubmission('contact', inquiry, async () => new Response(oversized)), false);
  assert.equal(cancelled, true);
});

test('undeclared fields and uploads are rejected before the backend receives any data', async () => {
  let calls = 0;
  const handle = createSubmissionHandler(positions, () => true, async () => {
    calls++;
    return new Response(acknowledgements.contact);
  });
  for (const kind of ['contact', 'hiring']) {
    const form = kind === 'contact' ? validContact() : validApplication();
    form.set('attachment', new File(['synthetic private content'], 'synthetic.txt'));
    const response = await handle(new Request('https://devinnovations.co.in/api/' + kind, {
      method: 'POST', headers: { origin: 'https://devinnovations.co.in' }, body: form,
    }), kind);
    assert.equal(response.status, 422);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    const body = await response.text();
    assert.ok(!body.includes('synthetic private content'));
    assert.ok(!body.includes('synthetic.txt'));
  }
  assert.equal(calls, 0);
});

test('missing, stale, duplicate or forged notice versions never reach the backend', async () => {
  let calls = 0;
  const handle = createSubmissionHandler(positions, () => true, async () => {
    calls++; return new Response(acknowledgements.contact);
  });
  for (const kind of ['contact', 'hiring']) {
    for (const mutate of [
      form => form.delete('noticeVersion'),
      form => form.set('noticeVersion', 'old-version'),
      form => form.set('noticeVersion', 'dil-website-v1'),
      form => form.append('noticeVersion', 'dil-website-v2'),
      form => form.set('noticeVersion', new File(['private'], 'hidden.txt')),
      form => form.set('consent', 'no'),
      form => form.set('purpose', 'marketing'),
    ]) {
      const form = kind === 'contact' ? validContact() : validApplication();
      mutate(form);
      const result = await handle(new Request('https://devinnovations.co.in/api/' + kind, {
        method: 'POST', headers: { origin: 'https://devinnovations.co.in' }, body: form,
      }), kind);
      assert.equal(result.status, 422);
    }
  }
  assert.equal(calls, 0);
});

test('legacy acknowledgement and absent versioned endpoint fail without fallback or replay', async () => {
  for (const [status, body] of [
    [200, 'Your message has been received and saved.'],
    [404, 'Not found'],
    [503, 'Consent endpoint disabled'],
  ]) {
    let calls = 0;
    const handle = createSubmissionHandler(positions, () => true, async (url) => {
      calls++;
      assert.match(url, /contactus\/consent-v1$/);
      return new Response(body, { status });
    });
    const response = await handle(new Request('https://devinnovations.co.in/api/contact', {
      method: 'POST', headers: { origin: 'https://devinnovations.co.in' }, body: validContact(),
    }), 'contact');
    assert.equal(response.status, 502);
    assert.equal(calls, 1);
  }
});

test('approved hiring contract allows missing or blank optional phone and LinkedIn, but rejects malformed, duplicate or file values', async () => {
  for (const field of ['phone', 'linkedin']) {
    for (const value of [undefined, '', '   ']) {
      const form = validApplication();
      if (value === undefined) form.delete(field); else form.set(field, value);
      const result = await validateHiring(form, positions);
      assert.equal(result.ok, true, field);
      assert.equal(result.data[field], '');
      assert.equal(await sendConsentSubmission('hiring', result.data, async (_url, init) => {
        assert.equal(init.body.get(field), '');
        return new Response(acknowledgements.hiring);
      }), true);
    }
    for (const mutate of [form => form.append(field, ''), form => form.set(field, new File([''], 'fake.txt'))]) {
      const form = validApplication(); mutate(form);
      assert.equal((await validateHiring(form, positions)).ok, false, field);
    }
  }
});

test('optional PDF upload is gated, versioned, bounded and forwarded once with a generic filename', async () => {
  const make = () => { const f = validApplication(); f.set('noticeVersion','dil-website-v3'); return f; };
  const form = make();
  form.set('resume', new File(['%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF\n'],'synthetic.pdf',{type:'application/pdf'}));
  assert.equal((await validateHiring(form,positions)).ok,false);
  const parsed=await validateHiring(form,positions,true);
  assert.equal(parsed.ok,true);
  let calls=0;
  assert.equal(await sendConsentSubmission('hiring',parsed.data,async(url,init)=>{
    calls++;assert.match(url,/\/hiring\/resume-v1$/);
    assert.equal(init.body.get('resume').name,'resume.pdf');
    assert.equal(init.body.get('noticeVersion'),'dil-website-v3');
    return new Response(acknowledgements.hiring);
  }),true);
  assert.equal(calls,1);
  for(const file of [new File(['not pdf'],'fake.pdf',{type:'application/pdf'}),new File(['%PDF-1.7\n%%EOF'],'wrong.exe',{type:'application/pdf'}),new File(['%PDF-1.7\n',new Uint8Array(2*1024*1024),'%%EOF'],'big.pdf',{type:'application/pdf'})]){
    const invalid=make();invalid.set('resume',file);
    assert.equal((await validateHiring(invalid,positions,true)).ok,false);
  }
  const duplicate=make();duplicate.append('resume',form.get('resume'));duplicate.append('resume',form.get('resume'));
  assert.equal((await validateHiring(duplicate,positions,true)).ok,false);
  const without=make();without.set('resume',new File([], '', {type:'application/octet-stream'}));
  assert.equal((await validateHiring(without,positions,true)).ok,true);
  const forged=validApplication();forged.set('resume',form.get('resume'));
  assert.equal((await validateHiring(forged,positions,true)).ok,false);
  const handle=createSubmissionHandler(positions,()=>true,async()=>new Response(acknowledgements.hiring),Date.now,()=>true);
  assert.equal((await handle(new Request('https://devinnovations.co.in/api/hiring',{method:'POST',headers:{origin:'https://devinnovations.co.in'},body:form}),'hiring')).status,200);
  assert.equal((await handle(new Request('https://devinnovations.co.in/api/hiring',{method:'POST',headers:{origin:'https://devinnovations.co.in'},body:without}),'hiring')).status,200);
});
