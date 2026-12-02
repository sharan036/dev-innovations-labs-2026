'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowRight, BadgeCheck, CircleAlert, FileSearch, Info, LoaderCircle, LockKeyhole, Search } from 'lucide-react';
import { OperationsFrame, OperationsIntro } from './operations-frame';
type Result={valid:boolean;certId?:string;course?:string;issuedDate?:string;imagePreviewEnabled?:boolean};
function CertificateImagePreview({certId}:Readonly<{certId:string}>) {
  const [image,setImage]=useState(''),[status,setStatus]=useState<'loading'|'ready'|'missing'|'error'>('loading');
  useEffect(()=>{
    const ctrl=new AbortController();
    let objectUrl='';
    async function load(){
      try{
        const response=await fetch('/api/operations?op=image&code='+encodeURIComponent(certId),{signal:ctrl.signal,cache:'no-store',redirect:'error'});
        if(ctrl.signal.aborted)return;
        if(response.status===404){setStatus('missing');return;}
        if(!response.ok||response.headers.get('Content-Type')!=='image/png')throw Error('Image unavailable');
        const blob=await response.blob();
        if(ctrl.signal.aborted)return;
        if(blob.size===0||blob.size>8*1024*1024)throw Error('Invalid image');
        objectUrl=URL.createObjectURL(blob);setImage(objectUrl);setStatus('ready');
      }catch{if(!ctrl.signal.aborted)setStatus('error');}
    }
    void load();return()=>{ctrl.abort();if(objectUrl)URL.revokeObjectURL(objectUrl);};
  },[certId]);
  return <section className="operations-panel operations-public-image" aria-label="Certificate image">
    <div><p className="operations-kicker">DIL / CERTIFICATE ARTWORK</p><h2>Certificate image</h2></div>
    {status==='loading'?<p role="status" className="operations-help">Loading certificate image…</p>:status==='missing'?<p className="operations-help">No certificate image has been published for this ID.</p>:status==='error'?<p className="operations-help">Certificate image unavailable right now. The verification result above is still valid.</p>:<>
      <Image unoptimized src={image} alt={'Published certificate artwork for '+certId} width={1600} height={1100} className="operations-artwork-image" onError={()=>setStatus('error')}/>
      <p className="operations-help">Official certificate artwork published for this verification link.</p>
    </>}
  </section>;
}
export function PublicVerification({initialCode=''}:Readonly<{initialCode?:string}>) {
  const router=useRouter();
  const [attempt,setAttempt]=useState(0);
  const [code,setCode]=useState(initialCode),[result,setResult]=useState<Result|null>(null),[loading,setLoading]=useState(!!initialCode),[error,setError]=useState(''),[inputError,setInputError]=useState('');
  useEffect(()=>{
    if(!initialCode)return;
    const ctrl=new AbortController();
    async function check() {
      try {
        const r=await fetch('/api/operations?op=verify&code='+encodeURIComponent(initialCode),{signal:ctrl.signal,cache:'no-store'});
        if(!r.ok)throw Error();
        const data=await r.json();
        if(typeof data.valid!=='boolean')throw Error();
        setResult(data);
      } catch { if(!ctrl.signal.aborted)setError('Verification is currently unavailable. Please try again later.'); }
      finally { if(!ctrl.signal.aborted)setLoading(false); }
    }
    void check();return()=>ctrl.abort();
  },[initialCode,attempt]);
  function submit(e:FormEvent) {
    e.preventDefault();
    const id=code.trim();
    if(!/^[a-zA-Z0-9_-]{1,80}$/.test(id)) {
      setInputError('Enter a certificate ID using letters, numbers, hyphens or underscores.');
      return;
    }
    if(id === initialCode) { setLoading(true);setResult(null);setError('');setAttempt(value=>value+1); }
    else router.push('/verify/'+encodeURIComponent(id));
  }
  return <OperationsFrame kind="verify">
    <div className="operations-access-grid">
      <OperationsIntro kind="verify"><p className="operations-note"><LockKeyhole size={18} aria-hidden="true"/> Verify the public status, course, ID and issue date, with the certificate artwork when it has been authorized for publication.</p></OperationsIntro>
      <div className="operations-access-card">
        <div className="operations-card-top"><span className="operations-pill"><BadgeCheck size={15} aria-hidden="true"/> Public verification</span><span className="operations-kicker">DIL / VERIFY</span></div>
        <section className="operations-panel operations-auth-panel">
          <div className="operations-icon"><Search size={26} aria-hidden="true"/></div>
          <h2>Check a certificate</h2><p>Enter the unique certificate ID printed on the document.</p>
          <form className="operations-form" onSubmit={submit}>
            <label htmlFor="certificate-code">Certificate ID</label>
            <input id="certificate-code" required maxLength={80} value={code} onChange={e=>{setCode(e.target.value);setInputError('');}} placeholder="DIL-…" aria-invalid={!!inputError} aria-describedby={inputError?'certificate-error':'certificate-help'} autoComplete="off"/>
            {inputError ? <p id="certificate-error" className="operations-input-error" role="alert">{inputError}</p> : <p id="certificate-help" className="operations-help">You can also scan the QR code on your certificate.</p>}
            <button className="button button-cyan operations-wide-button" type="submit">Verify certificate<ArrowRight size={18} aria-hidden="true"/></button>
          </form>
        </section>
        <div className="operations-verification-result" aria-live="polite" aria-atomic="true">
          {loading ? <div className="operations-result"><LoaderCircle size={24} className="operations-spinner" aria-hidden="true"/><p role="status">Checking certificate…</p></div> : error ? <div className="operations-result" data-result="unavailable"><CircleAlert size={24} aria-hidden="true"/><p>{error}</p></div> : result ? <section className="operations-result operations-result-detail" data-result={result.valid?'valid':'unknown'}><div className="operations-result-heading">{result.valid?<BadgeCheck size={29} aria-hidden="true"/>:<CircleAlert size={27} aria-hidden="true"/>}<h2>{result.valid?'Valid certificate':'Certificate not found'}</h2></div>
            {result.valid ? <><dl className="operations-result-fields"><div><dt>Certificate ID</dt><dd>{result.certId}</dd></div><div><dt>Course</dt><dd>{result.course}</dd></div><div><dt>Issued</dt><dd>{result.issuedDate}</dd></div></dl><p className="operations-note"><LockKeyhole size={16} aria-hidden="true"/> {result.imagePreviewEnabled?'Private registry fields are not displayed; published artwork may include recipient details.':'Recipient details are private.'}</p></> : <p>Check the ID on your document and try again. No matching certificate was returned.</p>}
          </section> : <div className="operations-result"><FileSearch size={24} aria-hidden="true"/><p>Certificate status will appear here after verification.</p></div>}
        </div>
        <p className="operations-note"><Info size={18} aria-hidden="true"/> Need help? Contact Dev Innovations Labs through the website.</p>
      </div>
      {result?.valid&&result.imagePreviewEnabled===true&&result.certId===initialCode&&<CertificateImagePreview key={initialCode+':'+attempt} certId={initialCode}/>}
    </div>
  </OperationsFrame>;
}
