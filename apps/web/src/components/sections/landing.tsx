import Link from 'next/link';
import Image from 'next/image';
import { Code2, Smartphone, Sparkles, Boxes, Cloud, Network, Cat, Mail, MessageCircle, Check, ChevronRight, ArrowUpRight, ArrowUp, type LucideIcon } from 'lucide-react';
import { services, projects, products, contact, navigation } from '@/content/site';
import { Brand } from '@/components/layout/brand';
import { SubmissionForm } from './submission-form';
import { InnovationScene } from './innovation-scene';
import { HalftoneArt } from './halftone-art';
import { ProcessSlides } from './process-slides';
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
        <div className="services-grid">
          {services.map(service => {
            const Icon = icons[service.icon];
            return (
              <article key={service.title} className="service">
                <div className="service-orb" aria-hidden="true"><div className="service-icon"><Icon size={39} strokeWidth={1.5}/></div></div>
                <h3>{service.title}</h3>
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
      <span id="projects" className="legacy-anchor" aria-hidden="true"/>
      <div className="shell">
        <div className="section-intro">
          <div><p className="eyebrow"><span className="small-line"/> SELECTED WORK</p><h2 id="work-heading">Ideas in action.<br/><span className="accent-text">Built for people.</span></h2></div>
          <p className="section-description">Explore how we bring creativity and engineering together across digital experiences, commerce and emerging technology.</p>
        </div>
        <div className="work-grid">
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
        </div>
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
        <ProcessSlides/>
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

function SocialIcon({ platform }: Readonly<{ platform: 'linkedin' | 'github' | 'instagram' }>) {
  return <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" focusable="false">
    {platform === 'linkedin' ? <path fill="currentColor" d="M5.4 3a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8ZM3.3 9h4.2v12H3.3zM10 9h4v1.7c.6-1.1 1.9-2 3.7-2 3.9 0 4.3 2.5 4.3 5.7V21h-4.2v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H10z"/>
    : platform === 'github' ? <path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.12c-3.11.68-3.76-1.33-3.76-1.33-.51-1.29-1.24-1.63-1.24-1.63-1.02-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.72 2.61 1.22 3.24.93.1-.73.39-1.23.71-1.51-2.48-.28-5.09-1.24-5.09-5.5 0-1.22.43-2.22 1.15-3-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.53.23 2.66.11 2.94.71.78 1.14 1.78 1.14 3 0 4.27-2.61 5.22-5.1 5.5.4.34.75 1.02.75 2.07v2.75c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/>
    : <g fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".9" fill="currentColor" stroke="none"/></g>}
  </svg>;
}

export function Footer() {
  const socialLinks = [
    { name: 'LinkedIn', platform: 'linkedin', href: contact.linkedin },
    { name: 'GitHub', platform: 'github', href: contact.github },
    { name: 'Instagram', platform: 'instagram', href: contact.instagram },
  ] as const;
  return (
    <footer className="site-footer dil-footer">
      <div className="shell">
        <div className="footer-invite">
          <div>
            <p className="eyebrow"><span className="small-line"/> LET’S CREATE TOGETHER</p>
            <h2>Build what comes <span>next.</span></h2>
            <p>Thoughtful design, reliable technology and a shared vision for your next digital product.</p>
          </div>
          <a className="button button-cyan footer-cta" href="#contact">Start a project <ArrowUpRight size={20} aria-hidden="true"/></a>
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand footer/>
            <p>Your technology partner for innovative digital products and meaningful business growth.</p>
            <div className="socials" role="group" aria-label="Social links">
              {socialLinks.map(social => <a key={social.platform} href={social.href} className="footer-social"><SocialIcon platform={social.platform}/><span>{social.name}</span><ArrowUpRight className="footer-social-arrow" size={13} aria-hidden="true"/></a>)}
            </div>
          </div>
          <div>
            <h3>Explore</h3>
            <ul>{navigation.map(link => <li key={link.href}><a href={link.href}>{link.label}<ArrowUpRight size={13} aria-hidden="true"/></a></li>)}</ul>
          </div>
          <div className="footer-connect">
            <h3>Get in touch</h3>
            <ul>
              <li><a href={`mailto:${contact.email}`}><Mail size={17} aria-hidden="true"/><span>{contact.email}</span></a></li>
              <li><a href={contact.whatsapp}><MessageCircle size={17} aria-hidden="true"/> WhatsApp</a></li>
            </ul>
            <h3 className="footer-resources-heading">Resources</h3>
            <ul><li><Link href="/verify">Verify a certificate <ArrowUpRight size={13} aria-hidden="true"/></Link></li><li><a href="#products">Explore our products <ArrowUpRight size={13} aria-hidden="true"/></a></li></ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Dev Innovations Labs. All rights reserved.</span>
          <div className="footer-legal-links"><a href="/legal/privacy">Website data-use notice</a><a href="/privacy-policy">BeerMug privacy policy</a><a href="/terms">BeerMug terms</a></div>
          <a className="footer-top" href="#home">Back to top <ArrowUp size={17} aria-hidden="true"/></a>
        </div>
      </div>
    </footer>
  );
}
