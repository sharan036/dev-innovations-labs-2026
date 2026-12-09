'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Pause, Play } from 'lucide-react';
import styles from './hero-motion.module.css';

const heroVideo = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260823_050407_500d0339-ab28-41c1-9688-132a74a3b5aa.mp4';

function subscribeMotion(callback: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}

function motionSnapshot() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function serverMotionSnapshot() { return false; }

export function HeroMotion() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const systemMotion = useSyncExternalStore(subscribeMotion, motionSnapshot, serverMotionSnapshot);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const running = choice ?? systemMotion;
  const source = !failed && (running || ready) ? heroVideo : undefined;

  useEffect(() => {
    const video = videoRef.current;
    const stage = stageRef.current;
    if (!video || !stage || !source) return;
    if (!running) {
      video.pause();
      return;
    }

    let inView = true;
    let disposed = false;
    const attempt = () => {
      if (disposed || document.hidden || !inView || video.error || !video.paused) return;
      video.muted = true;
      void video.play().catch(() => {});
    };
    const update = () => {
      if (document.hidden || !inView) video.pause();
      else attempt();
    };
    const observer = new IntersectionObserver(entries => {
      inView = entries.some(entry => entry.isIntersecting);
      update();
    });
    observer.observe(stage);
    attempt();
    const retry = window.setInterval(attempt, 1000);
    document.addEventListener('visibilitychange', update);
    document.addEventListener('click', attempt, { once: true });
    document.addEventListener('touchstart', attempt, { once: true, passive: true });
    return () => {
      disposed = true;
      observer.disconnect();
      window.clearInterval(retry);
      document.removeEventListener('visibilitychange', update);
      document.removeEventListener('click', attempt);
      document.removeEventListener('touchstart', attempt);
      video.pause();
    };
  }, [running, source]);

  return (
    <div ref={stageRef} className={`innovation-scene ${styles.stage}`} data-hero-motion data-renderer={ready && !failed ? 'video' : 'poster'} data-motion={running && !failed ? 'running' : 'paused'}>
      <div className="scene-glow" aria-hidden="true"/>
      <div className={styles.fallback} hidden={ready && !failed} aria-hidden="true">
        <div className="scene-fallback-dock"/>
        <div className="scene-fallback"><div className="scene-fallback-art"/></div>
      </div>
      <div className={styles.frame} aria-hidden="true">
        <video ref={videoRef} className={styles.video} src={source} muted loop playsInline preload={source ? 'auto' : 'none'} tabIndex={-1} onPlaying={() => setReady(true)} onError={() => { if (source) { setFailed(true); setReady(false); } }} />
      </div>
      <div className={styles.controls}>
        <button type="button" aria-label={failed ? 'Retry motion' : running ? 'Pause motion' : 'Play motion'} onClick={() => {
          if (failed) { setFailed(false); setChoice(true); }
          else setChoice(!running);
        }}>
          {running && !failed ? <Pause size={18} aria-hidden="true"/> : <Play size={18} aria-hidden="true"/>}
          <span>{failed ? 'Retry motion' : running ? 'Pause motion' : 'Play motion'}</span>
        </button>
      </div>
    </div>
  );
}
