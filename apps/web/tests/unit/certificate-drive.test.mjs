import test from 'node:test';
import assert from 'node:assert/strict';
import { DRIVE_FILE_SCOPE, requestDriveToken, uploadCertificatePng, validDriveClientId } from '../../src/lib/certificate-drive.ts';

const clientId = '123-test.apps.googleusercontent.com';
const token = 'synthetic-drive-token';
const certificateId = 'DIL-QA-EXPORT';
const png = new Blob([new Uint8Array([137,80,78,71,13,10,26,10])], {type:'image/png'});
const sessionUrl = 'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&upload_id=synthetic';

test('Drive consent requests only the newly created file scope, not full Drive access', async () => {
  let options;
  const oauth = {initTokenClient(config) { options = config; return {requestAccessToken({prompt}) {
    assert.equal(prompt,'consent'); config.callback({access_token:token,scope:DRIVE_FILE_SCOPE});
  }}; }};
  assert.equal(await requestDriveToken(oauth,clientId,'owner@example.invalid'),token);
  assert.equal(options.scope,DRIVE_FILE_SCOPE);
  assert.equal(options.include_granted_scopes,false);
  assert.equal(options.login_hint,'owner@example.invalid');
  assert.equal(validDriveClientId(clientId),true);
  assert.equal(validDriveClientId('not-a-google-client'),false);
});
test('denied scopes and popup errors fail without returning a token', async () => {
  for (const invoke of [c=>c.callback({access_token:token,scope:'openid'}),c=>c.error_callback({type:'popup_closed'})]) {
    await assert.rejects(requestDriveToken({initTokenClient:c=>({requestAccessToken:()=>invoke(c)})},clientId));
  }
});
test('private Drive upload sends a PNG with registered certificate ID and confirms creation', async () => {
  const calls=[];
  const fetcher=async(url,options)=>{calls.push({url:String(url),options});return calls.length===1?new Response(null,{headers:{Location:sessionUrl}}):Response.json({id:'syntheticDriveFile',name:certificateId+'.png'});};
  assert.deepEqual(await uploadCertificatePng(token,certificateId,png,fetcher),{name:certificateId+'.png',url:'https://drive.google.com/file/d/syntheticDriveFile/view'});
  assert.equal(calls.length,2);
  assert.match(calls[0].url,/^https:\/\/www\.googleapis\.com\/upload\/drive\/v3\/files\?/);
  assert.equal(calls[0].options.headers.Authorization,'Bearer '+token);
  assert.deepEqual(JSON.parse(calls[0].options.body),{name:certificateId+'.png',mimeType:'image/png'});
  assert.equal(calls[1].url,sessionUrl);
  assert.equal(calls[1].options.method,'PUT');
  assert.equal(calls[1].options.body,png);
  assert.ok(calls.every(c=>c.options.redirect==='error'));
});
test('rejects invalid file, certificate ID, untrusted session URL, and unconfirmed upload; never automatically retries', async () => {
  const forbidden=async()=>{throw Error('Unexpected network');};
  await assert.rejects(uploadCertificatePng(token,'../bad',png,forbidden));
  await assert.rejects(uploadCertificatePng(token,certificateId,new Blob(['x'],{type:'image/jpeg'}),forbidden));
  let calls=0;
  await assert.rejects(uploadCertificatePng(token,certificateId,png,async()=>{calls++;return new Response(null,{headers:{Location:'https://example.invalid/token'}});}));
  assert.equal(calls,1);
  calls=0;
  await assert.rejects(uploadCertificatePng(token,certificateId,png,async()=>{calls++;return calls===1?new Response(null,{headers:{Location:sessionUrl}}):Response.json({id:'invalid',name:'wrong.png'});}));
  assert.equal(calls,2);
});
