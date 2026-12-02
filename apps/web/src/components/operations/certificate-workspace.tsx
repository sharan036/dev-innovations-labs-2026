'use client';
import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BadgeCheck, FileBadge, Download, Info, LockKeyhole, LogOut, Plus, QrCode, RefreshCw, Search, ShieldCheck } from 'lucide-react';

export type Certificate = Readonly<{certId:string;name:string;course:string;issuedDate:string}>;
type WorkspaceProps = Readonly<{
  busy: boolean; message: string; certs: readonly Certificate[]; recordsReady: boolean; count: number | null;
  name: string; course: string; issued: Certificate | null; certQr: string; image: string;
  onNameChange: (value: string) => void; onCourseChange: (value: string) => void;
  onIssue: (event: FormEvent) => void; onRefresh: () => void; onLogout: () => void; onTemplate: (file: File) => void;
}>;

export function CertificateWorkspace({busy,message,certs,recordsReady,count,name,course,issued,certQr,image,onNameChange,onCourseChange,onIssue,onRefresh,onLogout,onTemplate}: WorkspaceProps) {
  const [search,setSearch]=useState('');
  const query=search.trim().toLowerCase();
  const filtered=certs.filter(cert=>[cert.certId, cert.name, cert.course, cert.issuedDate].some(value=>String(value).toLowerCase().includes(query)));
  return <div className="operations-workspace">
    <header className="operations-workspace-heading">
      <div><p className="eyebrow"><span className="small-line"/> DIL / Private workspace</p><h1>Certificate <span className="accent-text">administration</span></h1><p className="operations-lead">Issue credentials, generate verification QR codes and manage existing records.</p></div>
      <div className="operations-workspace-actions"><span className="operations-pill"><ShieldCheck size={16} aria-hidden="true"/> Authenticator verified</span><button className="button button-outline" type="button" disabled={busy} onClick={onLogout}><LogOut size={17} aria-hidden="true"/> Sign out</button></div>
    </header>
    {message && <p className="operations-status" role="status"><Info size={18} aria-hidden="true"/>{message}</p>}
    <section className="operations-stats" aria-label="Certificate overview">
      <article className="operations-panel operations-stat"><div className="operations-icon"><FileBadge size={25} aria-hidden="true"/></div><div><p>Certificates</p><h2>{recordsReady ? certs.length : '—'}</h2><span className="operations-help">{recordsReady ? 'Registered records' : 'Awaiting records'}</span></div></article>
      <article className="operations-panel operations-stat"><div className="operations-icon"><BadgeCheck size={25} aria-hidden="true"/></div><div><p>Verification records</p><h2>{count ?? '—'}</h2><span className="operations-help">{count===null ? 'Count unavailable' : 'Recorded verifications'}</span></div></article>
      <article className="operations-panel operations-stat operations-stat-session"><div className="operations-icon"><LockKeyhole size={24} aria-hidden="true"/></div><div><p>Access</p><h2>Restricted</h2><span className="operations-help">Approved administrator</span></div></article>
    </section>
    <div className="operations-workspace-grid">
      <section className="operations-panel operations-issue">
        <div className="operations-panel-heading"><span className="operations-kicker">01 / ISSUE</span><FileBadge size={22} aria-hidden="true"/></div>
        <h2>Issue certificate</h2><p>Register a new certificate before generating its public verification QR.</p>
        <form className="operations-form" onSubmit={onIssue}>
          <label htmlFor="recipient">Recipient</label><input id="recipient" required maxLength={160} value={name} onChange={e=>onNameChange(e.target.value)} placeholder="Full recipient name" disabled={busy}/>
          <label htmlFor="course">Course</label><input id="course" required maxLength={160} value={course} onChange={e=>onCourseChange(e.target.value)} placeholder="Course or programme name" disabled={busy}/>
          <button type="submit" disabled={busy} className="button button-cyan operations-wide-button"><Plus size={19} aria-hidden="true"/>{busy ? 'Please wait…' : 'Issue certificate & generate QR'}</button>
        </form>
        <p className="operations-note"><Info size={18} aria-hidden="true"/> Check the recipient and course before issuing. If a write is uncertain, refresh records before retrying.</p>
      </section>
      <section className="operations-panel operations-qr-panel">
        <div className="operations-panel-heading"><span className="operations-kicker">02 / EXPORT</span><QrCode size={22} aria-hidden="true"/></div>
        {issued ? <>
          <h2>Certificate recorded</h2>
          <p className="operations-key">{issued.certId}</p>
          {certQr && <><div className="operations-qr-result"><Image src={certQr} alt="Certificate verification QR" width={176} height={176} unoptimized/><div><p>Ready to verify</p><Link className="operations-text-link" href={'/verify/'+encodeURIComponent(issued.certId)}>Open public verification <ArrowUpRight size={14} aria-hidden="true"/></Link><a href={certQr} download={issued.certId+'-qr.png'} className="button button-outline"><Download size={17} aria-hidden="true"/> Download QR</a></div></div>
            <label htmlFor="template">Optional certificate template (PNG or JPEG)</label><input id="template" type="file" accept="image/png,image/jpeg" disabled={busy} onChange={e=>{const file=e.target.files?.[0];if(file)onTemplate(file);}}/>
            <p className="operations-help">Your template is processed locally, not uploaded. Maximum 10 MB.</p>
            {image && <a href={image} download={issued.certId+'.png'} className="button button-cyan"><Download size={17} aria-hidden="true"/> Download certificate image</a>}
          </>}
        </> : <><h2>Certificate QR & export</h2><div className="operations-empty-art" aria-hidden="true"><QrCode size={52} strokeWidth={1.15}/></div><p className="operations-empty-copy">Issue a certificate to generate its unique QR code and download a certificate image using your own template.</p><p className="operations-note"><LockKeyhole size={18} aria-hidden="true"/> Recipient details stay private in public verification.</p></>}
      </section>
    </div>
    <section className="operations-panel operations-records" aria-busy={busy}>
      <div className="operations-records-heading"><div><p className="eyebrow"><span className="small-line"/> 03 / REGISTRY</p><h2>Existing certificates</h2><p>Search the loaded certificate records or refresh from the service.</p></div><button className="button button-outline" type="button" disabled={busy} onClick={onRefresh}><RefreshCw size={17} aria-hidden="true"/> Refresh records</button></div>
      <div className="operations-search"><Search size={18} aria-hidden="true"/><label className="sr-only" htmlFor="certificate-search">Search certificates</label><input id="certificate-search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by ID, recipient or course"/></div>
      <p className="operations-help" role="status">{recordsReady ? `${filtered.length} of ${certs.length} records` : 'Certificate records have not been loaded.'}</p>
      {filtered.length ? <div className="operations-table" role="region" aria-label="Certificate records" tabIndex={0}><table><caption className="sr-only">Existing certificates</caption><thead><tr><th scope="col">Certificate ID</th><th scope="col">Recipient</th><th scope="col">Course</th><th scope="col">Issued</th></tr></thead><tbody>{filtered.map(cert=><tr key={cert.certId}><td><Link href={'/verify/'+encodeURIComponent(cert.certId)}>{cert.certId} <ArrowUpRight size={13} aria-hidden="true"/></Link></td><td>{cert.name}</td><td>{cert.course}</td><td>{cert.issuedDate}</td></tr>)}</tbody></table></div> : <div className="operations-empty-records"><FileBadge size={26} aria-hidden="true"/><p>{!recordsReady ? 'Refresh to load records.' : query ? 'No records match your search.' : 'No certificates returned.'}</p></div>}
    </section>
  </div>;
}
