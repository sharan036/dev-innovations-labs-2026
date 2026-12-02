'use client';

import { useEffect, useState } from 'react';
import { navigation, navigationHref, type NavigationContext } from '@/content/site';
import { Brand } from './brand';
import { ThemeToggle } from './theme-toggle';

const hideAfterPx = 120;
const sectionLinks = [...navigation.map(({ href }) => href), '#contact'] as const;

function useHeaderScroll(menuOpen: boolean) {
  const [elevated, setElevated] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sections = sectionLinks.map(href => ({
      href,
      element: document.getElementById(href.slice(1)),
    }));
    let checkpoint = Math.max(0, window.scrollY);
    let frame = 0;
    let initial = true;

    function update() {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const viewport = window.innerHeight;
      setElevated(y > 40);

      // Keep the bar visible near the top, while using the menu,
      // or for visitors who prefer reduced motion. Accumulate small deltas
      // so trackpad jitter cannot repeatedly toggle the bar.
      if (initial || menuOpen || motion.matches || y <= hideAfterPx) {
        setHidden(false);
        checkpoint = y;
      } else if (Math.abs(y - checkpoint) >= 8) {
        setHidden(y > checkpoint);
        checkpoint = y;
      }

      initial = false;

      // Follow the actual anchor targets, including when layout or viewport changes.
      // The reading line avoids highlighting a section too early.
      const readingLine = Math.max(120, viewport * .24);
      let current: string | null = null;
      for (const { href, element } of sections) {
        if (element && element.getBoundingClientRect().top <= readingLine) current = href;
      }
      setActive(current);
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    motion.addEventListener('change', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, [menuOpen]);

  return { elevated, hidden, active };
}

export function Header({ context = 'home' }: Readonly<{ context?: NavigationContext }>) {
  const [open, setOpen] = useState(false);
  const { elevated, hidden, active } = useHeaderScroll(open);
  const activeSection = context === 'services' ? '#services' : active;

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    }
    const desktop = window.matchMedia('(min-width: 901px)');
    function handleResize() {
      if (desktop.matches) setOpen(false);
    }
    window.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', handleResize);
    };
  }, [open]);

  return (
    <header className="site-header" data-elevated={elevated} data-scroll-hidden={hidden && !open}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ label, href }) => (
            <a key={href} href={navigationHref(href, context)} aria-current={activeSection === href ? 'location' : undefined}>
              <span className="nav-label"><span className="nav-roller">
                <span>{label}</span><span className="nav-echo" aria-hidden="true">{label}</span>
              </span></span>
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle/>
          <a className="button button-dark header-contact" href="#contact" aria-current={active === '#contact' ? 'location' : undefined}>Start a project</a>
          <button id="menu-toggle" className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            <span className="menu-icon" aria-hidden="true"><span/><span/></span>
          </button>
        </div>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation" id="mobile-navigation" data-open={open} inert={!open} aria-hidden={!open}>
        {navigation.map(({ label, href }) => <a key={href} href={navigationHref(href, context)} aria-current={activeSection === href ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="button button-dark" href="#contact" aria-current={active === '#contact' ? 'location' : undefined} onClick={() => setOpen(false)}>Start a project</a>
      </nav>
    </header>
  );
}
