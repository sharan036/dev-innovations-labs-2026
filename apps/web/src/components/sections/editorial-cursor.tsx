'use client';

import { useEffect, useRef } from 'react';

/** Decorative ring follows the native cursor, never replaces it or intercepts input. */
export function EditorialCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0, x = 0, y = 0, tx = 0, ty = 0;
    let shown = false;
    function hide() {
      shown = false;
      cancelAnimationFrame(frame);
      frame = 0;
      if (node) { node.dataset.visible = 'false'; node.dataset.interactive = 'false'; node.dataset.pressed = 'false'; }
    }
    function draw() {
      frame = 0;
      if (!shown || !node) return;
      x += (tx - x) * .28;
      y += (ty - y) * .28;
      if (Math.abs(tx-x) + Math.abs(ty-y) < .5) { x = tx; y = ty; }
      node.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (x !== tx || y !== ty) frame = requestAnimationFrame(draw);
    }
    function move(event: PointerEvent) {
      if (!media.matches || document.hidden || event.pointerType !== 'mouse' || !node) { hide(); return; }
      const target = event.target instanceof Element ? event.target : null;
      if (!target || target.closest('input, textarea, select, label, [contenteditable="true"], iframe')) { hide(); return; }
      tx = event.clientX; ty = event.clientY;
      if (!shown) { x = tx; y = ty; shown = true; }
      node.dataset.visible = 'true';
      node.dataset.interactive = String(Boolean(target.closest('a[href], button:not(:disabled), [role="button"]')));
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function down(event: PointerEvent) { if (shown && node && event.pointerType === 'mouse') node.dataset.pressed = 'true'; }
    function up() { if (node) node.dataset.pressed = 'false'; }
    function focus(event: FocusEvent) {
      if (event.target instanceof Element && event.target.matches(':focus-visible, input, textarea, select, [contenteditable="true"]')) hide();
    }
    function out(event: PointerEvent) { if (!event.relatedTarget) hide(); }
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerdown', down, { passive: true });
    document.addEventListener('pointerup', up, { passive: true });
    document.addEventListener('pointercancel', hide);
    document.addEventListener('pointerout', out);
    document.addEventListener('keydown', hide);
    document.addEventListener('focusin', focus);
    document.addEventListener('visibilitychange', hide);
    window.addEventListener('blur', hide);
    media.addEventListener('change', hide);
    return () => {
      hide();
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerdown', down);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('pointercancel', hide);
      document.removeEventListener('pointerout', out);
      document.removeEventListener('keydown', hide);
      document.removeEventListener('focusin', focus);
      document.removeEventListener('visibilitychange', hide);
      window.removeEventListener('blur', hide);
      media.removeEventListener('change', hide);
    };
  }, []);
  return <div ref={ref} className="dil-cursor" aria-hidden="true" data-visible="false" data-interactive="false" data-pressed="false"><span/></div>;
}
