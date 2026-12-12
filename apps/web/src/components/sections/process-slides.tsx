'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, Compass, PenTool, Code2, Rocket, Pause, Play } from 'lucide-react';
import { process as steps } from '@/content/site';

const lastStep = steps.length - 1;
const stepIcons = [Compass, PenTool, Code2, Rocket] as const;
const intervalMs = 6000;
function subscribeMotion(callback: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}
function motionAllowed() { return !window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
function serverMotion() { return false; }

export function ProcessSlides() {
  const deck = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const allowed = useSyncExternalStore(subscribeMotion, motionAllowed, serverMotion);
  const rotating = allowed && !paused && !hovered && !focused && visible && pageVisible;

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

  useEffect(() => {
    const node = deck.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      setVisible(entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= .45));
    }, { threshold: [.45] });
    observer.observe(node);
    const visibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', visibility);
    // Use a scheduled callback to avoid synchronous state changes during effect setup.
    const frame = requestAnimationFrame(visibility);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => {
      const node = track.current;
      if (!node || document.hidden) return;
      const next = active === lastStep ? 0 : active + 1;
      node.scrollTo({ left: next * node.clientWidth, behavior: next === 0 ? 'instant' : 'smooth' });
    }, intervalMs);
    return () => window.clearTimeout(timer);
  }, [rotating, active]);

  function go(index: number) {
    const node = track.current;
    if (!node) return;
    setPaused(true);
    const next = Math.max(0, Math.min(lastStep, index));
    node.scrollTo({
      left: next * node.clientWidth,
      behavior: allowed ? 'smooth' : 'instant',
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
    <div ref={deck} className="process-slides" data-active-step={active + 1} data-autoplay={rotating ? 'playing' : 'paused'}
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <ol className="process-list process-step-nav" aria-label="Project delivery steps">
        {steps.map((step, index) => {
          const Icon = stepIcons[index] ?? Compass;
          return <li key={step.title} data-step-state={index === active ? 'active' : index < active ? 'passed' : 'upcoming'}>
            <a className="process-step-link" href={`#process-slide-${index + 1}`} aria-current={index === active ? 'step' : undefined} aria-controls="process-slide-track" onClick={event => { event.preventDefault(); go(index); }}>
              <span className="process-node" aria-hidden="true"><Icon size={21} strokeWidth={1.7}/></span>
              <span className="process-step-title">{step.title}</span>
            </a>
          </li>;
        })}
      </ol>
      <div className="process-slide-frame">
        <div ref={track} id="process-slide-track" className="process-slide-track" role="region" aria-label="How we work slides" tabIndex={0} onKeyDown={onKeyDown}
          onPointerDown={() => setPaused(true)} onWheel={() => setPaused(true)}>
          {steps.map((step, index) => {
            const Icon = stepIcons[index] ?? Compass;
            return <article id={`process-slide-${index + 1}`} className="process-slide" key={step.title} aria-label={step.title}>
              <span className="process-slide-icon" aria-hidden="true"><Icon strokeWidth={1.35}/></span>
              <div className="process-slide-copy">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>;
          })}
        </div>
        <div className="process-slide-controls">
          <p className="process-slide-status" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">{steps[active]?.title}</p>
          <div className="process-slide-buttons">
            <button type="button" className="process-autoplay" aria-label={!allowed || paused ? 'Play process slides' : 'Pause process slides'} disabled={!allowed} title={!allowed ? 'Automatic motion is disabled by your reduced-motion preference' : undefined} onClick={() => setPaused(value => !value)}>{paused || !allowed ? <Play size={19} aria-hidden="true"/> : <Pause size={19} aria-hidden="true"/>}</button>
            <a href={`#process-slide-${Math.max(0,active-1)+1}`} aria-label="Previous process step" aria-disabled={active === 0} onClick={event => { event.preventDefault(); go(active - 1); }}><ChevronLeft size={22} aria-hidden="true"/></a>
            <a href={`#process-slide-${Math.min(lastStep,active+1)+1}`} aria-label="Next process step" aria-disabled={active === lastStep} onClick={event => { event.preventDefault(); go(active + 1); }}><ChevronRight size={22} aria-hidden="true"/></a>
          </div>
        </div>
        <div className="process-slide-progress" aria-hidden="true"><span key={active}/></div>
      </div>
    </div>
  );
}
