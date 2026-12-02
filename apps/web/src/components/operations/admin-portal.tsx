'use client';
import { useState, type FormEvent } from 'react';
import { initializeApp, getApps, type FirebaseOptions } from '@firebase/app';
import { initializeAuth, getAuth, inMemoryPersistence, browserPopupRedirectResolver, GoogleAuthProvider, signInWithPopup, signOut, getMultiFactorResolver, multiFactor, TotpMultiFactorGenerator, type MultiFactorError, type MultiFactorResolver, type TotpSecret, type User } from '@firebase/auth';
import QRCode from 'qrcode';
import Image from 'next/image';
import Link from 'next/link';

type Certificate={certId:string;name:string;course:string;issuedDate:string};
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
  const [name,setName]=useState(''),[course,setCourse]=useState(''),[issued,setIssued]=useState<Certificate|null>(null),[certQr,setCertQr]=useState(''),[image,setImage]=useState('');
  async function load(owner:User){
    const rows=await operation(owner,'list');if(!Array.isArray(rows)) throw Error('Certificate list unavailable.');
    setCerts(rows);try{const stats=await operation(owner,'count');setCount(typeof stats.count==='number'?stats.count:null);}catch{setCount(null);}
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
  async function logout(){await signOut(authFor(config)).catch(()=>{});setUser(null);setResolver(null);setSecret(null);setQr('');setOtp('');setCerts([]);setCount(null);setName('');setCourse('');setIssued(null);setCertQr('');setImage('');setStage('login');setMessage('');}
  async function issue(e:FormEvent) {
    e.preventDefault();if(!user||busy)return;setBusy(true);setMessage('');setImage('');setCertQr('');setIssued(null);
    try{const result=await operation(user,'issue',{name,course});if(result.success!==true||typeof result.certId!=='string')throw Error('Not confirmed.');setIssued(result);setName('');setCourse('');setCertQr(await QRCode.toDataURL(canonical+'/verify/'+encodeURIComponent(result.certId),{width:512,margin:4}));await load(user);setMessage('Certificate recorded.');}
    catch{setMessage('Operation not confirmed. Check the certificate list before retrying.');}finally{setBusy(false);}
  }
  return <main className="operations shell"><header className="operations-header"><div><p className="eyebrow">DIL / Secure operations</p><h1>Certificate administration</h1></div><Link href="/" className="button button-outline">Back to website</Link></header>
  {!enabled?<section className="operations-panel"><h2>Secure administration is not enabled</h2><p>Configure the authorized Firebase sign-in and backend before using this portal.</p></section>:<>
  {message&&<p className="operations-status" role="status">{message}</p>}
  {stage==='login'&&<section className="operations-panel"><h2>Administrator sign-in</h2><p>Only approved Google accounts with authenticator verification can access private records.</p><button disabled={busy} className="button button-cyan" onClick={login}>Sign in with Google</button></section>}
  {stage==='enrollment'&&<section className="operations-panel"><h2>Set up your authenticator</h2><p>Scan the locally generated QR code with an authenticator app. Do not share this setup key.</p>{!secret?<button disabled={busy} className="button button-cyan" onClick={setup}>Generate setup QR</button>:<>{qr&&<Image src={qr} alt="Authenticator setup QR" width={220} height={220} unoptimized/>}<p className="operations-key">{secret.secretKey}</p></>}</section>}
  {(stage==='challenge'||(stage==='enrollment'&&secret))&&<form className="operations-panel" onSubmit={verify}><h2>Verify authenticator code</h2><label htmlFor="otp">Six-digit code</label><input id="otp" value={otp} onChange={e=>setOtp(e.target.value.replace(/\D/g,'').slice(0,6))} inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{6}"/><button disabled={busy||!codeValid(otp)} className="button button-cyan" type="submit">Verify</button></form>}
  {stage!=='login'&&<button className="button button-outline" disabled={busy} onClick={logout}>Sign out</button>}
  {stage==='dashboard'&&user&&<>
    <section className="operations-stats"><article className="operations-panel"><p>Certificates</p><h2>{certs.length}</h2></article><article className="operations-panel"><p>Verification records</p><h2>{count??'—'}</h2></article></section>
    <form className="operations-panel" onSubmit={issue}><h2>Issue certificate</h2><label htmlFor="recipient">Recipient</label><input id="recipient" required maxLength={160} value={name} onChange={e=>setName(e.target.value)}/><label htmlFor="course">Course</label><input id="course" required maxLength={160} value={course} onChange={e=>setCourse(e.target.value)}/><button type="submit" disabled={busy} className="button button-cyan">Issue certificate &amp; generate QR</button></form>
    {issued&&<section className="operations-panel"><h2>Certificate recorded</h2><p className="operations-key">{issued.certId}</p>{certQr&&<><Image src={certQr} alt="Certificate verification QR" width={200} height={200} unoptimized/><a href={certQr} download={issued.certId+'-qr.png'} className="button button-outline">Download QR</a><Link href={'/verify/'+encodeURIComponent(issued.certId)}>Open public verification</Link><label htmlFor="template">Optional certificate template (PNG or JPEG)</label><input id="template" type="file" accept="image/png,image/jpeg" onChange={async e=>{const file=e.target.files?.[0];if(file){try{setImage(await makeCertificateImage(file,certQr));}catch{setMessage('Could not generate certificate image. Check template size and format.');}}}}/>{image&&<a href={image} download={issued.certId+'.png'} className="button button-cyan">Download certificate image</a>}</>}</section>}
    <section className="operations-panel"><h2>Existing certificates</h2><button disabled={busy} className="button button-outline" onClick={async()=>{setBusy(true);try{await load(user);}catch{setMessage('Could not refresh records.');}finally{setBusy(false);}}}>Refresh records</button><div className="operations-table"><table><thead><tr><th>ID</th><th>Recipient</th><th>Course</th><th>Issued</th></tr></thead><tbody>{certs.map(c=><tr key={c.certId}><td><Link href={'/verify/'+encodeURIComponent(c.certId)}>{c.certId}</Link></td><td>{c.name}</td><td>{c.course}</td><td>{c.issuedDate}</td></tr>)}</tbody></table></div></section>
  </>}
  </>}
  </main>;
}
