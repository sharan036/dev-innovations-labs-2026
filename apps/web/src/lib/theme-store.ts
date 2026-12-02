'use client';

import { useSyncExternalStore } from 'react';
import { resolveTheme, themeMediaQuery, themeStorageKey, type Theme } from './theme';

let sessionChoice: Theme | null = null;

function readSavedTheme() {
  try { return window.localStorage.getItem(themeStorageKey); }
  catch { return null; }
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

function syncTheme() {
  applyTheme(resolveTheme(sessionChoice ?? readSavedTheme(), window.matchMedia?.(themeMediaQuery).matches));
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

/** Follow OS changes before any manual selection; synchronize manual changes across tabs. */
export function watchThemePreferences() {
  const media = window.matchMedia?.(themeMediaQuery);
  const storageChange = (event: StorageEvent) => {
    if (event.key !== themeStorageKey && event.key !== null) return;
    sessionChoice = null;
    syncTheme();
  };
  media?.addEventListener('change', syncTheme);
  window.addEventListener('storage', storageChange);
  syncTheme();
  return () => {
    media?.removeEventListener('change', syncTheme);
    window.removeEventListener('storage', storageChange);
  };
}
