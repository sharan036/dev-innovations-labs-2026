import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Brand } from '@/components/layout/brand';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { site } from '@/content/site';

export function legalMetadata(title: string, description: string, path: string, draft = false): Metadata {
  const fullTitle = title + ' | ' + site.name;
  return {
    title: fullTitle, description, alternates: { canonical: path },
    openGraph: { title: fullTitle, description, siteName: site.name, url: new URL(path, site.url).href, type: 'website', images: [{ url: '/brand/logo.webp', alt: site.name + ' logo' }] },
    twitter: { card: 'summary', title: fullTitle, description, images: ['/brand/logo.webp'] },
    ...(draft ? { robots: { index: false, follow: false } } : {}),
  };
}

export function LegalDocument({ title, eyebrow, scope, children }: Readonly<{ title: string; eyebrow: string; scope: ReactNode; children: ReactNode }>) {
  return <>
    <header className="legal-topbar">
      <a className="skip-link" href="#legal-content">Skip to content</a>
      <div className="shell legal-topbar-inner">
        <Brand/>
        <div className="legal-actions"><ThemeToggle/><Link className="button button-dark" href="/#home"><ArrowLeft size={16} aria-hidden="true"/> Return home</Link></div>
      </div>
    </header>
    <main id="legal-content" className="shell legal-shell" tabIndex={-1}>
      <div className="legal-intro">
        <p className="eyebrow"><span className="small-line"/>{eyebrow}</p>
        <h1>{title}</h1>
        <div className="legal-scope">{scope}</div>
      </div>
      <article className="legal-prose">{children}</article>
      <nav className="legal-related" aria-label="Related documents">
        <Link href="/legal/privacy">Website data-use notice</Link>
        <Link href="/privacy-policy">BeerMug Filling privacy policy</Link>
        <Link href="/terms">BeerMug Filling terms</Link>
        <Link href="/#contact">Contact us</Link>
      </nav>
    </main>
    <footer className="site-footer legal-footer"><div className="shell footer-bottom"><span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span></div></footer>
  </>;
}
