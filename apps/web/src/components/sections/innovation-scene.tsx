'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, RotateCw } from 'lucide-react';
import { useTheme } from '@/lib/theme-store';
import type { Theme } from '@/lib/theme';

/** Progressive enhancement: all copy, navigation, and the vector illustration are SSR-safe. */
export function InnovationScene() {
  const theme = useTheme();
  // The original artwork is available immediately; GPU rendering is opt-in.
  const [running, setRunning] = useState(false);
  const [enhance, setEnhance] = useState(false);
  const [loadState, setLoadState] = useState<'idle' | 'loading' | 'ready' | 'fallback'>('idle');
  const [angle, setAngle] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasHost = useRef<HTMLDivElement>(null);
  const state = useRef<{ angle: number; running: boolean; theme: Theme }>({ angle: 0, running: false, theme });
  const refresh = useRef<(() => void) | undefined>(undefined);

  useEffect(() => { state.current = { angle, running, theme }; refresh.current?.(); }, [angle, running, theme]);

  useEffect(() => {
    const stage = stageRef.current;
    const host = canvasHost.current;
    if (!stage || !host || !enhance) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    // Only load Three.js in response to the visitor choosing Play motion.
    void import('./particle-renderer').then(({ mountParticleCore }) => {
      if (disposed) return;
      const renderer = mountParticleCore(host, stage, () => state.current);
      cleanup = renderer.dispose;
      refresh.current = renderer.refresh;
      refresh.current();
      setLoadState(stage.dataset.renderer === 'webgl' ? 'ready' : 'fallback');
    }).catch(() => { if (!disposed) { stage.dataset.renderer = 'fallback'; setLoadState('fallback'); } });
    return () => { disposed = true; refresh.current = undefined; cleanup?.(); };
  }, [enhance]);

  return (
    <div className="innovation-scene" ref={stageRef} data-renderer="fallback" data-motion={running ? 'running' : 'paused'}>
      <div className="scene-glow" aria-hidden="true"/>
      <div className="scene-fallback-dock" aria-hidden="true"/><div className="scene-fallback" aria-hidden="true"><div className="scene-fallback-art" style={{ transform: `rotate(${angle * 12}deg)` }}/></div>
      <div className="scene-canvas" ref={canvasHost} aria-hidden="true"/>
      <div className="scene-inspection" aria-hidden="true"><span className="scene-cross">+</span><span>INNOVATION CORE</span><span className="scene-inspection-muted">Connected by design</span></div>
      <div className="scene-console">
        <span className="scene-console-label">Explore the core</span>
        <div className="scene-load-status" role="status" aria-live="polite">
          {loadState === 'loading' && <span className="scene-loading"><span className="loading-skeleton" aria-hidden="true"/>Loading 3D illustration…</span>}
          {loadState === 'fallback' && <span>Using the lightweight illustration.</span>}
          {loadState === 'ready' && <span className="sr-only">3D illustration ready.</span>}
        </div>
        <div className="scene-controls" role="group" aria-label="Interactive illustration controls">
          <button aria-label="Rotate illustration left" title="Rotate left" type="button" onClick={() => setAngle(value => value - 1)}><RotateCcw size={18} aria-hidden="true"/></button>
          <button aria-label="Rotate illustration right" title="Rotate right" type="button" onClick={() => setAngle(value => value + 1)}><RotateCw size={18} aria-hidden="true"/></button>
          <button aria-label={running ? 'Pause motion' : 'Play motion'} title={running ? 'Pause motion' : 'Play motion'} type="button" onClick={() => { if (!running && !enhance) { setLoadState('loading'); setEnhance(true); } setRunning(!running); }}>{running ? <Pause size={18} aria-hidden="true"/> : <Play size={18} aria-hidden="true"/>}</button>
        </div>
      </div>
    </div>
  );
}
