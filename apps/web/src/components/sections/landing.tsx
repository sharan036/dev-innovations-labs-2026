import Link from 'next/link';
import Image from 'next/image';
import { Code2, Smartphone, Sparkles, Boxes, Cloud, Network, Cat, Mail, MessageCircle, Check, ChevronRight, type LucideIcon } from 'lucide-react';
import { services, projects, products, process, contact, navigation } from '@/content/site';
import { Brand } from '@/components/layout/brand';
import { SubmissionForm } from './submission-form';
import { InnovationScene } from './innovation-scene';
import { HalftoneArt } from './halftone-art';
import { EditorialSlider } from './editorial-slider';
import { portfolioPlaceholders } from '@/content/portfolio-placeholders';

const icons: Readonly<Record<(typeof services)[number]['icon'], LucideIcon>> = {
  code: Code2, mobile: Smartphone, ai: Sparkles, product: Boxes, cloud: Cloud, web3: Network,
};

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero-landscape" aria-hidden="true"/>
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="small-line" /> DIGITAL PRODUCT ENGINEERING</p>
          <h1 id="hero-heading">Building<br className="wide-only"/> a brighter <span>digital<br className="wide-only"/> future.</span></h1>
          <p className="hero-description">We bring your ideas to life with scalable web, mobile, AI and Web3 solutions, combining creativity and technical expertise to help your business grow.</p>
          <div className="hero-actions">
            <a className="button button-cyan hero-primary" href="#contact"><span className="button-orbit"><ChevronRight size={17} aria-hidden="true"/></span>Start a project</a>
            <a className="button button-outline" href="#work">Explore our work</a>
          </div>
          <div className="hero-note"><span className="small-square" /> Partnering with startups, growing businesses and enterprises.</div>
        </div>
        <div className="hero-visual"><HalftoneArt/><InnovationScene /></div>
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
          <p className="section-description">From vision to launch, our technology services are tailored to your goals, helping you create digital experiences that deliver lasting value.</p>
        </div>
        <EditorialSlider label="services" className="services-grid">
          {services.map(service => {
            const Icon = icons[service.icon];
            return (
              <article key={service.title} className="service">
                <div className="service-orb" aria-hidden="true"><div className="service-icon"><Icon size={39} strokeWidth={1.5}/></div></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <a href="#contact" className="text-link service-cta" aria-label={`Discuss ${service.title}`}>Discuss your project <ChevronRight size={17} aria-hidden="true"/></a>
              </article>
            );
          })}
        </EditorialSlider>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="section work-section" aria-labelledby="work-heading">
      <span id="projects" className="legacy-anchor" aria-hidden="true"/>
      <div className="shell">
        <div className="section-intro">
          <div><p className="eyebrow"><span className="small-line"/> SELECTED WORK</p><h2 id="work-heading">Ideas in action.<br/><span className="accent-text">Built for people.</span></h2></div>
          <p className="section-description">Explore how we bring creativity and engineering together across digital experiences, commerce and emerging technology.</p>
        </div>
        <EditorialSlider label="projects" className="work-grid">
          {projects.map(({ title, category, description, image, alt, url, theme, destination }) => (
            <article key={title} className="work-card">
              <a className={`work-image work-image--${theme}`} href={url} aria-label={`Explore ${title}`}>
                <span className="work-preview"><Image src={image} alt={alt} fill loading="lazy" sizes="(max-width: 600px) calc(100vw - 76px), (max-width: 900px) calc(50vw - 77px), (max-width: 1392px) calc(33vw - 90px), 375px"
                  placeholder={portfolioPlaceholders[image] ? 'blur' : 'empty'} blurDataURL={portfolioPlaceholders[image]} /></span>
              </a>
              <div className="work-meta">
                <p className="card-category">{category}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                <a className="text-link" href={url} aria-label={`${destination === 'github' ? 'View on GitHub' : destination === 'store' ? 'View in Chrome Web Store' : 'Visit project'}: ${title}`}>{destination === 'github' ? 'View on GitHub' : destination === 'store' ? 'View in Chrome Web Store' : 'Visit project'} <span className="link-dot" aria-hidden="true"/></a>
              </div>
            </article>
          ))}
        </EditorialSlider>
        <p className="work-caption">HeartFelt and TheROAC feature live-homepage screenshots. Original concept illustrations accompany the other projects.</p>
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
          <h2 id="product-heading">Innovation from<br/> <span>our own labs.</span></h2>
          <p className="product-description">Our own products reflect our curiosity, creativity and love for building. We bring the same thoughtful craftsmanship and product expertise to every collaboration.</p>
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
          <div><p className="eyebrow"><span className="small-line"/> HOW WE WORK</p><h2 id="process-heading">Great ideas become<br/><span className="accent-text">great products.</span></h2></div>
          <p className="section-description">We work closely with you at every stage, bringing clear goals, thoughtful design and reliable engineering together to realize your vision.</p>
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
        <div><p className="eyebrow"><span className="small-line"/> THE DIL DIFFERENCE</p><h2 id="about-heading">Your partner in<br/> <span className="accent-text">digital innovation.</span></h2></div>
        <div><p className="about-description">We believe technology can transform the world. Our mission is to empower businesses through creativity, technical excellence and meaningful digital experiences.</p>
        <ul className="principles">
          {['Clear strategy and shared goals', 'Human-centered design', 'Quality and care in every detail', 'Continuous learning and innovation'].map(value => <li key={value}><Check size={19} strokeWidth={2} aria-hidden="true"/>{value}</li>)}
        </ul></div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="shell contact-grid">
        <div className="contact-copy">
          <p className="eyebrow"><span className="small-line"/> LET’S BUILD SOMETHING</p>
          <h2 id="contact-heading">Your next idea.<br/>Let’s build it.</h2>
          <p>Share your vision with us. Together, we can turn it into a digital experience that helps your business grow.</p>
          <div className="contact-actions">
            <a className="button button-dark" href={`mailto:${contact.email}?subject=Project%20inquiry`}><Mail size={19} aria-hidden="true"/> Send an inquiry</a>
            <a className="button button-contact-outline" href={contact.whatsapp}><MessageCircle size={19} aria-hidden="true"/> Chat on WhatsApp</a>
            <a className="contact-address" href={`mailto:${contact.email}`}>{contact.email}</a>
            <p>Prefer a conversation? You can also reach us directly by email or WhatsApp.</p>
          </div>
        </div>
        <SubmissionForm kind="contact"/>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand"><Brand footer/><p>Your technology partner for innovative digital products and meaningful business growth.</p></div>
        <div><h3>Explore</h3><ul>{navigation.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul></div>
        <div><h3>Connect</h3><ul><li><a href={`mailto:${contact.email}`}>{contact.email}</a></li><li><a href={contact.whatsapp}>WhatsApp</a></li><li><a href="#contact">Start a project</a></li></ul><div className="socials"><a href={contact.linkedin}>LinkedIn</a><a href={contact.github}>GitHub</a><a href={contact.instagram}>Instagram</a></div></div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Dev Innovations Labs. All rights reserved.</span><div className="footer-legal-links"><Link href="/verify">Verify a certificate</Link><a href="/legal/privacy">Website data-use notice</a><a href="/privacy-policy">BeerMug privacy policy</a><a href="/terms">BeerMug terms</a><a href="#home">Back to top</a></div></div>
    </footer>
  );
}
