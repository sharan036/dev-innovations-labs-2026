'use client';
import { useState, type FormEvent } from 'react';
import { initializeApp, getApps, type FirebaseOptions } from '@firebase/app';
import { initializeAuth, getAuth, inMemoryPersistence, browserPopupRedirectResolver, GoogleAuthProvider, signInWithPopup, signOut, getMultiFactorResolver, multiFactor, TotpMultiFactorGenerator, type MultiFactorError, type MultiFactorResolver, type TotpSecret, type User } from '@firebase/auth';
import QRCode from 'qrcode';
import { OperationsFrame } from './operations-frame';
import { AdminAccess } from './admin-access';
import { CertificateWorkspace, type Certificate } from './certificate-workspace';

type Stage='login'|'enrollment'|'challenge'|'dashboard';
const canonical='https://devinnovations.co.in';
const codeValid=(code:string)=>/^\d{6}$/.test(code);
function authFor(config:FirebaseOptions) {
  const existing=getApps().find(a=>a.name==='dil-operations');
  if(existing) return getAuth(existing);
  return initializeAuth(initializeApp(config,'dil-operations'),{persistence:inMemoryPersistence,popupRedirectResolver:browserPopupRedirectResolver});
}
async function operation(user:User,op:string,body?:Record<string,string>) {
  const token=await user.getIdToken();
  const response=await fetch('/api/operations?op='+op,{
    method:body===undefined?'GET':'POST',
    headers:{Authorization:'Bearer '+token,...(body===undefined?{}:{'Content-Type':'application/json'})},
    body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',
  });
  if(!response.ok) throw Error('Operation not confirmed. Check existing records or sign in again.');
  return response.json();
}
async function makeCertificateImage(file:File,qrUrl:string) {
  if(file.size>10*1024*1024||!['image/png','image/jpeg'].includes(file.type)) throw Error('Choose a PNG or JPEG up to 10 MB.');
  const template=await createImageBitmap(file);
  try {
    if(template.width*template.height>16_000_000||template.width<200||template.height<200) throw Error('Invalid template dimensions.');
    const qr=await createImageBitmap(await (await fetch(qrUrl)).blob());
    try {
      const canvas=document.createElement('canvas');canvas.width=template.width;canvas.height=template.height;
      const ctx=canvas.getContext('2d');if(!ctx) throw Error('Image export unavailable.');
      ctx.drawImage(template,0,0);const size=Math.floor(Math.min(canvas.width,canvas.height)*.18), pad=Math.floor(size*.15);
      ctx.drawImage(qr,canvas.width-size-pad,canvas.height-size-pad,size,size);
      return canvas.toDataURL('image/png');
    } finally{qr.close();}
  } finally{template.close();}
}
export function AdminPortal({enabled,config}:Readonly<{enabled:boolean;config:FirebaseOptions}>) {
  const [stage,setStage]=useState<Stage>('login'),[user,setUser]=useState<User|null>(null),[resolver,setResolver]=useState<MultiFactorResolver|null>(null);
  const [secret,setSecret]=useState<TotpSecret|null>(null),[qr,setQr]=useState(''),[otp,setOtp]=useState('');
  const [busy,setBusy]=useState(false),[message,setMessage]=useState(''),[certs,setCerts]=useState<Certificate[]>([]),[count,setCount]=useState<number|null>(null);
  const [recordsReady,setRecordsReady]=useState(false);
  const [name,setName]=useState(''),[course,setCourse]=useState(''),[issued,setIssued]=useState<Certificate|null>(null),[certQr,setCertQr]=useState(''),[image,setImage]=useState('');
  async function load(owner:User){
    const rows=await operation(owner,'list');if(!Array.isArray(rows)) throw Error('Certificate list unavailable.');
    setCerts(rows);setRecordsReady(true);try{const stats=await operation(owner,'count');setCount(typeof stats.count==='number'?stats.count:null);}catch{setCount(null);}
  }
  async function accept(owner:User) {
    const status=await operation(owner,'status');
    if(status.tfaVerified===true&&status.requiresTotp===true){
      await operation(owner,'session',{});setUser(owner);setStage('dashboard');await load(owner);
    } else if(status.requiresTotp===true&&multiFactor(owner).enrolledFactors.length===0){
      setUser(owner);setStage('enrollment');
    } else {await signOut(authFor(config));setUser(null);setStage('login');throw Error('Sign in again with your enrolled authenticator.');}
  }
  async function login() {
    setBusy(true);setMessage('');
    try {const a=authFor(config);const provider=new GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});await accept((await signInWithPopup(a,provider)).user);}
    catch(error) {
      if((error as {code?:string}).code==='auth/multi-factor-auth-required'){
        const next=getMultiFactorResolver(authFor(config),error as MultiFactorError);
        if(next.hints.some(h=>h.factorId===TotpMultiFactorGenerator.FACTOR_ID)){setResolver(next);setStage('challenge');setOtp('');}
        else setMessage('A TOTP authenticator is required.');
      }else{await signOut(authFor(config)).catch(()=>{});setUser(null);setStage('login');setMessage('Sign-in unavailable or administrator access not approved.');}
    }finally{setBusy(false);}
  }
  async function setup() {
    if(!user)return;setBusy(true);setMessage('');
    try{const status=await operation(user,'status');if(status.requiresTotp!==true)throw Error('Access unavailable.');const next=await TotpMultiFactorGenerator.generateSecret(await multiFactor(user).getSession());setSecret(next);setQr(await QRCode.toDataURL(next.generateQrCodeUrl(user.email??'Administrator','Dev Innovations Labs')));}
    catch{setMessage('Authenticator setup unavailable. Check Firebase TOTP configuration.');}finally{setBusy(false);}
  }
  async function verify(e:FormEvent) {
    e.preventDefault();if(!codeValid(otp))return;setBusy(true);setMessage('');
    try{
      if(stage==='enrollment'&&user&&secret){
        await multiFactor(user).enroll(TotpMultiFactorGenerator.assertionForEnrollment(secret,otp),'DIL Authenticator');
        await signOut(authFor(config));setUser(null);setSecret(null);setQr('');setOtp('');setStage('login');setMessage('Authenticator enrolled. Sign in again and enter your new code.');
      }else if(stage==='challenge'&&resolver){
        const hint=resolver.hints.find(h=>h.factorId===TotpMultiFactorGenerator.FACTOR_ID);
        if(!hint)throw Error('Authenticator required.');
        const result=await resolver.resolveSignIn(TotpMultiFactorGenerator.assertionForSignIn(hint.uid,otp));
        setResolver(null);setOtp('');await accept(result.user);
      }
    }catch{setMessage('Verification failed. Use a current authenticator code or sign in again.');}finally{setBusy(false);}
  }
  async function logout(){await signOut(authFor(config)).catch(()=>{});setUser(null);setResolver(null);setSecret(null);setQr('');setOtp('');setCerts([]);setRecordsReady(false);setCount(null);setName('');setCourse('');setIssued(null);setCertQr('');setImage('');setStage('login');setMessage('');}
  async function issue(e:FormEvent) {
    e.preventDefault();if(!user||busy)return;setBusy(true);setMessage('');setImage('');setCertQr('');setIssued(null);
    try{const result=await operation(user,'issue',{name,course});if(result.success!==true||typeof result.certId!=='string')throw Error('Not confirmed.');setIssued(result);setName('');setCourse('');setCertQr(await QRCode.toDataURL(canonical+'/verify/'+encodeURIComponent(result.certId),{width:512,margin:4}));await load(user);setMessage('Certificate recorded.');}
    catch{setMessage('Operation not confirmed. Check the certificate list before retrying.');}finally{setBusy(false);}
  }
  async function refresh() {
    if (!user || busy) return;
    setBusy(true);setMessage('');
    try { await load(user); } catch { setMessage('Could not refresh records.'); } finally { setBusy(false); }
  }
  async function template(file: File) {
    if(busy || !user || !certQr) return;
    setImage('');setBusy(true);setMessage('');
    try { setImage(await makeCertificateImage(file,certQr)); }
    catch { setMessage('Could not generate certificate image. Check template size and format.'); }
    finally { setBusy(false); }
  }
  return <OperationsFrame kind="admin">
    {enabled && stage === 'dashboard' && user ? <CertificateWorkspace
      busy={busy} message={message} certs={certs} recordsReady={recordsReady} count={count}
      name={name} course={course} issued={issued} certQr={certQr} image={image}
      onNameChange={setName} onCourseChange={setCourse} onIssue={issue} onRefresh={refresh} onLogout={logout} onTemplate={template}
    /> : <AdminAccess enabled={enabled} stage={stage === 'dashboard' ? 'login' : stage} busy={busy} message={message}
      setupKey={secret?.secretKey ?? ''} qr={qr} otp={otp} onLogin={login} onSetup={setup} onOtpChange={setOtp} onVerify={verify} onLogout={logout}/>
    }
  </OperationsFrame>;
}
