import test from 'node:test';
import assert from 'node:assert/strict';
import { positions } from '../../src/content/hiring.ts';
import { validateContact, validateHiring, sendLegacy, readBoundedForm, createSubmissionHandler } from '../../src/server/submissions.ts';

const contact = () => new FormData();
function validContact() {
  const form = contact();
  for (const [key, value] of Object.entries({name:'Test User',email:'test@example.invalid',subject:'Web development',message:'A local test of the inquiry form.',consent:'yes'})) form.set(key,value);
  return form;
}
function validApplication() {
  const form = new FormData();
  for (const [key,value] of Object.entries({name:'Test Applicant',email:'test@example.invalid',phone:'+91 1234567890',linkedin:'https://www.linkedin.com/in/test',coverLetter:'I am interested in this field.',role:'FE-FRESHER',consent:'yes'})) form.set(key,value);
  return form;
}
test('contact validates and forwards precisely the legacy JSON contract', async () => {
  const parsed = validateContact(validContact());
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.data,{name:'Test User',email:'test@example.invalid',subject:'Web development',message:'A local test of the inquiry form.'});
  const calls=[];
  const result = await sendLegacy('contact', parsed.data, async (url,init) => {calls.push([url,init]);return new Response('OK');});
  assert.equal(result,true);
  assert.match(calls[0][0], /\/contactus$/);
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
  form.set('title','Untrusted title');
  form.set('resume',new File(['%PDF-1.7\n%%EOF'],'resume.pdf',{type:'application/pdf'}));
  const parsed=await validateHiring(form,positions);
  assert.equal(parsed.ok,true);
  assert.equal(parsed.data.id,'FE-FRESHER'); assert.equal(parsed.data.title,'Frontend Developer (React / Next.js)'); assert.equal(parsed.data.location,'Remote');
  assert.equal(parsed.data.resume.name,'resume.pdf');
  assert.equal(positions.length,10);
  const calls=[];
  assert.equal(await sendLegacy('hiring',parsed.data,async(url,init)=>{calls.push([url,init]);return new Response('OK');}),true);
  assert.match(calls[0][0],/\/hiring$/);
  const forwarded=calls[0][1].body;
  assert.ok(forwarded instanceof FormData);
  assert.equal(forwarded.get('id'),'FE-FRESHER');
  assert.equal(forwarded.get('title'),parsed.data.title);
  assert.equal(forwarded.get('resume').name,'resume.pdf');
  assert.equal(forwarded.has('consent'),false);
});
test('hiring rejects forged role, malformed profile URL, phone and invalid or oversized PDFs', async () => {
  for (const [field,value] of [['role','unknown'],['linkedin','javascript:alert(1)'],['phone','abc'],['coverLetter','short'],['consent','']]) {
    const form=validApplication();form.set(field,value);assert.equal((await validateHiring(form,positions)).ok,false,field);
  }
  for (const file of [new File(['not PDF'],'resume.pdf',{type:'application/pdf'}),new File(['%PDF-'],'resume.exe',{type:'application/pdf'}),new File(['%PDF-',new Uint8Array(2*1024*1024)],'resume.pdf',{type:'application/pdf'})]) {
    const form=validApplication();form.set('resume',file);assert.equal((await validateHiring(form,positions)).ok,false);
  }
  assert.equal((await validateHiring(validApplication(),positions)).ok,true);
});
test('upstream non-2xx, redirects and network failures do not become success',async()=>{
  const parsed=validateContact(validContact());
  assert.equal(await sendLegacy('contact',parsed.data,async()=>new Response('private',{status:500})),false);
  assert.equal(await sendLegacy('contact',parsed.data,async()=>new Response(null,{status:302})),false);
  assert.equal(await sendLegacy('contact',parsed.data,async()=>{throw new Error('network')}),false);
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
    return new Response(null,{status:201});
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
  assert.match(calls[0][0],/\/contactus$/);
  assert.equal(calls[1][1].body.get('id'),'FE-FRESHER');
  const failing=createSubmissionHandler(positions,()=>true,async()=>new Response('private error',{status:500}));
  const response=await failing(request(validContact()),'contact');
  assert.equal(response.status,502);assert.ok(!(await response.text()).includes('private error'));
});
test('handler limits bursts with no live forwarding in disabled mode', async()=>{
  let now=100_000, calls=0;
  const fetcher=async()=>{calls++;return new Response(null,{status:204})};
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
