export const DRIVE_FILE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
const DRIVE_UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';
const MAX_DRIVE_BYTES = 64 * 1024 * 1024;

type TokenResponse = Readonly<{access_token?:string; scope?:string; error?:string}>;
type TokenOptions = Readonly<{
  client_id:string; scope:string; include_granted_scopes:boolean; login_hint?:string;
  callback:(response:TokenResponse)=>void; error_callback:()=>void;
}>;
export type GoogleDriveOAuth = Readonly<{
  initTokenClient:(options:TokenOptions)=>{requestAccessToken:(options:{prompt:string})=>void};
}>;
export type DriveFile = Readonly<{name:string;url:string}>;

export function validDriveClientId(value:string) {
  return /^[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(value);
}
export function googleDriveOAuth():GoogleDriveOAuth|undefined {
  return (window as Window & {google?:{accounts?:{oauth2?:GoogleDriveOAuth}}}).google?.accounts?.oauth2;
}

// Call directly from a user gesture. Google consent is independent from the
// signed Firebase administrator session. The token is never persisted.
export function requestDriveToken(oauth:GoogleDriveOAuth,clientId:string,loginHint?:string):Promise<string> {
  if(!validDriveClientId(clientId)) return Promise.reject(Error('Drive configuration is unavailable.'));
  return new Promise((resolve,reject)=>{
    const fail=()=>{clearTimeout(timer);reject(Error('Google Drive permission was not granted.'));};
    const timer=setTimeout(fail,120_000);
    try {
      oauth.initTokenClient({client_id:clientId,scope:DRIVE_FILE_SCOPE,include_granted_scopes:false,
        ...(loginHint?{login_hint:loginHint}:{}),
        callback:response=>{
          if(response.error||!response.access_token||!response.scope?.split(/\s+/).includes(DRIVE_FILE_SCOPE)) {fail();return;}
          clearTimeout(timer);resolve(response.access_token);
        },error_callback:fail}).requestAccessToken({prompt:'consent'});
    } catch {fail();}
  });
}

// Resumable create + one PUT supports both small and large high-resolution PNGs.
// No automatic retry, update, public sharing, or forwarding to a third-party URL.
export async function uploadCertificatePng(token:string,certId:string,png:Blob,fetcher:typeof fetch=fetch):Promise<DriveFile> {
  if(!token||/\s/.test(token)||!/^[A-Za-z0-9_-]{1,80}$/.test(certId)||png.type!=='image/png'||png.size===0||png.size>MAX_DRIVE_BYTES) throw Error('Invalid certificate export.');
  const name=certId+'.png';
  const initial=await fetcher(DRIVE_UPLOAD+'?uploadType=resumable&fields=id,name',{
    method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Type':'image/png','X-Upload-Content-Length':String(png.size)},
    body:JSON.stringify({name,mimeType:'image/png'}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(30_000),
  });
  const location=initial.headers.get('location');
  if(!initial.ok||!location) throw Error('Drive upload unavailable.');
  const uploadUrl=new URL(location);
  if(uploadUrl.origin!=='https://www.googleapis.com'||uploadUrl.pathname!=='/upload/drive/v3/files'||!uploadUrl.searchParams.has('upload_id')||uploadUrl.username||uploadUrl.password) throw Error('Invalid Drive upload session.');
  const output=await fetcher(uploadUrl,{
    method:'PUT',headers:{Authorization:'Bearer '+token,'Content-Type':'image/png'},body:png,
    cache:'no-store',redirect:'error',signal:AbortSignal.timeout(120_000),
  });
  if(!output.ok) throw Error('Drive upload not confirmed.');
  const result:unknown=await output.json();
  if(!result||typeof result!=='object'||!('id' in result)||!('name' in result)||typeof result.id!=='string'||!/^[A-Za-z0-9_-]{1,256}$/.test(result.id)||result.name!==name) throw Error('Drive upload not confirmed.');
  return {name,url:'https://drive.google.com/file/d/'+result.id+'/view'};
}
