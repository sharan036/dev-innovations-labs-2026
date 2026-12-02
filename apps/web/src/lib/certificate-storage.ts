export const MAX_CERTIFICATE_ARCHIVE_BYTES=8*1024*1024;
export const CERTIFICATE_ARCHIVE_ROOT='gs://heartfelt-6a946.firebasestorage.app/certificates/dil-v2/';
export class CertificateArchiveError extends Error {readonly status:number;constructor(status:number){super('Certificate archive not confirmed.');this.status=status;}}
export async function archiveCertificatePng(token:string,certId:string,png:Blob,fetcher:typeof fetch=fetch):Promise<string> {
  if(!/^[A-Za-z0-9_-]{1,80}$/.test(certId)||png.type!=='image/png'||png.size===0||png.size>MAX_CERTIFICATE_ARCHIVE_BYTES)throw new CertificateArchiveError(400);
  const response=await fetcher('/api/operations?op=archive&certId='+encodeURIComponent(certId),{
    method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'image/png'},body:png,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(45000),
  });
  if(!response.ok)throw new CertificateArchiveError(response.status);
  const result:unknown=await response.json();const path=CERTIFICATE_ARCHIVE_ROOT+certId+'.png';
  if(!result||typeof result!=='object'||!('saved' in result)||result.saved!==true||!('certId' in result)||result.certId!==certId||!('objectPath' in result)||result.objectPath!==path)throw new CertificateArchiveError(502);
  return path;
}

export async function setCertificateImageVisibility(token:string,certId:string,visible:boolean,fetcher:typeof fetch=fetch):Promise<boolean>{
  if(!/^[A-Za-z0-9_-]{1,80}$/.test(certId)||typeof visible!=='boolean')throw new CertificateArchiveError(400);
  const response=await fetcher('/api/operations?op=imageVisibility',{
    method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:JSON.stringify({certId,public:visible}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(45000),
  });
  if(!response.ok)throw new CertificateArchiveError(response.status);
  const data:unknown=await response.json();
  if(!data||typeof data!=='object'||!('certId' in data)||data.certId!==certId||!('public' in data)||data.public!==visible)throw new CertificateArchiveError(502);
  return visible;
}
