export type Theme = 'light' | 'dark';
export const themeStorageKey = 'dil-theme';
export const themeMediaQuery = '(prefers-color-scheme: light)';

export function resolveTheme(stored: unknown, prefersLight?: boolean): Theme {
  if (stored === 'light' || stored === 'dark') return stored;
  return prefersLight ? 'light' : 'dark';
}

// Static, first-party script: run before paint, never interpolate user-provided values.
export const themeBootstrap = `(()=>{let saved;try{saved=localStorage.getItem('${themeStorageKey}')}catch{};document.documentElement.dataset.theme=saved==='light'||saved==='dark'?saved:window.matchMedia?.('${themeMediaQuery}').matches?'light':'dark'})();`;
