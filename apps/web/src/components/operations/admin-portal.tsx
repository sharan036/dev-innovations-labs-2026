'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { initializeApp, getApps, type FirebaseOptions } from '@firebase/app';
import { initializeAuth, getAuth, inMemoryPersistence, browserPopupRedirectResolver, GoogleAuthProvider, signInWithPopup, signOut, getMultiFactorResolver, multiFactor, TotpMultiFactorGenerator, type MultiFactorError, type MultiFactorResolver, type TotpSecret, type User } from '@firebase/auth';
import QRCode from 'qrcode';
import { OperationsFrame } from './operations-frame';
import { AdminAccess } from './admin-access';
import { CertificateWorkspace, type Certificate } from './certificate-workspace';
import { certificatePdf, downloadCertificate, makeCertificateArtwork, type CertificateArtwork } from '@/lib/certificate-artwork';
import { googleDriveOAuth, requestDriveToken, uploadCertificatePng, type DriveFile } from '@/lib/certificate-drive';
import { archiveCertificatePng, CertificateArchiveError, setCertificateImageVisibility } from '@/lib/certificate-storage';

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
export function AdminPortal({enabled,config,driveClientId,archiveEnabled,publicImageEnabled}:Readonly<{enabled:boolean;config:FirebaseOptions;driveClientId:string;archiveEnabled:boolean;publicImageEnabled:boolean}>) {
  const [stage,setStage]=useState<Stage>('login'),[user,setUser]=useState<User|null>(null),[resolver,setResolver]=useState<MultiFactorResolver|null>(null);
  const [secret,setSecret]=useState<TotpSecret|null>(null),[qr,setQr]=useState(''),[otp,setOtp]=useState('');
  const [busy,setBusy]=useState(false),[message,setMessage]=useState(''),[certs,setCerts]=useState<Certificate[]>([]),[count,setCount]=useState<number|null>(null);
  const [recordsReady,setRecordsReady]=useState(false);
  const [name,setName]=useState(''),[course,setCourse]=useState(''),[issued,setIssued]=useState<Certificate|null>(null),[certQr,setCertQr]=useState('');
  const [image,setImage]=useState<CertificateArtwork|null>(null),[driveFile,setDriveFile]=useState<DriveFile|null>(null);
  const [archivePath,setArchivePath]=useState('');
  const [imageVisibility,setImageVisibility]=useState<boolean|null>(null);
  useEffect(()=>()=>{if(image) URL.revokeObjectURL(image.url);},[image]);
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
  function clearExport(){setIssued(null);setCertQr('');setImage(null);setDriveFile(null);setArchivePath('');setImageVisibility(null);}
  async function prepareExport(record:Certificate) {
    const qr=await QRCode.toDataURL(canonical+'/verify/'+encodeURIComponent(record.certId),{width:512,margin:4});
    setIssued(record);setCertQr(qr);
  }
  async function logout(){await signOut(authFor(config)).catch(()=>{});setUser(null);setResolver(null);setSecret(null);setQr('');setOtp('');setCerts([]);setRecordsReady(false);setCount(null);setName('');setCourse('');clearExport();setStage('login');setMessage('');}
  async function issue(e:FormEvent) {
    e.preventDefault();if(!user||busy)return;setBusy(true);setMessage('');clearExport();
    try{const result=await operation(user,'issue',{name,course});if(result.success!==true||typeof result.certId!=='string')throw Error('Not confirmed.');setName('');setCourse('');await prepareExport(result);await load(user);setMessage('Certificate recorded.');}
    catch{setMessage('Operation not confirmed. Check the certificate list before retrying.');}finally{setBusy(false);}
  }
  async function refresh() {
    if (!user || busy) return;
    setBusy(true);setMessage('');
    try { await load(user); } catch { setMessage('Could not refresh records.'); } finally { setBusy(false); }
  }
  async function template(file: File) {
    if(busy || !user || !certQr) return;
    setImage(null);setDriveFile(null);setArchivePath('');setBusy(true);setMessage('');
    try { setImage(await makeCertificateArtwork(file,certQr)); }
    catch { setMessage('Could not generate certificate image. Check template size and format.'); }
    finally { setBusy(false); }
  }
  async function selectCertificate(id:string) {
    if(!user||busy)return;
    const record=certs.find(cert=>cert.certId===id);
    if(!record)return;
    setBusy(true);setMessage('');clearExport();
    try {await prepareExport(record);setMessage('Existing certificate ready for export. No new record created.');}
    catch {setMessage('Could not generate the certificate QR.');}finally{setBusy(false);}
  }
  async function downloadPdf() {
    if(!issued||!image||busy)return;
    setBusy(true);setMessage('');
    try {downloadCertificate(await certificatePdf(image),issued.certId+'.pdf');}
    catch {setMessage('PDF export unavailable. You can still download the PNG.');}finally{setBusy(false);}
  }
  async function saveDrive() {
    if(!user||!issued||!image||!driveClientId||busy||driveFile)return;
    const oauth=googleDriveOAuth();if(!oauth){setMessage('Google Drive connection is not ready.');return;}
    setBusy(true);setMessage('');
    try {
      // Request consent directly from the click; before transferring any artwork,
      // re-confirm the real TOTP-protected session with our secure backend.
      const token=await requestDriveToken(oauth,driveClientId,user.email??undefined);
      const session=await operation(user,'session',{});
      if(session.success!==true)throw Error('Session unavailable.');
      setDriveFile(await uploadCertificatePng(token,issued.certId,image.blob));
      setMessage('Certificate PNG saved to Google Drive.');
    }catch {setMessage('Drive upload not confirmed. Check your Drive before retrying.');}finally{setBusy(false);}
  }
  async function saveArchive() {
    if(!user||!issued||!image||!archiveEnabled||busy||archivePath)return;
    setBusy(true);setMessage('');
    try {setArchivePath(await archiveCertificatePng(await user.getIdToken(),issued.certId,image.blob));setMessage('Certificate PNG archived securely in Cloud Storage.');}
    catch(error){setMessage(error instanceof CertificateArchiveError&&error.status===409?'Certificate already archived. Existing file was not replaced.':error instanceof CertificateArchiveError&&error.status===503?'Certificate storage is not configured.':'Certificate archive not confirmed. Check storage before retrying.');}
    finally{setBusy(false);}
  }
  async function changeImageVisibility(visible:boolean) {
    if(!user||!issued||!archiveEnabled||busy||(visible&&!publicImageEnabled))return;
    setBusy(true);setMessage('');
    try {
      setImageVisibility(await setCertificateImageVisibility(await user.getIdToken(),issued.certId,visible));
      setMessage(visible?'Certificate image published on its verification page.':'Certificate image hidden from public verification. The archive is unchanged.');
    }catch(error){
      setMessage(error instanceof CertificateArchiveError&&error.status===404?'Archive this certificate PNG before publishing it.':error instanceof CertificateArchiveError&&error.status===503?'Public certificate images are not configured.':'Image visibility not confirmed. Check the verification page before retrying.');
    }finally{setBusy(false);}
  }
  return <OperationsFrame kind="admin">
    {enabled && stage === 'dashboard' && user ? <CertificateWorkspace
      busy={busy} message={message} certs={certs} recordsReady={recordsReady} count={count}
      name={name} course={course} issued={issued} certQr={certQr} image={image} driveClientId={driveClientId} driveFile={driveFile}
      archiveEnabled={archiveEnabled} archivePath={archivePath} onSaveArchive={saveArchive}
      publicImageEnabled={publicImageEnabled} imageVisibility={imageVisibility} onSetImageVisibility={changeImageVisibility}
      onNameChange={setName} onCourseChange={setCourse} onIssue={issue} onRefresh={refresh} onLogout={logout} onTemplate={template}
      onSelectCertificate={selectCertificate} onDownloadPdf={downloadPdf} onSaveDrive={saveDrive}
    /> : <AdminAccess enabled={enabled} stage={stage === 'dashboard' ? 'login' : stage} busy={busy} message={message}
      setupKey={secret?.secretKey ?? ''} qr={qr} otp={otp} onLogin={login} onSetup={setup} onOtpChange={setOtp} onVerify={verify} onLogout={logout}/>
    }
  </OperationsFrame>;
}
