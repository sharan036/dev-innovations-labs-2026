import test from 'node:test';
import assert from 'node:assert/strict';
import {archiveCertificatePng,setCertificateImageVisibility,CERTIFICATE_ARCHIVE_ROOT,CertificateArchiveError,MAX_CERTIFICATE_ARCHIVE_BYTES} from '../../src/lib/certificate-storage.ts';

const png = new Blob(['synthetic PNG marker'],{type:'image/png'});
const id='DIL-QA-TEST';
test('archive client forwards only composed image and confirms exact registered storage path',async()=>{
  const path=CERTIFICATE_ARCHIVE_ROOT+id+'.png';
  let count=0;
  assert.equal(await archiveCertificatePng('synthetic-token',id,png,async(url,options)=>{
    count++;
    assert.equal(url,'/api/operations?op=archive&certId='+id);
    assert.equal(options.method,'POST');
    assert.equal(options.headers.Authorization,'Bearer synthetic-token');
    assert.equal(options.body,png);
    assert.equal(options.redirect,'error');
    assert.equal(options.cache,'no-store');
    return Response.json({saved:true,certId:id,objectPath:path},{status:201});
  }),path);
  assert.equal(count,1);
});
test('archive client rejects invalid files and unconfirmed or conflicting writes without retry',async()=>{
  let count=0;
  const never=async()=>{count++;throw Error('unexpected network');};
  for(const [key,blob] of [['../invalid',png],[id,new Blob([],{type:'image/png'})],[id,new Blob(['x'],{type:'text/plain'})],[id,new Blob([new Uint8Array(MAX_CERTIFICATE_ARCHIVE_BYTES+1)],{type:'image/png'})]]){
    await assert.rejects(archiveCertificatePng('token',key,blob,never),CertificateArchiveError);
  }
  assert.equal(count,0);
  await assert.rejects(archiveCertificatePng('token',id,png,async()=>{count++;return Response.json({error:'Conflict'},{status:409});}),{status:409});
  await assert.rejects(archiveCertificatePng('token',id,png,async()=>{count++;return Response.json({saved:true,certId:id,objectPath:'wrong-path'});}),{status:502});
  assert.equal(count,2);
});

test('visibility helper sends exact boolean to the fixed route and rejects unconfirmed changes',async()=>{
  let count=0;
  assert.equal(await setCertificateImageVisibility('synthetic-token',id,true,async(url,options)=>{
    count++;assert.equal(url,'/api/operations?op=imageVisibility');assert.deepEqual(JSON.parse(options.body),{certId:id,public:true});assert.equal(options.headers.Authorization,'Bearer synthetic-token');return Response.json({certId:id,public:true});
  }),true);
  await assert.rejects(setCertificateImageVisibility('token',id,false,async()=>{count++;return Response.json({certId:id,public:true});}),{status:502});
  await assert.rejects(setCertificateImageVisibility('token','../bad',true,async()=>{count++;throw Error('No call expected');}),{status:400});
  assert.equal(count,2);
});

test('archive acknowledgement requires the dedicated bucket; old and deployment destinations fail closed',async()=>{
  assert.equal(CERTIFICATE_ARCHIVE_ROOT,'gs://dil-certificates-775877524546/certificates/dil-v2/');
  for(const bucket of ['heartfelt-6a946.firebasestorage.app','gcf-v2-sources-775877524546-us-central1','gcf-v2-uploads-775877524546.us-central1.cloudfunctions.appspot.com']){
    await assert.rejects(archiveCertificatePng('synthetic-token',id,png,async()=>Response.json({saved:true,certId:id,objectPath:'gs://'+bucket+'/certificates/dil-v2/'+id+'.png'})),{status:502});
  }
});
