import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, BadgeCheck, ShieldCheck } from 'lucide-react';
import { Brand } from '@/components/layout/brand';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { site } from '@/content/site';

export function OperationsFrame({ kind, children }: Readonly<{ kind: 'admin' | 'verify'; children: ReactNode }>) {
  return <div className="operations-page">
    <header className="operations-topbar">
      <a className="skip-link" href="#operations-content">Skip to content</a>
      <div className="shell operations-topbar-inner">
        <div className="operations-brand"><Brand/><span className="operations-brand-label">/ {kind === 'admin' ? 'Secure operations' : 'Credentials'}</span></div>
        <nav aria-label="Operations navigation" className="operations-nav">
          <ThemeToggle/>
          <Link className="button button-outline" href="/#home"><ArrowLeft size={16} aria-hidden="true"/> Back to website</Link>
        </nav>
      </div>
    </header>
    <main id="operations-content" className="shell operations" tabIndex={-1}>{children}</main>
    <footer className="operations-footer">
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}.</span>
        <nav aria-label="Operations footer" className="operations-footer-links">
          {kind === 'admin' && <Link href="/verify">Verify a certificate <ArrowUpRight size={14} aria-hidden="true"/></Link>}
          <Link href="/legal/privacy">Data-use notice</Link><Link href="/#contact">Contact us</Link>
        </nav>
      </div>
    </footer>
  </div>;
}

export function OperationsIntro({ kind, children }: Readonly<{ kind: 'admin' | 'verify'; children?: ReactNode }>) {
  const admin = kind === 'admin';
  const Icon = admin ? ShieldCheck : BadgeCheck;
  return <div className="operations-intro">
    <p className="eyebrow"><span className="small-line"/> DIL / {admin ? 'Secure operations' : 'Credentials'}</p>
    <h1>{admin ? <>Certificate <span className="accent-text">administration</span></> : <>Certificate <span className="accent-text">verification</span></>}</h1>
    <p className="operations-lead">{admin ? 'Manage and issue Dev Innovations Labs credentials in one restricted workspace.' : 'Check the authenticity of a Dev Innovations Labs certificate using its unique ID or verification link.'}</p>
    <div className="operations-illustration" aria-hidden="true">
      <div className="operations-illustration-core"/>
      <div className="operations-illustration-icon"><Icon size={42} strokeWidth={1.4}/></div>
      <span className="operations-illustration-label">{admin ? 'IDENTITY / ACCESS' : 'CREDENTIAL / VERIFY'}</span>
    </div>
    {children}
  </div>;
}
