'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { Pause, Play } from 'lucide-react';
import { velvetAssets } from './velvet-assets';
import { createLoopPair } from './velvet-loop';
import { createVelvetIconRenderer } from './velvet-icon-renderer';

function subscribe(callback: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change',callback);
  return () => query.removeEventListener('change',callback);
}
function preference() { return !window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
function serverPreference() { return false; }

function pair(element: HTMLElement, url: string, visible: boolean) {
  const videos = element.querySelectorAll<HTMLVideoElement>('video[data-velvet-video]');
  const first = videos[0], second = videos[1];
  return first && second ? createLoopPair([first,second],url,visible) : undefined;
}

const titleSteps = [13,63,69,66,57,47,40,32,26,22,17,13,10,7,5,3,1];
const cardSteps = [87,71,61,51,42,34,28,21,17,13,9,6,5,2,1];
function positions(steps: readonly number[], from: number, axis: 'X' | 'Y') {
  const total = steps.reduce((sum,step)=>sum+step,0);
  let distance = 0;
  return [0,...steps.map(step => (distance+=step)/total)].map(p => ({ transform: `translate${axis}(${from*(1-p)}px)` }));
}

export function VelvetMotion() {
  const allowed = useSyncExternalStore(subscribe,preference,serverPreference);
  const [choice,setChoice] = useState<boolean | null>(null);
  const running = allowed && (choice ?? true);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.velvet-home');
    if (!root) return;
    root.dataset.velvetMotion = running ? 'on' : 'off';
    if (!running || !('IntersectionObserver' in window)) return;
    const hero = root.querySelector<HTMLElement>('[data-velvet-hero]');
    const icons = root.querySelector<HTMLElement>('[data-velvet-icons]');
    const heroPair = hero ? pair(hero,velvetAssets.hero,true) : undefined;
    const iconPair = icons ? pair(icons,velvetAssets.icons,false) : undefined;
    const canvases = Array.from(root.querySelectorAll<HTMLCanvasElement>('canvas[data-velvet-crop]'));
    const visible = new Set<Element>();
    const animations = new Set<Animation>();
    let renderer: ReturnType<typeof createVelvetIconRenderer>;
    let unavailable = false;
    let frame = 0, lastDraw = 0;

    function clearIcons() { canvases.forEach(canvas => delete canvas.dataset.live); }
    function tick(now: number) {
      frame = 0;
      if (document.hidden) return;
      if (hero && visible.has(hero)) heroPair?.tick(now); else heroPair?.pause();
      const targets = canvases.filter(canvas => visible.has(canvas));
      if (targets.length && !unavailable) {
        if (!renderer) {
          renderer = createVelvetIconRenderer();
          if (!renderer) unavailable = true;
        }
        if (renderer) {
          const current = iconPair?.tick(now);
          if (current && now-lastDraw >= 1000/24) {
            lastDraw = now;
            if (!renderer.draw(current,targets)) { unavailable = true; clearIcons(); iconPair?.pause(); renderer.dispose(); renderer = undefined; }
          }
        }
      } else iconPair?.pause();
      if ((hero && visible.has(hero)) || (targets.length && !unavailable)) frame = requestAnimationFrame(tick);
    }
    function schedule() {
      if (document.hidden) { heroPair?.pause(); iconPair?.pause(); cancelAnimationFrame(frame); frame=0; return; }
      if (!frame) frame=requestAnimationFrame(tick);
    }
    const mediaObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target); else visible.delete(entry.target);
      }
      schedule();
    }, { rootMargin: '50px' });
    if (hero) mediaObserver.observe(hero);
    canvases.forEach(canvas => mediaObserver.observe(canvas));
    const narrow = window.matchMedia('(max-width: 820px)').matches;
    const animate = (element: HTMLElement, keyframes: Keyframe[], duration: number, delay: number) => {
      if (!element.animate || element.dataset.velvetEntered) return;
      element.dataset.velvetEntered = 'true';
      const animation = element.animate(keyframes,{ duration,delay,easing:'linear',fill:'backwards' });
      animations.add(animation);
      animation.onfinish = () => { animations.delete(animation); animation.cancel(); };
    };
    // Only animate once when the content enters. It is visible even without JS.
    const entrances = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element=entry.target as HTMLElement;
        const card=element.hasAttribute('data-velvet-card');
        const title=element.hasAttribute('data-velvet-title');
        const distance=card ? Math.min(448,window.innerWidth*.31) : Math.min(491,window.innerWidth*.34);
        const index=card ? Array.from(element.parentElement?.children ?? []).indexOf(element) : 0;
        if (card) animate(element,positions(cardSteps,narrow ? distance*1.2 : distance,'Y'),550,narrow ? 0 : (index%3)*333);
        else if (title) animate(element,positions(titleSteps,-distance,'X'),530,element.closest('.velvet-services') && !narrow ? 270 : 0);
        else animate(element,[{opacity:.35},{opacity:1}],650,element.tagName==='A' ? 450 : 330);
        entrances.unobserve(element);
      }
    }, { threshold: .08 });
    root.querySelectorAll<HTMLElement>('[data-velvet-title],[data-velvet-card],[data-velvet-fade]').forEach(element=>entrances.observe(element));
    document.addEventListener('visibilitychange',schedule);
    return () => {
      mediaObserver.disconnect(); entrances.disconnect(); cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange',schedule);
      animations.forEach(animation=>animation.cancel());
      heroPair?.dispose(); iconPair?.dispose(); renderer?.dispose(); clearIcons();
      root.dataset.velvetMotion='off';
    };
  },[running]);

  return <div className="velvet-motion-control" role="group" aria-label="Decorative motion">
    <span>Motion</span>
    <button type="button" aria-pressed={running} disabled={!allowed} onClick={()=>setChoice(!running)} aria-label={running ? 'Pause motion' : 'Play motion'}>
      {running ? <Pause size={15} aria-hidden="true"/> : <Play size={15} aria-hidden="true"/>}
      {running ? 'On' : 'Off'}
    </button>
  </div>;
}
