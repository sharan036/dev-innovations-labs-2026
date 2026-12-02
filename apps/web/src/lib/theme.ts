export type Theme = 'light' | 'dark';
export const themeStorageKey = 'dil-theme';

export function resolveTheme(stored: unknown): Theme {
  return stored === 'light' ? 'light' : 'dark';
}

// Static, first-party script: run before paint, without interpolating user-provided values.
export const themeBootstrap = `(()=>{let saved;try{saved=localStorage.getItem('${themeStorageKey}')}catch{};document.documentElement.dataset.theme=saved==='light'?'light':'dark'})();`;
