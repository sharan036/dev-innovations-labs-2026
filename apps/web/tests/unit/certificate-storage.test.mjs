import test from 'node:test';
import assert from 'node:assert/strict';
import {archiveCertificatePng,CERTIFICATE_ARCHIVE_ROOT,CertificateArchiveError,MAX_CERTIFICATE_ARCHIVE_BYTES} from '../../src/lib/certificate-storage.ts';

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
