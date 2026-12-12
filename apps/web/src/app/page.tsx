import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
import { Hero, Services, Work, Products, Process, About, Contact, Footer } from '@/components/sections/landing';
import { Hiring } from '@/components/sections/hiring';
import { EditorialMotion } from '@/components/sections/editorial-motion';
import { EditorialCursor } from '@/components/sections/editorial-cursor';
import './editorial-motion.css';
import { site, contact, websiteStructuredData } from '@/content/site';

export const metadata: Metadata = {
  other: { 'google-adsense-account': 'ca-pub-5438517061877572' },
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  logo: new URL('/brand/logo.webp', site.url).href,
  description: site.description,
  sameAs: [contact.linkedin, contact.github, contact.instagram],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData).replace(/</g, '\\u003c') }} />
      <Header />
      <main id="main-content" className="dil-editorial" tabIndex={-1}><Hero/><Services/><Work/><Products/><Process/><About/><Hiring/><Contact/></main>
      <Footer/>
      <EditorialMotion/>
      <EditorialCursor/>
    </>
  );
}
