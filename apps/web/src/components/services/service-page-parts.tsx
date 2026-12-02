import Link from 'next/link';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { process, services, serviceHref, projects, products, type ServiceSlug } from '@/content/site';
import { ServiceGlyph } from './service-icon';

export function ServiceBreadcrumb({ title }: Readonly<{ title?: string }>) {
  return (
    <nav aria-label="Breadcrumb" className="service-breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        <li><ChevronRight size={15} aria-hidden="true"/>{title ? <Link href="/services">Services</Link> : <span aria-current="page">Services</span>}</li>
        {title && <li><ChevronRight size={15} aria-hidden="true"/><span aria-current="page">{title}</span></li>}
      </ol>
    </nav>
  );
}

export function ServiceDelivery() {
  return (
    <section className="section service-delivery" aria-labelledby="delivery-heading">
      <div className="shell">
        <div className="section-intro">
          <div><p className="eyebrow"><span className="small-line"/> HOW WE WORK</p><h2 id="delivery-heading">From idea to <span className="accent-text">implementation.</span></h2></div>
          <p className="section-description">A shared approach to defining the right outcome, testing important decisions and releasing thoughtfully.</p>
        </div>
        <ol className="delivery-steps">
          {process.map((step, index) => <li key={step.title}><span className="delivery-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

export function ServiceRelated({ related, current }: Readonly<{ related: readonly string[]; current: ServiceSlug }>) {
  const examples = [...projects, ...products].filter(item => related.includes(item.title));
  return (
    <section className="section service-related" aria-labelledby="related-heading">
      <div className="shell related-layout">
        <div>
          <p className="eyebrow"><span className="small-line"/> EXPLORE DIL</p>
          <h2 id="related-heading">{examples.length ? 'Explore related work.' : 'Explore what we build.'}</h2>
          <p className="related-intro">{examples.length ? 'Selected public examples from our portfolio and own products.' : 'See our portfolio and discuss how an infrastructure plan could support your product.'}</p>
          {examples.length ? <div className="related-examples">{examples.map(item => <a key={item.title} className="related-example" href={item.url}><div><span>{item.category}</span><h3>{item.title}</h3><p>{item.description}</p></div><ArrowUpRight size={21} aria-hidden="true"/></a>)}</div>
            : <Link className="button button-outline" href="/#work">Explore our work <ArrowUpRight size={16} aria-hidden="true"/></Link>}
        </div>
        <div className="other-capabilities">
          <h3>Other capabilities</h3>
          {services.filter(item => item.slug !== current).map(item => <Link key={item.slug} href={serviceHref(item.slug)} prefetch={false}><ServiceGlyph icon={item.icon} size={19}/><span>{item.title}</span><ArrowUpRight size={16} aria-hidden="true"/></Link>)}
          <Link className="all-capabilities" href="/services">View all services <ArrowUpRight size={16} aria-hidden="true"/></Link>
        </div>
      </div>
    </section>
  );
}
