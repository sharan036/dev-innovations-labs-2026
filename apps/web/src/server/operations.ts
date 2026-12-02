const API = 'https://app-3rconxdx6q-uc.a.run.app';
const routes = {
  status: ['GET','/auth/tfa/status'],
  session: ['POST','/auth/tfa/verify-login'],
  list: ['GET','/certificates'],
  issue: ['POST','/certificates'],
  count: ['GET','/certificates/verifications'],
  archive: ['POST','/certificates/archive'],
  verify: ['GET','/certificates/verify'],
  image: ['GET','/certificates/image'],
  imageVisibility: ['POST','/certificates/image-visibility'],
} as const;
const reply = (body: unknown, status=200) => Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
const MAX_ARCHIVE_BYTES=8*1024*1024;

async function boundedImage(request:Pick<Request,'body'>):Promise<ArrayBuffer> {
  const reader=request.body?.getReader();
  if(!reader)throw Error('empty image');
  const chunks:Uint8Array[]=[];let total=0;
  try {
    for(;;){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;
      if(total>MAX_ARCHIVE_BYTES){await reader.cancel();throw Error('oversize');}chunks.push(value);}
    if(!total)throw Error('empty image');
    const bytes=new Uint8Array(total);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
    return bytes.buffer;
  }finally{reader.releaseLock();}
}

async function boundedBody(request: Request): Promise<string> {
  const reader = request.body?.getReader();
  if (!reader) return '{}';
  const decoder = new TextDecoder();
  let total=0, body='';
  try {
    for (;;) {
      const {done,value} = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > 4096) { await reader.cancel(); throw Error('oversize'); }
      body += decoder.decode(value,{stream:true});
    }
    return body + decoder.decode();
  } finally { reader.releaseLock(); }
}

export function createOperationsHandler(config: { admin: () => boolean; publicVerify: () => boolean; archive?:()=>boolean; publicImage?:()=>boolean; fetcher?: typeof fetch }) {
  const requestUpstream = config.fetcher ?? fetch;
  return async (request: Request): Promise<Response> => {
    const url = new URL(request.url);
    const op = url.searchParams.get('op') ?? '';
    if (!Object.hasOwn(routes,op)) return reply({error:'Unknown operation.'},404);
    const [method,path] = routes[op as keyof typeof routes];
    if (request.method !== method) return reply({error:'Method not allowed.'},405);
    const imageOp=op==='image', visibilityOp=op==='imageVisibility';
    const publicOp = op === 'verify'||imageOp;
    const archiveOp=op==='archive';
    const imageEnabled=()=>config.archive?.()===true&&config.publicImage?.()===true;
    if (!(publicOp ? config.publicVerify() : config.admin())) return reply({error:'This service is not enabled yet.'},503);
    if((archiveOp||visibilityOp)&&!config.archive?.())return reply({error:'Certificate storage is not enabled.'},503);
    if(imageOp&&!imageEnabled())return reply({error:'Certificate image unavailable.'},404);
    const token = request.headers.get('authorization') ?? '';
    if (!publicOp && !/^Bearer [^\s,]{1,8192}$/.test(token)) return reply({error:'Sign in required.'},401);
    const target = new URL(path,API);
    if (publicOp) {
      const code = url.searchParams.get('code') ?? '';
      if (!/^[a-zA-Z0-9_-]{1,80}$/.test(code)) return reply({error:'Invalid certificate ID.'},400);
      target.searchParams.set('code',code);
    }
    if(archiveOp){const id=url.searchParams.get('certId')??'';if(!/^[a-zA-Z0-9_-]{1,80}$/.test(id))return reply({error:'Invalid certificate ID.'},400);target.searchParams.set('certId',id);}
    const headers: Record<string,string> = {Accept:imageOp?'image/png':'application/json'};
    if (!publicOp) headers.Authorization=token;
    let body: string | ArrayBuffer | undefined;
    if (method==='POST') {
      const origin=request.headers.get('origin');
      const host=request.headers.get('host');
      const allowed=new Set([url.origin,'https://devinnovations.co.in']);
      if(host&&/^[a-z0-9.\-]+(?::\d+)?$/i.test(host)) allowed.add(url.protocol+'//'+host);
      if(!origin||!allowed.has(origin)||request.headers.get('sec-fetch-site')==='cross-site') return reply({error:'Invalid request origin.'},403);
      if(archiveOp){
        if(request.headers.get('content-type')!=='image/png'||(request.headers.get('content-encoding')??'identity')!=='identity')return reply({error:'PNG image required.'},415);
        try{body=await boundedImage(request);}catch(error){return reply({error:'Invalid or oversized certificate image.'},error instanceof Error&&error.message==='oversize'?413:400);}
        headers['Content-Type']='image/png';
      }else{
        try {
          body=await boundedBody(request);
          const input=JSON.parse(body);
          if(visibilityOp){
            if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).length!==2||typeof input.certId!=='string'||! /^[a-zA-Z0-9_-]{1,80}$/.test(input.certId)||typeof input.public!=='boolean')return reply({error:'Invalid visibility request.'},400);
            if(input.public&&!imageEnabled())return reply({error:'Image publication is not enabled.'},503);
          }
        }
        catch { return reply({error:'Invalid request.'},400); }
        headers['Content-Type']='application/json';
      }
    }
    try {
      // This session contract also prevents accidental access to the old deployment.
      if (!publicOp && op !== 'status') {
        const guard=await requestUpstream(new URL('/auth/tfa/status',API),{
          headers:{Authorization:token,Accept:'application/json'},cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000),
        });
        if (!guard.ok) return reply({error:'Sign in again or check administrator access.'},guard.status===401?401:403);
        const session=await guard.json();
        if (session.requiresTotp!==true || session.tfaVerified!==true) return reply({error:'Authenticator verification required.'},403);
      }
      const response=await requestUpstream(target,{method,headers,body,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(archiveOp||imageOp||visibilityOp?30000:15000)});
      if (!response.ok) {
        const status=((archiveOp||visibilityOp||imageOp)?[400,401,403,404,409,413,415,429,503]:[400,401,403,404,429]).includes(response.status)?response.status:502;
        return reply({error:status===502?'Operation not confirmed. Check existing records before retrying.':'Request rejected. Check your input or sign in again.'},status);
      }
      if(imageOp){
        if(response.headers.get('content-type')!=='image/png'||(response.headers.get('content-encoding')??'identity')!=='identity'||Number(response.headers.get('content-length'))>MAX_ARCHIVE_BYTES)return reply({error:'Certificate image unavailable.'},502);
        const bytes=await boundedImage(response);
        const magic=[137,80,78,71,13,10,26,10];
        if(bytes.byteLength<=8||!magic.every((byte,i)=>new Uint8Array(bytes)[i]===byte))return reply({error:'Certificate image unavailable.'},502);
        return new Response(bytes,{headers:{'Content-Type':'image/png','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, noimageindex','Cross-Origin-Resource-Policy':'same-origin','Content-Disposition':'inline'}});
      }
      const data=await response.json();
      if (publicOp) return reply(data.valid===true?{valid:true,certId:data.certId,course:data.course,issuedDate:data.issuedDate,...(imageEnabled()&&data.imagePreviewEnabled===true?{imagePreviewEnabled:true}:{})}:{valid:false});
      if (op==='status' && data.requiresTotp!==true) return reply({error:'Secure backend not available.'},503);
      return reply(data);
    } catch { return reply({error:'Service unavailable. Please check before retrying.'},502); }
  };
}
