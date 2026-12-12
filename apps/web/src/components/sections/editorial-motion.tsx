'use client';

import { useEffect } from 'react';

// Progressive enhancement: server-rendered content is never hidden while waiting for JS.
export function EditorialMotion() {
  useEffect(() => {
    const root = document.querySelector('.dil-editorial');
    if (!root || !('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const targets = Array.from(root.querySelectorAll<HTMLElement>(
      '.section-intro, .service, .work-card, .product-copy, .product-art, .process-list li, .about-grid > div:first-child, .about-description, .principles li, .hiring-copy > :is(.eyebrow,h2,.hiring-description,.hiring-note), .hiring-area, .contact-copy, .submission-form .form-heading'
    )).concat(Array.from(document.querySelectorAll<HTMLElement>('.site-footer .footer-grid > div, .site-footer .footer-bottom')));
    let observer: IntersectionObserver | undefined;
    const connect = () => {
      observer?.disconnect();
      if (preference.matches) return;
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          if (target.closest('.dil-slider-track') && entry.intersectionRatio < .12) continue;
          target.dataset.dilEntered = 'true';
          observer?.unobserve(target);
        }
      }, { threshold: 0.12, rootMargin: '0px 0px -20px 0px' });
      for (const target of targets) {
        if (!target.dataset.dilEntered) observer.observe(target);
      }
    };
    connect();
    preference.addEventListener('change', connect);
    return () => {
      observer?.disconnect();
      preference.removeEventListener('change', connect);
    };
  }, []);
  return null;
}
