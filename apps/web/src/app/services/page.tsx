import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Boxes } from 'lucide-react';
import { services, serviceHref } from '@/content/site';
import { ServiceGlyph } from '@/components/services/service-icon';
import { ServiceBreadcrumb, ServiceDelivery } from '@/components/services/service-page-parts';
import { Contact } from '@/components/sections/contact';
import { marketingMetadata } from '@/lib/marketing-metadata';

export const metadata = marketingMetadata(
  'Services — Digital product engineering',
  'Explore six Dev Innovations Labs capabilities: websites, mobile apps, AI automation, product engineering and UI/UX, cloud and DevOps, and Web3.',
  '/services',
);

function CapabilityDiagram() {
  return (
    <div className="capability-diagram" aria-hidden="true">
      <div className="diagram-label"><span>CAPABILITY MAP</span><span>01 — 06</span></div>
      <div className="diagram-network">
        <svg viewBox="0 0 480 240" preserveAspectRatio="none" className="diagram-lines">
          <g fill="none" stroke="currentColor" strokeWidth="1"><path d="M68 38H156L240 120 324 38H412M68 120H412M68 202H156L240 120 324 202H412"/><circle cx="240" cy="120" r="83" strokeDasharray="3 5"/><circle cx="240" cy="120" r="61"/></g>
        </svg>
        <div className="diagram-core"><Boxes size={32} strokeWidth={1.35}/><span>PRODUCT<br/>ENGINEERING</span></div>
        {services.map((item, index) => <div className={`diagram-node diagram-node--${index + 1}`} key={item.slug}><ServiceGlyph icon={item.icon} size={26}/></div>)}
      </div>
      <div className="diagram-label diagram-bottom"><span>CONNECTED BY DESIGN</span><span className="diagram-signal"><i/> DIL</span></div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <main id="main-content" className="service-page">
      <section id="home" className="capability-hero" aria-labelledby="capability-heading">
        <div className="shell">
          <ServiceBreadcrumb/>
          <div className="capability-hero-grid">
            <div className="capability-hero-copy">
              <p className="eyebrow"><span className="small-line"/> OUR CAPABILITIES</p>
              <h1 id="capability-heading">Technology built around <span>your next idea.</span></h1>
              <p>From the first conversation to the systems behind a product, we bring design and engineering together to solve the problems that matter.</p>
              <div className="hero-actions"><a className="button button-cyan" href="#capabilities">Explore capabilities <ArrowDown size={18} aria-hidden="true"/></a><a className="button button-outline" href="#contact">Start a project</a></div>
            </div>
            <CapabilityDiagram/>
          </div>
          <div className="capability-strip"><span>06 / CAPABILITIES</span><span>01 / SHARED APPROACH</span><span>DISCOVER · DESIGN · DELIVER</span></div>
        </div>
      </section>

      <section id="capabilities" className="section capabilities-section" aria-labelledby="capabilities-heading">
        <div className="shell">
          <div className="section-intro"><div><p className="eyebrow"><span className="small-line"/> WHAT WE CAN BUILD</p><h2 id="capabilities-heading">Find your <span className="accent-text">starting point.</span></h2></div><p className="section-description">Explore the scope, use cases and delivery approach behind each of our core services.</p></div>
          <div className="capability-grid">
            {services.map((item, index) => (
              <article className="capability-card" key={item.slug}>
                <div className="capability-card-top"><div className="capability-icon"><ServiceGlyph icon={item.icon} size={30}/></div><span className="capability-number">0{index + 1} / 06</span></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <Link href={serviceHref(item.slug)} className="capability-card-link" aria-label={`Explore ${item.title}`} prefetch={false}>Explore capability <ArrowUpRight size={18} aria-hidden="true"/></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ServiceDelivery/>
      <Contact/>
    </main>
  );
}
