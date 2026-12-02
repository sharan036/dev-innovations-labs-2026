'use client';

import { useState } from 'react';
import { AdminAccess, type AccessStage } from '@/components/operations/admin-access';
import { CertificateWorkspace, type Certificate } from '@/components/operations/certificate-workspace';
import { OperationsFrame } from '@/components/operations/operations-frame';

// Imported only into a temporary, local-only test app. This is presentation
// state, not Firebase authentication or a production session.
const record:Certificate={certId:'DIL-QA-FIXTURE',name:'Synthetic Recipient',course:'Synthetic Training',issuedDate:'2026-12-02'};

export function OperationsPreview({screen,qr}:Readonly<{screen:string;qr:string}>) {
  const [stage,setStage]=useState<AccessStage|'dashboard'>(screen==='dashboard'?'dashboard':screen==='challenge'?'challenge':screen==='enrollment'?'enrollment':'login');
  const [showQr,setShowQr]=useState(false),[otp,setOtp]=useState(''),[name,setName]=useState(''),[course,setCourse]=useState('');
  const [issued,setIssued]=useState<Certificate|null>(screen==='dashboard'?record:null);
  const [message,setMessage]=useState('');
  function logout(){setStage('login');setOtp('');setShowQr(false);setIssued(null);setName('');setCourse('');setMessage('');}
  return <OperationsFrame kind="admin">
    <p className="operations-kicker" role="note">Synthetic layout fixture — no authentication or live writes</p>
    {stage==='dashboard'?<CertificateWorkspace busy={false} message={message} certs={[record]} recordsReady count={2} name={name} course={course} issued={issued} certQr={issued?qr:''} image="" onNameChange={setName} onCourseChange={setCourse} onIssue={e=>{e.preventDefault();setIssued({certId:record.certId,name,course,issuedDate:record.issuedDate});setMessage('Synthetic export preview only.');}} onRefresh={()=>setMessage('Synthetic records refreshed.')} onLogout={logout} onTemplate={()=>setMessage('Synthetic template preview only.')}/>:<AdminAccess enabled stage={stage} busy={false} message={message} setupKey={showQr?'SYNTHETIC-TEST-ONLY':''} qr={showQr?qr:''} otp={otp} onLogin={()=>setStage('enrollment')} onSetup={()=>setShowQr(true)} onOtpChange={setOtp} onVerify={e=>{e.preventDefault();setStage('dashboard');setOtp('');setShowQr(false);}} onLogout={logout}/>}
  </OperationsFrame>;
}
