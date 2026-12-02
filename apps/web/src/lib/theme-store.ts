'use client';

import { useSyncExternalStore } from 'react';
import { resolveTheme, themeStorageKey, type Theme } from './theme';

let sessionChoice: Theme | null = null;

function readSavedTheme() {
  try { return window.localStorage.getItem(themeStorageKey); }
  catch { return null; }
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

function syncTheme() {
  applyTheme(resolveTheme(sessionChoice ?? readSavedTheme()));
}

/** The root attribute is the single client-side source of truth, also used by CSS. */
function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

function getTheme(): Theme {
  return resolveTheme(document.documentElement.dataset.theme);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribeTheme, getTheme, () => 'dark');
}

export function chooseTheme(theme: Theme) {
  sessionChoice = theme;
  try { window.localStorage.setItem(themeStorageKey, theme); } catch { /* Keep this session usable. */ }
  applyTheme(theme);
}

/** Keep the original dark default and synchronize explicit changes across tabs. */
export function watchThemePreferences() {
  const storageChange = (event: StorageEvent) => {
    if (event.key !== themeStorageKey && event.key !== null) return;
    sessionChoice = null;
    syncTheme();
  };
  window.addEventListener('storage', storageChange);
  syncTheme();
  return () => {
    window.removeEventListener('storage', storageChange);
  };
}
