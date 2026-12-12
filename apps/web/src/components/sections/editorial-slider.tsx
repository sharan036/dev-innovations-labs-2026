'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { adjacentStop, closestStop, sliderStops } from './slider-model';

type SliderState = Readonly<{ stops: readonly number[]; active: number; first: number; last: number; total: number; canPrevious: boolean; canNext: boolean }>;
const initial: SliderState = { stops: [0], active: 0, first: 0, last: 0, total: 0, canPrevious: false, canNext: false };

export function EditorialSlider({ label, className, children }: Readonly<{ label: string; className: string; children: ReactNode }>) {
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<SliderState>(initial);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    let frame = 0;
    function measure() {
      frame = 0;
      if (!node) return;
      const cards = Array.from(node.children) as HTMLElement[];
      const left = node.getBoundingClientRect().left + node.clientLeft;
      const offsets = cards.map(card => card.getBoundingClientRect().left - left + node.scrollLeft);
      const max = Math.max(0, node.scrollWidth - node.clientWidth);
      const pageSize = Number.parseInt(getComputedStyle(node).getPropertyValue('--dil-visible'), 10) || 1;
      const stops = sliderStops(offsets, pageSize, max);
      const position = Math.max(0, Math.min(max, node.scrollLeft));
      const visible = cards.map((card, i) => ({ i, start: offsets[i] ?? 0, end: (offsets[i] ?? 0) + card.offsetWidth }))
        .filter(card => card.end > position + 2 && card.start < position + node.clientWidth - 2);
      const next = { stops, active: closestStop(stops, position), first: (visible[0]?.i ?? 0) + 1, last: (visible.at(-1)?.i ?? 0) + 1, total: cards.length, canPrevious: adjacentStop(stops, position, -1) !== undefined, canNext: adjacentStop(stops, position, 1) !== undefined };
      setState(old => old.active === next.active && old.first === next.first && old.last === next.last && old.total === next.total && old.canPrevious === next.canPrevious && old.canNext === next.canNext && old.stops.length === next.stops.length && old.stops.every((offset,i) => Math.abs(offset - (next.stops[i] ?? 0)) < .5) ? old : next);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(measure); }
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(schedule);
    observer?.observe(node);
    node.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      node.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  function go(index: number) {
    const node = track.current;
    const offset = state.stops[index];
    if (!node || offset === undefined) return;
    node.scrollTo({ left: offset, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  function move(direction: -1 | 1) {
    const index = adjacentStop(state.stops, track.current?.scrollLeft ?? 0, direction);
    if (index !== undefined) go(index);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (!['ArrowRight','ArrowLeft','Home','End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'ArrowRight') move(1);
    else if (event.key === 'ArrowLeft') move(-1);
    else go(event.key === 'Home' ? 0 : state.stops.length - 1);
  }

  return <div className="dil-slider" aria-label={label} data-slider-ready={state.total > 0}>
    <div className="dil-slider-controls">
      <p className="dil-slider-range" aria-live="polite" aria-atomic="true">{state.total ? <>{state.first}–{state.last} <span>/ {state.total}</span></> : "Scroll to explore"}</p>
      <div className="dil-slider-buttons" hidden={state.stops.length <= 1}>
        <button type="button" aria-label={`Previous ${label}`} aria-controls={id} aria-disabled={!state.canPrevious} onClick={() => move(-1)}><ChevronLeft size={20} aria-hidden="true"/></button>
        <button type="button" aria-label={`Next ${label}`} aria-controls={id} aria-disabled={!state.canNext} onClick={() => move(1)}><ChevronRight size={20} aria-hidden="true"/></button>
      </div>
    </div>
    <div ref={track} id={id} className={`${className} dil-slider-track`} role="region" aria-label={`${label} slider`} tabIndex={0} onKeyDown={onKeyDown}>
      {children}
    </div>
    <div className="dil-slider-pagination" hidden={state.stops.length <= 1} role="group" aria-label={`${label} pages`}>
      {state.stops.map((_, i) => <button key={i} type="button" aria-label={`Go to ${label} page ${i+1}`} aria-current={state.active === i ? 'true' : undefined} aria-controls={id} onClick={() => go(i)}><span/></button>)}
    </div>
  </div>;
}
