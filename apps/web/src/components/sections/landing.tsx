import Image from 'next/image';
import Link from 'next/link';
import { Cat, Check, ChevronRight, ArrowUpRight } from 'lucide-react';
import { services, serviceHref, projects, products, process } from '@/content/site';
import { ServiceOrb } from '@/components/services/service-icon';
import { InnovationScene } from './innovation-scene';

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero-landscape" aria-hidden="true"/>
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="small-line" /> DIGITAL PRODUCT ENGINEERING</p>
          <h1 id="hero-heading">Engineering<br className="wide-only"/> ideas into <span>digital<br className="wide-only"/> products.</span></h1>
          <p className="hero-description">We design, develop and scale meaningful digital experiences. From ambitious ideas to reliable products, we build technology with purpose.</p>
          <div className="hero-actions">
            <a className="button button-cyan hero-primary" href="#contact"><span className="button-orbit"><ChevronRight size={17} aria-hidden="true"/></span>Start a project</a>
            <a className="button button-outline" href="#work">Explore our work</a>
          </div>
          <div className="hero-note"><span className="small-square" /> Built for startups, growing businesses and ambitious teams.</div>
        </div>
        <InnovationScene />
      </div>
      <div className="shell hero-stripe" aria-label="Core capabilities">
        <span>STRATEGY</span><span className="stripe-divider"/><span>DESIGN</span><span className="stripe-divider"/><span>ENGINEERING</span><span className="stripe-divider"/><span>DELIVERY</span>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="section section-services" aria-labelledby="services-heading">
      <div className="shell">
        <div className="section-intro">
          <div><p className="eyebrow"><span className="small-line"/> WHAT WE DO</p><h2 id="services-heading">Technology that<br/> <span className="accent-text">moves you forward.</span></h2></div>
          <div className="section-description">From strategy and design to engineering and launch, we bring the right expertise to every stage of your digital journey.<Link className="service-index-link" href="/services">Explore all services <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
        </div>
        <div className="services-grid">
          {services.map(service => {
            return (
              <article key={service.title} className="service">
                <ServiceOrb icon={service.icon}/>
                <h3><Link className="service-title-link" href={serviceHref(service.slug)} prefetch={false}>{service.title} <ArrowUpRight size={15} aria-hidden="true"/></Link></h3>
                <p>{service.description}</p>
                <div className="tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="section work-section" aria-labelledby="work-heading">
      <div className="shell">
        <div className="section-intro">
          <div><p className="eyebrow"><span className="small-line"/> SELECTED WORK</p><h2 id="work-heading">Built with intent.<br/><span className="accent-text">Made for people.</span></h2></div>
          <p className="section-description">A look at projects across digital experiences, commerce and emerging technology.</p>
        </div>
        <div className="work-grid">
          {projects.map(({ title, category, description, image, alt, url, theme, destination }) => (
            <article key={title} className="work-card">
              <a className={`work-image work-image--${theme}`} href={url} aria-label={`Explore ${title}`}>
                <span className="work-preview"><Image src={image} alt={alt} fill sizes="(max-width: 720px) 100vw, (max-width: 1050px) 45vw, 33vw" /></span>
              </a>
              <div className="work-meta">
                <p className="card-category">{category}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                <a className="text-link" href={url} aria-label={`${destination === 'github' ? 'View on GitHub' : destination === 'store' ? 'View in Chrome Web Store' : 'Visit project'}: ${title}`}>{destination === 'github' ? 'View on GitHub' : destination === 'store' ? 'View in Chrome Web Store' : 'Visit project'} <span className="link-dot" aria-hidden="true"/></a>
              </div>
            </article>
          ))}
        </div>
        <p className="work-caption">HeartFelt and TheROAC use live-homepage screenshots. Other project artwork is conceptual illustration, not product screenshots.</p>
      </div>
    </section>
  );
}

const puzzleColors = ['sky', 'sky', 'mint', 'mint', 'mint', 'sky', 'blue', 'blue', 'mint', 'sand', 'blue', 'blue', 'pink', 'sand', 'sand', 'pink', 'pink', 'pink', 'sand', 'sky', 'pink', 'blue', 'blue', 'sky', 'sky'] as const;
const cats = [2, 6, 14, 18, 20];

export function Products() {
  const product = products[0];
  return (
    <section id="products" className="section product-section" aria-labelledby="product-heading">
      <div className="shell product-grid">
        <div className="product-copy">
          <p className="eyebrow eyebrow-light"><span className="small-line"/> FROM OUR LABS</p>
          <h2 id="product-heading">We build our own<br/> <span>products, too.</span></h2>
          <p className="product-description">The best lessons come from building. We bring the curiosity, craft and product thinking we practice in our own projects to every collaboration.</p>
          <div className="product-details">
            <div className="product-icon"><Cat size={27} aria-hidden="true"/></div>
            <div><p className="product-type">{product.category}</p><h3>{product.title}</h3><p>{product.description}</p></div>
          </div>
          <a className="button button-cyan" href={product.url}>Explore Purrcels</a>
        </div>
        <div className="product-art" aria-hidden="true">
          <div className="product-art-label"><span>PUZZLE / LOGIC</span><span>01</span></div>
          <div className="puzzle-graphic">
            <div className="puzzle-wordmark"><Cat size={24}/><span>Purrcels.</span></div>
            <div className="puzzle-board">
              {puzzleColors.map((color, i) => <div className={`puzzle-cell cell-${color}`} key={i}>{cats.includes(i) ? <Cat aria-hidden="true" strokeWidth={1.7} size={28}/> : <span className="puzzle-point"/>}</div>)}
            </div>
            <div className="puzzle-caption"><span>THINK. SOLVE. PURR.</span><span>Illustrative puzzle motif</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="section process-section" aria-labelledby="process-heading">
      <div className="shell">
        <div className="section-intro">
          <div><p className="eyebrow"><span className="small-line"/> HOW WE WORK</p><h2 id="process-heading">Good products don’t<br/><span className="accent-text">happen by accident.</span></h2></div>
          <p className="section-description">A clear, collaborative process is how we turn complexity into progress — one meaningful decision at a time.</p>
        </div>
        <ol className="process-list">
          {process.map((step, i) => <li key={step.title}><div className="process-node"><span>{String(i + 1).padStart(2, '0')}</span></div><h3>{step.title}</h3><p>{step.description}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="shell about-grid">
        <div><p className="eyebrow"><span className="small-line"/> THE DIL DIFFERENCE</p><h2 id="about-heading">Thoughtful people.<br/> <span className="accent-text">Purposeful technology.</span></h2></div>
        <div><p className="about-description">We believe that great products emerge at the intersection of creative thinking, sound engineering and care for the people who use them.</p>
        <ul className="principles">
          {['Clarity before complexity', 'Design with the end user in mind', 'Build for quality, not shortcuts', 'Keep learning and improving'].map(value => <li key={value}><Check size={19} strokeWidth={2} aria-hidden="true"/>{value}</li>)}
        </ul></div>
      </div>
    </section>
  );
}
