import { ArrowRight, Code2, Smartphone, Sparkles, Boxes, Cloud, Network } from 'lucide-react';
import { services, projects } from '@/content/site';
import { velvetAssets } from './velvet-assets';
import { VelvetMotion } from './velvet-motion';

const serviceIcons = { code: Code2, mobile: Smartphone, ai: Sparkles, product: Boxes, cloud: Cloud, web3: Network } as const;
const crops = [1, 0, 0, 1, 2, 2] as const;
const posterPositions = [7.79,49.29,91.43] as const;

export function VelvetHero() {
  return (
    <section className="velvet-hero" id="home" aria-labelledby="hero-heading">
      <div className="velvet-stage">
        <div className="velvet-notch velvet-notch-start" aria-hidden="true"/>
        <div className="velvet-notch velvet-notch-end" aria-hidden="true"/>
        <div className="velvet-hero-media" data-velvet-hero aria-hidden="true" style={{ backgroundImage: `url("${velvetAssets.heroPoster}"), url("/scene/innovation-core.svg")` }}>
          <video data-velvet-video muted playsInline preload="none" crossOrigin="anonymous" tabIndex={-1}/>
          <video data-velvet-video muted playsInline preload="none" crossOrigin="anonymous" tabIndex={-1}/>
        </div>
        <div className="velvet-copy hero-copy">
          <p className="eyebrow"><span className="small-line"/> DIGITAL PRODUCT ENGINEERING</p>
          <h1 id="hero-heading">Building a brighter <span>digital future.</span></h1>
          <div className="hero-actions velvet-actions">
            <a href="#contact" className="velvet-primary"><span className="velvet-arrow" aria-hidden="true"><ArrowRight size={16}/></span>Start a project</a>
            <a href="#work" className="velvet-secondary">Explore our work</a>
          </div>
          <p className="hero-description">We bring your ideas to life with scalable web, mobile, AI and Web3 solutions, combining creativity and technical expertise to help your business grow.</p>
          <p className="hero-note">Partnering with startups, growing businesses and enterprises.</p>
        </div>
      </div>
      <div className="velvet-hero-bottom">
        <VelvetMotion/>
        <div className="velvet-capabilities" aria-label="Core capabilities">STRATEGY <span/> DESIGN <span/> ENGINEERING <span/> DELIVERY</div>
      </div>
    </section>
  );
}

export function VelvetShowcase() {
  return <div className="velvet-panel velvet-showcase" role="region" aria-label="Selected projects">
    <div className="velvet-panel-copy">
      <p className="velvet-display" data-velvet-title>Ideas brought to life.</p>
      <p data-velvet-fade>Explore digital experiences, practical AI tools and products built through thoughtful design and dependable engineering.</p>
      <a className="velvet-panel-link" href="#work" data-velvet-fade><span className="velvet-arrow" aria-hidden="true"><ArrowRight size={16}/></span>Explore selected work</a>
    </div>
    <div className="velvet-marquee" aria-label="Portfolio projects">
      <div className="velvet-marquee-track">
        {[0,1].map(set => <div key={set} className="velvet-marquee-set" aria-hidden={set === 1}>
          {projects.map(project => <div className="velvet-marquee-item" key={project.title}><span>{project.title}</span><small>{project.category}</small></div>)}
        </div>)}
      </div>
    </div>
  </div>;
}

export function VelvetServices() {
  return <section className="velvet-panel velvet-services" id="services" aria-labelledby="services-heading" data-velvet-icons>
    <div className="velvet-panel-copy">
      <h2 id="services-heading" className="velvet-display" data-velvet-title>How can we help?</h2>
      <p data-velvet-fade>From vision to launch, our technology services are tailored to your goals, helping you create digital experiences that deliver lasting value.</p>
      <a className="velvet-panel-link" href="#contact" data-velvet-fade><span className="velvet-arrow" aria-hidden="true"><ArrowRight size={16}/></span>Let’s build together</a>
    </div>
    <div className="velvet-feeds" aria-hidden="true">
      <video data-velvet-video muted playsInline preload="none" crossOrigin="anonymous" tabIndex={-1}/>
      <video data-velvet-video muted playsInline preload="none" crossOrigin="anonymous" tabIndex={-1}/>
    </div>
    <div className="velvet-services-grid">
      {services.map((service,i) => {
        const Icon = serviceIcons[service.icon];
        return <article className="velvet-card" data-velvet-card key={service.icon}>
          <span className="velvet-number" aria-hidden="true">/{String(i+1).padStart(2,'0')}</span>
          <div className="velvet-card-art" aria-hidden="true">
            <Icon className="velvet-static-icon" size={72} strokeWidth={1.35}/>
            <canvas data-velvet-crop={crops[i]} width={256} height={256}/>
            <div className="velvet-icon-poster" style={{ backgroundImage: `url("${velvetAssets.iconPoster}")`, backgroundPosition: `${posterPositions[crops[i] ?? 0]}% 49.85%` }}/>
          </div>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <div className="velvet-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <a className="velvet-card-link" href="#contact" aria-label={`Discuss ${service.title}`}><span className="velvet-arrow" aria-hidden="true"><ArrowRight size={15}/></span>Discuss your project</a>
        </article>;
      })}
    </div>
  </section>;
}
