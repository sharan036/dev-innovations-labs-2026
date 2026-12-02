import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, ArrowLeft, Plus } from 'lucide-react';
import { services, serviceHref } from '@/content/site';
import { serviceDetails } from '@/content/service-details';
import { ServiceGlyph } from '@/components/services/service-icon';
import { ServiceBreadcrumb, ServiceDelivery, ServiceRelated } from '@/components/services/service-page-parts';
import { Contact } from '@/components/sections/contact';
import { marketingMetadata } from '@/lib/marketing-metadata';

type PageProps = Readonly<{ params: Promise<{ slug: string }> }>;
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function resolveService(params: PageProps['params']) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: PageProps) {
  const service = await resolveService(params);
  return marketingMetadata(service.title, service.description, serviceHref(service.slug));
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const service = await resolveService(params);
  const detail = serviceDetails[service.slug];
  const number = String(services.indexOf(service) + 1).padStart(2, '0');
  return (
    <main id="main-content" className="service-page">
      <section id="home" className="capability-hero detail-hero" aria-labelledby="service-heading">
        <div className="shell">
          <ServiceBreadcrumb title={service.title}/>
          <div className="capability-hero-grid">
            <div className="capability-hero-copy">
              <p className="eyebrow"><span className="small-line"/> CAPABILITY / {number}</p>
              <h1 id="service-heading">{service.title}</h1>
              <p>{detail.intro}</p>
              <div className="hero-actions"><a className="button button-cyan" href="#contact">Discuss your project <ArrowUpRight size={18} aria-hidden="true"/></a><Link className="button button-outline" href="/services"><ArrowLeft size={17} aria-hidden="true"/> All services</Link></div>
            </div>
            <div className="detail-diagram">
              <div className="diagram-label"><span>SERVICE / {number}</span><span>DIL</span></div>
              <div className="detail-diagram-orbit" aria-hidden="true"><div className="orbit-ring orbit-ring--outer"/><div className="orbit-ring orbit-ring--inner"/><div className="detail-glyph"><ServiceGlyph icon={service.icon} size={66}/></div></div>
              <div className="detail-tags tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            </div>
          </div>
          <div className="capability-strip"><span>DISCOVERY FIRST</span><span>SCOPED DELIVERY</span><span>TEST · LEARN · IMPROVE</span></div>
        </div>
      </section>

      <section className="section service-scope" aria-labelledby="scope-heading">
        <div className="shell">
          <div className="section-intro"><div><p className="eyebrow"><span className="small-line"/> THE CHALLENGE</p><h2 id="scope-heading">What we help <span className="accent-text">you build.</span></h2></div><p className="section-description">{detail.challenge}</p></div>
          <div className="scope-grid">
            {detail.deliverables.map((item, index) => <article key={item.title} className="scope-card"><span className="scope-number">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}
          </div>
          <p className="scope-note">A typical starting scope, adapted to the needs of your project.</p>
        </div>
      </section>
      <section className="section service-use-cases" aria-labelledby="uses-heading">
        <div className="shell">
          <div className="section-intro"><div><p className="eyebrow"><span className="small-line"/> USE CASES</p><h2 id="uses-heading">Where it <span className="accent-text">helps.</span></h2></div><p className="section-description">Different starting points, one shared aim: build the right solution for the people using it.</p></div>
          <div className="use-case-grid">{detail.useCases.map((item, index) => <article key={item.title}><span> / 0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
        </div>
      </section>
      <ServiceDelivery/>
      <ServiceRelated related={detail.related} current={service.slug}/>
      <section className="section service-faq" aria-labelledby="faq-heading">
        <div className="shell service-faq-grid">
          <div><p className="eyebrow"><span className="small-line"/> GOOD TO KNOW</p><h2 id="faq-heading">Common <span className="accent-text">questions.</span></h2></div>
          <div>{detail.faq.map(item => <details key={item.question}><summary>{item.question}<Plus size={21} aria-hidden="true"/></summary><p>{item.answer}</p></details>)}</div>
        </div>
      </section>
      <Contact/>
    </main>
  );
}
