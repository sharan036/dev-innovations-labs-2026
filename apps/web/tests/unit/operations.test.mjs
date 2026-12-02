import test from 'node:test';
import assert from 'node:assert/strict';
import { createOperationsHandler } from '../../src/server/operations.ts';
const origin='https://devinnovations.co.in';
const req=(op,options={})=>new Request(origin+'/api/operations?op='+op,options);
const auth={Authorization:'Bearer synthetic-token'};
const enabled=()=>true,disabled=()=>false;
const json=data=>Response.json(data);
test('preview gate blocks all private and public operations without any upstream access',async()=>{
  const handle=createOperationsHandler({admin:disabled,publicVerify:disabled,fetcher:async()=>{throw Error('Unexpected network');}});
  assert.equal((await handle(req('list',{headers:auth}))).status,503);
  assert.equal((await handle(req('verify&code=DIL-QA'))).status,503);
});
test('proxy rejects unknown paths, wrong methods, unauthorized and cross-origin requests',async()=>{
  const handle=createOperationsHandler({admin:enabled,publicVerify:enabled,fetcher:async()=>{throw Error('Unexpected network');}});
  assert.equal((await handle(req('https://example.invalid'))).status,404);
  assert.equal((await handle(req('list'))).status,401);
  assert.equal((await handle(req('issue'))).status,405);
  assert.equal((await handle(req('issue',{method:'POST',headers:{...auth,Origin:'https://example.invalid'},body:'{}'}))).status,403);
  assert.equal((await handle(req('issue',{method:'POST',headers:{...auth,Origin:origin},body:'x'.repeat(4097)}))).status,400);
});
test('old or non-TOTP backend never receives private certificate operations',async()=>{
  for(const status of [{tfaEnabled:true},{requiresTotp:true,tfaVerified:false}]){
    const calls=[];
    const handle=createOperationsHandler({admin:enabled,publicVerify:enabled,fetcher:async(url)=>{calls.push(String(url));return json(status);}});
    assert.equal((await handle(req('list',{headers:auth}))).status,403);
    assert.equal(calls.length,1);assert.match(calls[0],/\/auth\/tfa\/status$/);
  }
});
test('verified session forwards the exact fixed route and bearer header without cache, redirects or mutation retry',async()=>{
  const calls=[];
  const handle=createOperationsHandler({admin:enabled,publicVerify:enabled,fetcher:async(url,init)=>{calls.push([String(url),init]);return calls.length===1?json({requiresTotp:true,tfaVerified:true}):json({success:true,certId:'DIL-SYNTHETIC'});}});
  const response=await handle(req('issue',{method:'POST',headers:{...auth,Origin:origin},body:JSON.stringify({name:'Synthetic',course:'Training'})}));
  assert.equal(response.status,200);assert.equal(response.headers.get('cache-control'),'no-store');
  assert.equal(calls.length,2);assert.match(calls[1][0],/\/certificates$/);assert.equal(calls[1][1].headers.Authorization,auth.Authorization);
  assert.equal(calls[1][1].redirect,'error');assert.equal(calls[1][1].cache,'no-store');
});
test('public verification drops recipient details and never forwards authentication',async()=>{
  const handle=createOperationsHandler({admin:enabled,publicVerify:enabled,fetcher:async(url,init)=>{
    assert.match(String(url),/\/certificates\/verify\?code=DIL-QA$/);assert.equal(init.headers.Authorization,undefined);
    return json({valid:true,certId:'DIL-QA',course:'Training',issuedDate:'2026-12-02',name:'Private',extra:'secret'});
  }});
  assert.deepEqual(await (await handle(req('verify&code=DIL-QA',{headers:auth}))).json(),{valid:true,certId:'DIL-QA',course:'Training',issuedDate:'2026-12-02'});
  assert.equal((await handle(req('verify&code=bad%20code'))).status,400);
});
