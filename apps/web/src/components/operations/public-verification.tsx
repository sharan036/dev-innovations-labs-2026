'use client';
import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
type Result={valid:boolean;certId?:string;course?:string;issuedDate?:string};
export function PublicVerification({initialCode=''}:Readonly<{initialCode?:string}>) {
  const [code,setCode]=useState(initialCode),[result,setResult]=useState<Result|null>(null),[loading,setLoading]=useState(!!initialCode),[error,setError]=useState('');
  useEffect(()=>{
    if(!initialCode)return;
    const ctrl=new AbortController();
    async function check(){try{const r=await fetch('/api/operations?op=verify&code='+encodeURIComponent(initialCode),{signal:ctrl.signal,cache:'no-store'});if(!r.ok)throw Error();setResult(await r.json());}catch{if(!ctrl.signal.aborted)setError('Verification is currently unavailable. Please try again later.');}finally{if(!ctrl.signal.aborted)setLoading(false);}}
    void check();return()=>ctrl.abort();
  },[initialCode]);
  function submit(e:FormEvent){e.preventDefault();if(/^[a-zA-Z0-9_-]{1,80}$/.test(code.trim()))window.location.assign('/verify/'+encodeURIComponent(code.trim()));}
  return <main className="operations shell"><header className="operations-header"><div><p className="eyebrow">DIL / Credentials</p><h1>Certificate verification</h1></div><Link className="button button-outline" href="/">Back to website</Link></header><form onSubmit={submit} className="operations-panel"><label htmlFor="certificate-code">Certificate ID</label><input id="certificate-code" required maxLength={80} value={code} onChange={e=>setCode(e.target.value)} placeholder="DIL-…"/><button className="button button-cyan" type="submit">Verify certificate</button></form>{loading&&<p role="status">Checking certificate…</p>}{error&&<p role="status" className="operations-panel">{error}</p>}{result&&<section className="operations-panel" role="status"><h2>{result.valid?'Valid certificate':'Certificate not found'}</h2>{result.valid&&<><p>ID: {result.certId}</p><p>Course: {result.course}</p><p>Issued: {result.issuedDate}</p><p>Recipient details are private.</p></>}</section>}</main>;
}
