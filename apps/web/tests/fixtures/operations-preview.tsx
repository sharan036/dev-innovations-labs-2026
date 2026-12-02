'use client';

import { useEffect, useState } from 'react';
import { AdminAccess, type AccessStage } from '@/components/operations/admin-access';
import { CertificateWorkspace, type Certificate } from '@/components/operations/certificate-workspace';
import { OperationsFrame } from '@/components/operations/operations-frame';
import { certificatePdf, downloadCertificate, makeCertificateArtwork, type CertificateArtwork } from '@/lib/certificate-artwork';
import { googleDriveOAuth, requestDriveToken, uploadCertificatePng, type DriveFile } from '@/lib/certificate-drive';
import { archiveCertificatePng, setCertificateImageVisibility } from '@/lib/certificate-storage';

// Imported only into a temporary, local-only test app. This is presentation
// state, not Firebase authentication or a production session.
const record:Certificate={certId:'DIL-QA-FIXTURE',name:'Synthetic Recipient',course:'Synthetic Training',issuedDate:'2026-12-02'};
const second:Certificate={certId:'DIL-QA-EXISTING',name:'Synthetic Existing',course:'Synthetic Training',issuedDate:'2026-12-02'};
const testClientId='123-fixture.apps.googleusercontent.com';

export function OperationsPreview({screen,qr}:Readonly<{screen:string;qr:string}>) {
  const [stage,setStage]=useState<AccessStage|'dashboard'>(screen==='dashboard'||screen==='export'?'dashboard':screen==='challenge'?'challenge':screen==='enrollment'?'enrollment':'login');
  const [showQr,setShowQr]=useState(false),[otp,setOtp]=useState(''),[name,setName]=useState(''),[course,setCourse]=useState('');
  const [issued,setIssued]=useState<Certificate|null>(screen==='dashboard'?record:null);
  const [message,setMessage]=useState('');
  const [image,setImage]=useState<CertificateArtwork|null>(null),[driveFile,setDriveFile]=useState<DriveFile|null>(null),[busy,setBusy]=useState(false);
  const [archivePath,setArchivePath]=useState('');
  const [imageVisibility,setImageVisibility]=useState<boolean|null>(null);
  useEffect(()=>()=>{if(image)URL.revokeObjectURL(image.url);},[image]);
  const clear=()=>{setImage(null);setDriveFile(null);setArchivePath('');setImageVisibility(null);};
  function logout(){setStage('login');setOtp('');setShowQr(false);setIssued(null);setName('');setCourse('');setMessage('');clear();}
  async function template(file:File){setBusy(true);clear();try{setImage(await makeCertificateArtwork(file,qr));}catch{setMessage('Invalid synthetic template.');}finally{setBusy(false);}}
  async function pdf(){if(!image||!issued)return;setBusy(true);try{downloadCertificate(await certificatePdf(image),issued.certId+'.pdf');}finally{setBusy(false);}}
  async function drive(){if(!image||!issued||screen!=='export')return;const oauth=googleDriveOAuth();if(!oauth)return;setBusy(true);try{setDriveFile(await uploadCertificatePng(await requestDriveToken(oauth,testClientId),issued.certId,image.blob));}catch{setMessage('Synthetic Drive upload failed.');}finally{setBusy(false);}}
  async function archive(){if(!image||!issued||screen!=='export')return;setBusy(true);try{setArchivePath(await archiveCertificatePng('synthetic-admin-token',issued.certId,image.blob));}catch{setMessage('Synthetic archive failed.');}finally{setBusy(false);}}
  async function visibility(visible:boolean){if(!issued||screen!=='export')return;setBusy(true);try{setImageVisibility(await setCertificateImageVisibility('synthetic-admin-token',issued.certId,visible));}catch{setMessage('Synthetic publication failed.');}finally{setBusy(false);}}
  return <OperationsFrame kind="admin">
    <p className="operations-kicker" role="note">Synthetic layout fixture — no authentication or live writes</p>
    {stage==='dashboard'?<CertificateWorkspace busy={busy} message={message} certs={[record,second]} recordsReady count={2} name={name} course={course} issued={issued} certQr={issued?qr:''} image={image} driveClientId={screen==='export'?testClientId:''} driveFile={driveFile} archiveEnabled={screen==='export'} archivePath={archivePath} onSaveArchive={archive} publicImageEnabled={screen==='export'} imageVisibility={imageVisibility} onSetImageVisibility={visibility} onNameChange={setName} onCourseChange={setCourse} onIssue={e=>{e.preventDefault();clear();setIssued({certId:record.certId,name,course,issuedDate:record.issuedDate});setMessage('Synthetic export preview only.');}} onRefresh={()=>setMessage('Synthetic records refreshed.')} onLogout={logout} onTemplate={template} onSelectCertificate={id=>{clear();setIssued([record,second].find(r=>r.certId===id)??null);}} onDownloadPdf={pdf} onSaveDrive={drive}/>:<AdminAccess enabled stage={stage} busy={false} message={message} setupKey={showQr?'SYNTHETIC-TEST-ONLY':''} qr={showQr?qr:''} otp={otp} onLogin={()=>setStage('enrollment')} onSetup={()=>setShowQr(true)} onOtpChange={setOtp} onVerify={e=>{e.preventDefault();setStage('dashboard');setOtp('');setShowQr(false);}} onLogout={logout}/>}
  </OperationsFrame>;
}
