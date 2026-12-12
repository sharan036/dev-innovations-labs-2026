'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { process as steps } from '@/content/site';

const lastStep = steps.length - 1;
const stepNumber = (index: number) => String(index + 1).padStart(2, '0');

export function ProcessSlides() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    let frame = 0;
    let current = 0;
    function measure() {
      frame = 0;
      if (!node || !node.clientWidth) return;
      current = Math.max(0, Math.min(lastStep, Math.round(node.scrollLeft / node.clientWidth)));
      setActive(current);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(measure); }
    const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(() => {
      node.scrollTo({ left: current * node.clientWidth, behavior: 'instant' });
      schedule();
    });
    resize?.observe(node);
    node.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize?.disconnect();
      node.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  function go(index: number) {
    const node = track.current;
    if (!node) return;
    const next = Math.max(0, Math.min(lastStep, index));
    node.scrollTo({
      left: next * node.clientWidth,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    const next = event.key === 'ArrowRight' ? active + 1 : event.key === 'ArrowLeft' ? active - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? lastStep : undefined;
    if (next === undefined) return;
    event.preventDefault();
    go(next);
  }

  return (
    <div className="process-slides" data-active-step={active + 1}>
      <ol className="process-list process-step-nav" aria-label="Project delivery steps">
        {steps.map((step, index) => (
          <li key={step.title} data-step-state={index === active ? 'active' : index < active ? 'passed' : 'upcoming'}>
            <a className="process-step-link" href={`#process-slide-${index + 1}`} aria-current={index === active ? 'step' : undefined} aria-controls="process-slide-track" onClick={event => { event.preventDefault(); go(index); }}>
              <span className="process-node" aria-hidden="true">{stepNumber(index)}</span>
              <span className="process-step-title">{step.title}</span>
            </a>
          </li>
        ))}
      </ol>
      <div className="process-slide-frame">
        <div ref={track} id="process-slide-track" className="process-slide-track" role="region" aria-label="How we work slides" tabIndex={0} onKeyDown={onKeyDown}>
          {steps.map((step, index) => (
            <article id={`process-slide-${index + 1}`} className="process-slide" key={step.title} aria-label={`Step ${index + 1} of ${steps.length}`}>
              <span className="process-slide-number" aria-hidden="true">{stepNumber(index)}</span>
              <div className="process-slide-copy">
                <p className="eyebrow">STEP {stepNumber(index)} / {stepNumber(lastStep + 0)}</p>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="process-slide-controls">
          <p className="process-slide-status" aria-live="polite" aria-atomic="true">{stepNumber(active)} / {String(steps.length).padStart(2, '0')} <span>{steps[active]?.title}</span></p>
          <div className="process-slide-buttons">
            <a href={`#process-slide-${Math.max(0,active-1)+1}`} aria-label="Previous process step" aria-disabled={active === 0} onClick={event => { event.preventDefault(); go(active - 1); }}><ChevronLeft size={22} aria-hidden="true"/></a>
            <a href={`#process-slide-${Math.min(lastStep,active+1)+1}`} aria-label="Next process step" aria-disabled={active === lastStep} onClick={event => { event.preventDefault(); go(active + 1); }}><ChevronRight size={22} aria-hidden="true"/></a>
          </div>
        </div>
      </div>
    </div>
  );
}
