'use client';
import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { ArrowUpRight, BadgeCheck, CloudUpload, FileBadge, Download, Info, LockKeyhole, LogOut, Plus, QrCode, RefreshCw, Search, ShieldCheck } from 'lucide-react';
import type { CertificateArtwork } from '@/lib/certificate-artwork';
import type { DriveFile } from '@/lib/certificate-drive';
import { MAX_CERTIFICATE_ARCHIVE_BYTES } from '@/lib/certificate-storage';

export type Certificate = Readonly<{certId:string;name:string;course:string;issuedDate:string}>;
type WorkspaceProps = Readonly<{
  busy: boolean; message: string; certs: readonly Certificate[]; recordsReady: boolean; count: number | null;
  name: string; course: string; issued: Certificate | null; certQr: string; image: CertificateArtwork | null;
  driveClientId:string; driveFile:DriveFile|null;
  archiveEnabled:boolean;archivePath:string;onSaveArchive:()=>void;
  publicImageEnabled:boolean;imageVisibility:boolean|null;onSetImageVisibility:(visible:boolean)=>void;
  onNameChange: (value: string) => void; onCourseChange: (value: string) => void;
  onIssue: (event: FormEvent) => void; onRefresh: () => void; onLogout: () => void; onTemplate: (file: File) => void;
  onSelectCertificate: (id:string) => void; onDownloadPdf: () => void; onSaveDrive: () => void;
}>;

function PublicationControl({busy,visible,enabled,onChange}:Readonly<{busy:boolean;visible:boolean|null;enabled:boolean;onChange:(visible:boolean)=>void}>) {
  const [approved,setApproved]=useState(false);
  return <div className="operations-drive-panel operations-publication">
    <div><h3>Show on verification page</h3><p className="operations-help">Publish an archived PNG so anyone with the certificate link or ID can view and copy the artwork. The storage bucket stays private. Obtain the recipient&apos;s permission before publishing.</p></div>
    {visible!==null&&<p role="status" className="operations-help">{visible?'Published on the public verification page.':'Hidden from public verification.'}</p>}
    {enabled&&<label className="operations-publish-consent"><input type="checkbox" checked={approved} disabled={busy} onChange={e=>setApproved(e.target.checked)}/> I have permission to make this certificate image public.</label>}
    <div className="operations-export-actions">
      <button type="button" className="button button-cyan" disabled={busy||!enabled||!approved||visible===true} onClick={()=>{setApproved(false);onChange(true);}}>Publish image</button>
      <button type="button" className="button button-outline" disabled={busy||visible===false} onClick={()=>onChange(false)}>Hide image</button>
    </div>
    {!enabled&&<p className="operations-help">Public image publication is not enabled. Previously published images can still be hidden.</p>}
  </div>;
}

