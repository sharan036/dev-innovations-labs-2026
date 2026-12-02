import { Header } from '@/components/layout/header';
import { Hero, Services, Work, Products, Process, About } from '@/components/sections/landing';
import { Footer } from '@/components/layout/footer';
import { Contact } from '@/components/sections/contact';
import { site, contact } from '@/content/site';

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
      <Header />
      <main id="main-content"><Hero/><Services/><Work/><Products/><Process/><About/><Contact/></main>
      <Footer/>
    </>
  );
}
