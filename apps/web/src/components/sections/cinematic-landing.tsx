'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './cinematic-landing.module.css';

const media = {
  hero: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260823_050407_500d0339-ab28-41c1-9688-132a74a3b5aa.mp4',
  about: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260823_063501_2e2c8971-de1e-473a-8611-a0c9ae7ee186.mp4',
} as const;

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Contact us', href: '/#contact' },
] as const;

function MotionVideo({ src, active, className }: Readonly<{ src: string; active: boolean; className: string }>) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!active) {
      video.pause();
      video.load();
      return;
    }
    const attempt = () => {
      if (document.hidden || !video.paused || video.error) return;
      video.muted = true;
      void video.play().catch(() => {});
    };
    const visibility = () => { if (document.hidden) video.pause(); else attempt(); };
    attempt();
    const retry = window.setInterval(attempt, 1000);
    document.addEventListener('click', attempt, { once: true });
    document.addEventListener('touchstart', attempt, { once: true, passive: true });
    document.addEventListener('visibilitychange', visibility);
    return () => {
      window.clearInterval(retry);
      document.removeEventListener('click', attempt);
      document.removeEventListener('touchstart', attempt);
      document.removeEventListener('visibilitychange', visibility);
      video.pause();
    };
  }, [active, src]);
  return <video ref={ref} className={className} src={active ? src : undefined} autoPlay={active} muted loop playsInline preload={active ? 'auto' : 'none'} aria-hidden="true" tabIndex={-1} />;
}

function Action({ href, children }: Readonly<{ href: string; children: string }>) {
  return <a className={styles.action} href={href}>{children}<span aria-hidden="true" className={styles.actionLine}/></a>;
}

function Envelope() {
  return <svg width="17" height="13" viewBox="0 0 17 13" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><rect x=".7" y=".7" width="15.6" height="11.6" rx=".5"/><path d="m1 1 7.5 6L16 1"/></svg>;
}

export function CinematicLanding() {
  const [motionChoice, setMotionChoice] = useState<boolean | null>(null);
  const [systemMotion, setSystemMotion] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const motion = motionChoice ?? systemMotion;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setSystemMotion(!preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 701px)');
    const reset = () => { if (desktop.matches) setMenuOpen(false); };
    document.addEventListener('keydown', close);
    desktop.addEventListener('change', reset);
    return () => {
      document.removeEventListener('keydown', close);
      desktop.removeEventListener('change', reset);
    };
  }, [menuOpen]);

  return (
    <main className={styles.landing} id="main-content">
      <section className={styles.hero} id="home" aria-labelledby="cinematic-title">
        <MotionVideo src={media.hero} active={motion} className={styles.heroVideo}/>
        <div className={styles.scrim} aria-hidden="true"/>
        <header className={styles.header}>
          <a href="#home" className={styles.brand} aria-label="Dev Innovations Labs home">
            <Image src="/brand/logo-nav.webp" width={38} height={38} alt="" className={styles.logo} />
            <span>dev innovations<span className={styles.brandSuffix}> labs</span></span>
          </a>
          <nav className={styles.desktopNav} aria-label="Main navigation">
            {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <a className={styles.contact} href="/#contact">Contact us <Envelope/></a>
          <button ref={menuButton} type="button" className={styles.menuButton} aria-expanded={menuOpen} aria-controls="cinematic-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(open => !open)}>
            <span/><span/><span/>
          </button>
          <nav id="cinematic-menu" className={styles.mobileNav} aria-label="Mobile navigation" hidden={!menuOpen}>
            {navigation.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          </nav>
        </header>
        <h1 id="cinematic-title" className={styles.headline}>
          <span>SCALING</span><span>THE</span><span>PLATFORM</span>
          <span className={styles.indent}>FOR</span><span className={styles.indent}>YOUR</span><span className={styles.indent + ' ' + styles.accent}>BUSINESS</span>
        </h1>
        <div className={styles.heroActions}><Action href="/#contact">Get started</Action></div>
        <button type="button" className={styles.motionToggle} onClick={() => setMotionChoice(!motion)} aria-label={motion ? 'Pause motion' : 'Play motion'}>{motion ? 'Ⅱ Pause motion' : '▷ Play motion'}</button>
      </section>
      <section id="about" className={styles.about} aria-labelledby="cinematic-about">
        <div className={styles.aboutCopy}>
          <h2 id="cinematic-about"><span>ABOUT</span><span className={styles.accent + ' ' + styles.aboutIndent}>OUR LABS</span></h2>
          <p>Dev Innovations Labs builds digital products that help ambitious businesses move forward. From scalable web and mobile applications to AI automation, cloud solutions and Web3, we combine thoughtful design with dependable engineering to turn your ideas into meaningful digital experiences.</p>
          <div className={styles.aboutActions}><Action href="/#services">Learn more</Action></div>
        </div>
        <div className={styles.aboutMedia}>
          <div className={styles.aboutFrame}>
            <MotionVideo src={media.about} active={motion} className={styles.aboutVideo}/>
            <div className={styles.tint} aria-hidden="true"/>
          </div>
        </div>
      </section>
    </main>
  );
}
