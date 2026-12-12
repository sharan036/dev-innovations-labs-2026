/** Two synchronized decoders; crossfade the matching first/last poses. */
const end = 4;
const overlap = .2;
const rate = 1.04;

export function createLoopPair(videos: readonly [HTMLVideoElement, HTMLVideoElement], url: string, visible: boolean) {
  let active: 0 | 1 = 0;
  let fading = false;
  let loaded = false;
  const lastAttempt = new WeakMap<HTMLVideoElement, number>();
  const play = (video: HTMLVideoElement, now: number) => {
    if (video.error || !video.paused || now - (lastAttempt.get(video) ?? -1000) < 1000) return;
    lastAttempt.set(video, now);
    video.muted = true;
    void video.play().catch(() => {});
  };
  function load() {
    if (loaded) return;
    loaded = true;
    for (const video of videos) { video.preload = 'auto'; video.src = url; }
  }
  function pause() { videos.forEach(video => video.pause()); }
  function tick(now: number) {
    load();
    const a = videos[active];
    const b = videos[active === 0 ? 1 : 0];
    if (a.error || b.error) { pause(); videos.forEach(video => { video.style.opacity = '0'; }); return undefined; }
    for (const video of videos) if (video.playbackRate !== rate) video.playbackRate = rate;
    if (!a.ended) play(a, now);
    if (!fading && (a.currentTime >= end || a.ended)) {
      if (b.readyState >= 1) b.currentTime = 0;
      fading = true;
    }
    if (fading) play(b, now);
    const w = fading && b.readyState >= 2 ? Math.min(1, b.currentTime / overlap) : 0;
    if (visible) {
      a.style.opacity = a.readyState >= 2 ? '1' : '0';
      a.style.zIndex = '1';
      b.style.opacity = String(w);
      b.style.zIndex = '2';
    }
    if (fading && w >= 1) {
      a.pause();
      a.currentTime = 0;
      active = active === 0 ? 1 : 0;
      fading = false;
    }
    return a.readyState >= 2 ? { a, b: w > 0 ? b : a, w } : undefined;
  }
  function dispose() {
    pause();
    for (const video of videos) {
      video.removeAttribute('src');
      video.preload = 'none';
      video.style.removeProperty('opacity');
      video.style.removeProperty('z-index');
      video.load();
    }
  }
  return { tick, pause, dispose };
}
