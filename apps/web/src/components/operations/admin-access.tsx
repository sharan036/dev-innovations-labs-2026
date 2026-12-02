import type { FormEvent } from 'react';
import Image from 'next/image';
import { ArrowRight, KeyRound, LockKeyhole, ScanLine, ShieldCheck, UserRound, LogOut, Info } from 'lucide-react';
import { OperationsIntro } from './operations-frame';

export type AccessStage = 'login' | 'enrollment' | 'challenge';
type AccessProps = Readonly<{
  enabled: boolean; stage: AccessStage; busy: boolean; message: string;
  setupKey: string; qr: string; otp: string;
  onLogin: () => void; onSetup: () => void; onOtpChange: (value: string) => void;
  onVerify: (event: FormEvent) => void; onLogout: () => void;
}>;

export function AdminAccess({enabled, stage, busy, message, setupKey, qr, otp, onLogin, onSetup, onOtpChange, onVerify, onLogout}: AccessProps) {
  const enrollment = stage === 'enrollment';
  const challenge = stage === 'challenge';
  const authenticator = enrollment || challenge;
  const step = authenticator ? 2 : 1;
  return <div className="operations-access-grid">
    <OperationsIntro kind="admin">
      <ol className="operations-steps" aria-label="Administrator access steps">
        {['Google account', 'Authenticator verification', 'Certificate workspace'].map((label, index) =>
          <li key={label} data-current={index + 1 === step} aria-current={index + 1 === step ? 'step' : undefined}>
            <span>{String(index + 1).padStart(2,'0')}</span>{label}
          </li>)}
      </ol>
    </OperationsIntro>
    <div className="operations-access-card">
      <div className="operations-card-top"><span className="operations-pill"><LockKeyhole size={14} aria-hidden="true"/> Restricted access</span><span className="operations-kicker">STEP 0{step} / 03</span></div>
      {!enabled ? <section className="operations-panel operations-auth-panel">
        <div className="operations-icon"><LockKeyhole size={26} aria-hidden="true"/></div>
        <h2>Secure administration is not enabled</h2>
        <p>The administrator portal is awaiting its approved Firebase authentication configuration. Private certificate operations are unavailable.</p>
        <p className="operations-note"><Info size={18} aria-hidden="true"/> Access stays disabled until the secure service is configured.</p>
      </section> : <section className="operations-panel operations-auth-panel" aria-busy={busy}>
        <div className="operations-icon">{authenticator ? <KeyRound size={26} aria-hidden="true"/> : <UserRound size={26} aria-hidden="true"/>}</div>
        {stage === 'login' && <>
          <h2>Administrator sign-in</h2>
          <p>Use your approved Google account. Authenticator verification is required before private certificate records can be accessed.</p>
          <button className="button button-cyan operations-wide-button" type="button" disabled={busy} onClick={onLogin}><span className="operations-google-mark" aria-hidden="true">G</span>{busy ? 'Signing in…' : 'Sign in with Google'}<ArrowRight size={18} aria-hidden="true"/></button>
          <p className="operations-note"><ShieldCheck size={18} aria-hidden="true"/> For authorized Dev Innovations Labs administrators only.</p>
        </>}
        {enrollment && <>
          <h2>Set up your authenticator</h2>
          <p>Add a time-based code in your authenticator app to protect this account.</p>
          {!setupKey ? <button className="button button-cyan operations-wide-button" type="button" disabled={busy} onClick={onSetup}><ScanLine size={20} aria-hidden="true"/>{busy ? 'Generating…' : 'Generate setup QR'}<ArrowRight size={18} aria-hidden="true"/></button> : <>
            <div className="operations-qr-setup">
              {qr && <Image src={qr} alt="Authenticator setup QR" width={200} height={200} unoptimized/>}
              <div><p className="operations-kicker">01 / SCAN</p><p>Open your authenticator app and scan this QR code. Keep it private.</p></div>
            </div>
            <details className="operations-disclosure"><summary>Enter setup key manually</summary><p className="operations-key">{setupKey}</p></details>
          </>}
        </>}
        {challenge && <><h2>Verify authenticator code</h2><p>Open your authenticator app and enter the current six-digit code for Dev Innovations Labs.</p></>}
        {(challenge || (enrollment && setupKey)) && <form className="operations-form" onSubmit={onVerify}>
          <label htmlFor="otp">{enrollment ? '02 / Six-digit code' : 'Six-digit code'}</label>
          <input id="otp" className="operations-otp" aria-describedby="otp-help" value={otp} onChange={e=>onOtpChange(e.target.value.replace(/\D/g,'').slice(0,6))} inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{6}" maxLength={6} placeholder="000000" disabled={busy}/>
          <p className="operations-help" id="otp-help">Use the current code from your authenticator app.</p>
          <button className="button button-cyan operations-wide-button" type="submit" disabled={busy || !/^\d{6}$/.test(otp)}>{busy ? 'Verifying…' : enrollment ? 'Verify & enroll' : 'Verify'}<ArrowRight size={18} aria-hidden="true"/></button>
        </form>}
        {authenticator && <button className="button button-outline operations-wide-button" type="button" disabled={busy} onClick={onLogout}><LogOut size={17} aria-hidden="true"/> Sign out</button>}
      </section>}
      {message && <p className="operations-status" role="status"><Info size={18} aria-hidden="true"/>{message}</p>}
    </div>
  </div>;
}
