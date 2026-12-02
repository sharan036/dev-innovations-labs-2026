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

test('archive is disabled by default; only enabled verified sessions forward bounded PNGs to the fixed private route',async()=>{
  const png=new Uint8Array([137,80,78,71,13,10,26,10]);
  const options={method:'POST',headers:{...auth,Origin:origin,'Content-Type':'image/png'},body:png};
  const calls=[];const fetcher=async(url,opts)=>{calls.push([String(url),opts]);return calls.length===1?json({requiresTotp:true,tfaVerified:true}):json({saved:true,certId:'DIL-QA',objectPath:'gs://heartfelt-6a946.firebasestorage.app/certificates/dil-v2/DIL-QA.png'});};
  const disabledHandler=createOperationsHandler({admin:enabled,publicVerify:enabled,fetcher});
  assert.equal((await disabledHandler(req('archive&certId=DIL-QA',options))).status,503);assert.equal(calls.length,0);
  const handler=createOperationsHandler({admin:enabled,publicVerify:enabled,archive:enabled,fetcher});
  for(const [input,status] of [ [req('archive&certId=../bad',options),400],[req('archive&certId=DIL-QA',{...options,headers:{...options.headers,Origin:'https://example.invalid'}}),403],[req('archive&certId=DIL-QA',{...options,headers:{...options.headers,'Content-Type':'application/json'}}),415],[req('archive&certId=DIL-QA',{...options,body:new Uint8Array(8*1024*1024+1)}),413] ])assert.equal((await handler(input)).status,status);
  assert.equal(calls.length,0);
  const result=await handler(req('archive&certId=DIL-QA',options));assert.equal(result.status,200);assert.equal((await result.json()).saved,true);
  assert.equal(calls.length,2);assert.match(calls[1][0],/\/certificates\/archive\?certId=DIL-QA$/);assert.deepEqual(new Uint8Array(calls[1][1].body),png);assert.equal(calls[1][1].headers['Content-Type'],'image/png');
});

test('archive propagates storage conflicts without retry and never forwards data for a non-TOTP session',async()=>{
  let writes=0;
  const options={method:'POST',headers:{...auth,Origin:origin,'Content-Type':'image/png'},body:new Uint8Array([1])};
  const blocked=createOperationsHandler({admin:enabled,publicVerify:enabled,archive:enabled,fetcher:async()=>json({requiresTotp:true,tfaVerified:false})});
  assert.equal((await blocked(req('archive&certId=DIL-QA',options))).status,403);
  const handler=createOperationsHandler({admin:enabled,publicVerify:enabled,archive:enabled,fetcher:async(url)=>String(url).includes('/auth/tfa/status')?json({requiresTotp:true,tfaVerified:true}):(writes++,Response.json({error:'sensitive'},{status:409}))});
  const response=await handler(req('archive&certId=DIL-QA',options));assert.equal(response.status,409);assert.equal(writes,1);assert.ok(!(await response.text()).includes('sensitive'));
});

test('verification returns only its bounded status and optional image capability, never a storage URL',async()=>{
  const handler=createOperationsHandler({admin:enabled,publicVerify:enabled,archive:enabled,publicImage:enabled,fetcher:async()=>json({valid:true,certId:'DIL-QA',course:'Training',issuedDate:'2026-12-03',imagePreviewEnabled:true,name:'Private',imageUrl:'https://bad.invalid'})});
  assert.deepEqual(await (await handler(req('verify&code=DIL-QA'))).json(),{valid:true,certId:'DIL-QA',course:'Training',issuedDate:'2026-12-03',imagePreviewEnabled:true});
});
test('public image proxy only forwards validated IDs and bounded PNGs, without credentials or caching',async()=>{
  const calls=[];const png=new Uint8Array([137,80,78,71,13,10,26,10,1]);
  const fetcher=async(url,options)=>{calls.push([String(url),options]);return new Response(png,{headers:{'Content-Type':'image/png','Set-Cookie':'private=1','Cache-Control':'public'}});};
  const off=createOperationsHandler({admin:enabled,publicVerify:enabled,archive:enabled,fetcher});
  assert.equal((await off(req('image&code=DIL-QA'))).status,404);assert.equal(calls.length,0);
  const handle=createOperationsHandler({admin:enabled,publicVerify:enabled,archive:enabled,publicImage:enabled,fetcher});
  assert.equal((await handle(req('image&code=../secret'))).status,400);assert.equal(calls.length,0);
  const response=await handle(req('image&code=DIL-QA',{headers:auth}));
  assert.equal(response.status,200);assert.deepEqual(new Uint8Array(await response.arrayBuffer()),png);
  assert.match(calls[0][0],/\/certificates\/image\?code=DIL-QA$/);assert.equal(calls[0][1].headers.Authorization,undefined);
  assert.equal(response.headers.get('cache-control'),'no-store');assert.equal(response.headers.get('x-content-type-options'),'nosniff');assert.equal(response.headers.get('set-cookie'),null);
});
test('public image proxy rejects oversized, wrong media, non-PNG and missing upstream data',async()=>{
  for(const [upstream,status] of [[new Response('secret',{headers:{'Content-Type':'text/html'}}),502],[new Response('not PNG',{headers:{'Content-Type':'image/png'}}),502],[new Response(new Uint8Array(8*1024*1024+1),{headers:{'Content-Type':'image/png'}}),502],[Response.json({error:'private'},{status:404}),404]]){
    const handler=createOperationsHandler({admin:enabled,publicVerify:enabled,archive:enabled,publicImage:enabled,fetcher:async()=>upstream});
    const result=await handler(req('image&code=DIL-QA'));assert.equal(result.status,status);assert.ok(!(await result.text()).includes('secret'));
  }
});
test('only verified admin sessions may change archive visibility with a strict boolean and fixed registered ID',async()=>{
  const calls=[];const handler=createOperationsHandler({admin:enabled,publicVerify:enabled,archive:enabled,publicImage:enabled,fetcher:async(url,options)=>{calls.push([String(url),options]);return String(url).includes('/auth/tfa/status')?json({requiresTotp:true,tfaVerified:true}):json({certId:'DIL-QA',public:true});}});
  const send=(body,headers={...auth,Origin:origin})=>handler(req('imageVisibility',{method:'POST',headers,body:JSON.stringify(body)}));
  assert.equal((await send({certId:'DIL-QA',public:'true'})).status,400);
  assert.equal((await send({certId:'../bad',public:true})).status,400);
  assert.equal((await send({certId:'DIL-QA',public:true},{Origin:origin})).status,401);
  assert.equal(calls.length,0);
  assert.deepEqual(await (await send({certId:'DIL-QA',public:true})).json(),{certId:'DIL-QA',public:true});
  assert.equal(calls.length,2);assert.match(calls[1][0],/\/certificates\/image-visibility$/);assert.equal(calls[1][1].body,JSON.stringify({certId:'DIL-QA',public:true}));
});
