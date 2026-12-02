import Image from 'next/image';
import { Code2, Smartphone, Sparkles, Boxes, Cloud, Network, Cat, Mail, MessageCircle, Check, ChevronRight, type LucideIcon } from 'lucide-react';
import { services, projects, products, process, contact, navigation } from '@/content/site';
import { Brand } from '@/components/layout/brand';
import { InnovationScene } from './innovation-scene';

const icons: Readonly<Record<(typeof services)[number]['icon'], LucideIcon>> = {
  code: Code2, mobile: Smartphone, ai: Sparkles, product: Boxes, cloud: Cloud, web3: Network,
};

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero-landscape" aria-hidden="true"/>
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="small-line" /> 00 / DIGITAL PRODUCT ENGINEERING</p>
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
      <div className="shell hero-brandline" aria-hidden="true">
        <div className="hero-wordmark"><span>DEV</span><span>LABS.</span></div>
        <div className="hero-signature"><span className="small-line"/> IDEA TO IMPACT<br/>THE INNOVATION JOURNEY</div>
      </div>
      <nav className="shell hero-stripe" aria-label="Explore the landing page">
        {[
          { href: '#services', index: '01', label: 'Capabilities' },
          { href: '#work', index: '02', label: 'Selected work' },
          { href: '#products', index: '03', label: 'Our products' },
          { href: '#process', index: '04', label: 'Our process' },
        ].map(chapter => <a className="hero-chapter" href={chapter.href} key={chapter.href}><span className="chapter-index">{chapter.index}</span><span>{chapter.label}</span><ChevronRight size={16} aria-hidden="true"/></a>)}
      </nav>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="section section-services" aria-labelledby="services-heading">
      <div className="shell">
        <div className="section-intro">
          <div><p className="eyebrow"><span className="small-line"/> 01 / WHAT WE DO</p><h2 id="services-heading">Technology that<br/> <span className="accent-text">moves you forward.</span></h2></div>
          <p className="section-description">From strategy and design to engineering and launch, we bring the right expertise to every stage of your digital journey.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <article key={service.title} className="service">
                <span className="service-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div className="service-orb" aria-hidden="true"><div className="service-icon"><Icon size={34} strokeWidth={1.5}/></div></div>
                <div className="service-body"><h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                </div>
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
          <div><p className="eyebrow"><span className="small-line"/> 02 / SELECTED WORK</p><h2 id="work-heading">Built with intent.<br/><span className="accent-text">Made for people.</span></h2></div>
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
          <p className="eyebrow eyebrow-light"><span className="small-line"/> 03 / FROM OUR LABS</p>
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
          <div><p className="eyebrow"><span className="small-line"/> 04 / HOW WE WORK</p><h2 id="process-heading">Good products don’t<br/><span className="accent-text">happen by accident.</span></h2></div>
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
        <div><p className="eyebrow"><span className="small-line"/> 05 / THE DIL DIFFERENCE</p><h2 id="about-heading">Thoughtful people.<br/> <span className="accent-text">Purposeful technology.</span></h2></div>
        <div><p className="about-description">We believe that great products emerge at the intersection of creative thinking, sound engineering and care for the people who use them.</p>
        <ul className="principles">
          {['Clarity before complexity', 'Design with the end user in mind', 'Build for quality, not shortcuts', 'Keep learning and improving'].map(value => <li key={value}><Check size={19} strokeWidth={2} aria-hidden="true"/>{value}</li>)}
        </ul></div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="shell contact-grid">
        <div><p className="eyebrow"><span className="small-line"/> 06 / LET’S BUILD SOMETHING</p><h2 id="contact-heading">Your next idea.<br/>Our next challenge.</h2><p>Tell us what you’re working on. Let’s explore how we can help you turn it into something real.</p></div>
        <div className="contact-actions">
          <a className="button button-dark" href={`mailto:${contact.email}?subject=Project%20inquiry`}><Mail size={19} aria-hidden="true"/> Send an inquiry</a>
          <a className="button button-contact-outline" href={contact.whatsapp}><MessageCircle size={19} aria-hidden="true"/> Chat on WhatsApp</a>
          <p>Choose email or WhatsApp to begin a conversation.</p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand"><Brand footer/><p>Building digital products with purpose, creativity and engineering discipline.</p></div>
        <div><h3>Explore</h3><ul>{navigation.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul></div>
        <div><h3>Connect</h3><ul><li><a href={`mailto:${contact.email}`}>{contact.email}</a></li><li><a href={contact.whatsapp}>WhatsApp</a></li><li><a href="#contact">Start a project</a></li></ul><div className="socials"><a href={contact.linkedin}>LinkedIn</a><a href={contact.github}>GitHub</a><a href={contact.instagram}>Instagram</a></div></div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Dev Innovations Labs. All rights reserved.</span><a href="#home">Back to top</a></div>
    </footer>
  );
}