export function CertificateWorkspace({busy,message,certs,recordsReady,count,name,course,issued,certQr,image,driveClientId,driveFile,archiveEnabled,archivePath,onSaveArchive,publicImageEnabled,imageVisibility,onSetImageVisibility,onNameChange,onCourseChange,onIssue,onRefresh,onLogout,onTemplate,onSelectCertificate,onDownloadPdf,onSaveDrive}: WorkspaceProps) {
  const [search,setSearch]=useState('');
  const [driveReady,setDriveReady]=useState(false),[driveFailed,setDriveFailed]=useState(false);
  const query=search.trim().toLowerCase();
  const filtered=certs.filter(cert=>[cert.certId, cert.name, cert.course, cert.issuedDate].some(value=>String(value).toLowerCase().includes(query)));
  return <div className="operations-workspace">
    {driveClientId && <Script id="dil-drive-authorization" src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onReady={()=>{setDriveReady(true);setDriveFailed(false);}} onError={()=>setDriveFailed(true)}/>}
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
        <h2>Certificate QR & export</h2>
        <label htmlFor="export-record">Select an existing certificate</label>
        <select id="export-record" value={issued?.certId??''} disabled={busy||!certs.length} onChange={e=>onSelectCertificate(e.target.value)}>
          <option value="" disabled>Choose registered certificate</option>
          {issued&&!certs.some(cert=>cert.certId===issued.certId)&&<option value={issued.certId}>{issued.certId}</option>}
          {certs.map(cert=><option key={cert.certId} value={cert.certId}>{cert.name} · {cert.certId}</option>)}
        </select>
        {issued && certQr ? <>
          <p className="operations-key">{issued.certId}</p>
          <div className="operations-qr-result"><Image src={certQr} alt="Certificate verification QR" width={176} height={176} unoptimized/><div><p>Registered credential</p><Link className="operations-text-link" href={'/verify/'+encodeURIComponent(issued.certId)}>Open public verification <ArrowUpRight size={14} aria-hidden="true"/></Link><a href={certQr} download={issued.certId+'-qr.png'} className="button button-outline"><Download size={17} aria-hidden="true"/> Download QR</a></div></div>
          <label htmlFor="template">Upload certificate template (PNG or JPEG)</label><input key={issued.certId} id="template" type="file" accept="image/png,image/jpeg" disabled={busy} onChange={e=>{const file=e.target.files?.[0];if(file)onTemplate(file);}}/>
          <p className="operations-help">Up to 10 MB and 16 megapixels. The verification QR is placed bottom-right; the template stays in your browser.</p>
          {image && <div className="operations-artwork">
            <div className="operations-artwork-caption"><span>COMPOSED CERTIFICATE</span><span>{image.width} × {image.height} px</span></div>
            <Image className="operations-artwork-image" src={image.url} alt="Certificate preview with verification QR" width={image.width} height={image.height} unoptimized/>
            <div className="operations-export-actions">
              <a href={image.url} download={issued.certId+'.png'} className="button button-cyan"><Download size={17} aria-hidden="true"/> Download PNG</a>
              <button type="button" className="button button-outline" disabled={busy} onClick={onDownloadPdf}><Download size={17} aria-hidden="true"/> Download PDF</button>
            </div>
            <div className="operations-drive-panel">
              <div><h3>Archive to certificate storage</h3><p className="operations-help">Save the composed PNG in the approved private Firebase Storage bucket. Existing files are never replaced.</p></div>
              {archivePath?<><span className="operations-pill"><BadgeCheck size={17} aria-hidden="true"/> Archived</span><p className="operations-help operations-archive-path">{archivePath}</p></>:<button type="button" className="button button-outline" disabled={busy||!archiveEnabled||image.blob.size>MAX_CERTIFICATE_ARCHIVE_BYTES} onClick={onSaveArchive}><CloudUpload size={17} aria-hidden="true"/> Save PNG to certificate storage</button>}
              {!archiveEnabled?<p className="operations-help">Certificate storage is not configured. Local downloads remain available.</p>:image.blob.size>MAX_CERTIFICATE_ARCHIVE_BYTES?<p className="operations-help">The composed image exceeds the 8 MiB archive limit. Download it locally or use a smaller template.</p>:null}
            </div>
            {driveClientId && <div className="operations-drive-panel">
              <div><h3>Save to Google Drive</h3><p className="operations-help">Only the composed PNG is sent to the Google account you approve. No public sharing is enabled.</p></div>
              {driveFile?<a className="button button-outline" href={driveFile.url} target="_blank" rel="noopener noreferrer">Open saved PNG in Drive <ArrowUpRight size={15} aria-hidden="true"/></a>:<button type="button" className="button button-outline" disabled={busy||!driveClientId||!driveReady||driveFailed} onClick={onSaveDrive}><CloudUpload size={17} aria-hidden="true"/> Save PNG to Drive</button>}
              {driveFailed?<p className="operations-help">Google Drive could not load. Refresh or download locally.</p>:!driveReady?<p className="operations-help">Preparing Google consent…</p>:null}
            </div>}
          </div>}
          {archiveEnabled&&<PublicationControl key={'publication-'+issued.certId} busy={busy} visible={imageVisibility} enabled={publicImageEnabled} onChange={onSetImageVisibility}/>}
        </> : <><div className="operations-empty-art" aria-hidden="true"><QrCode size={52} strokeWidth={1.15}/></div><p className="operations-empty-copy">Select an existing certificate or issue a new one, then upload your template to add its QR, preview, download or archive the final PNG.</p><p className="operations-note"><LockKeyhole size={18} aria-hidden="true"/> Certificate records stay private unless artwork is explicitly published.</p></>}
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
