'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation } from '@/content/site';
import { Brand } from './brand';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <ThemeToggle/>
          <a className="button button-dark header-contact" href="#contact">Start a project</a>
          <button id="menu-toggle" className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation" id="mobile-navigation" hidden={!open}>
        {navigation.map(({ label, href }) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="button button-dark" href="#contact" onClick={() => setOpen(false)}>Start a project</a>
      </nav>
    </header>
  );
}
