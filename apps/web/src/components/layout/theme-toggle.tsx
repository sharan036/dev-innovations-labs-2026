'use client';

import { useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { chooseTheme, useTheme, watchThemePreferences } from '@/lib/theme-store';

export function ThemePreferenceSync() {
  useEffect(watchThemePreferences, []);
  return null;
}

export function ThemeToggle() {
  const theme = useTheme();
  const light = theme === 'light';

  return (
    <button className="theme-toggle" type="button" aria-label="Light mode" aria-pressed={light}
      title={light ? 'Switch to dark mode' : 'Switch to light mode'}
      onClick={() => chooseTheme(light ? 'dark' : 'light')}>
      {light ? <Moon size={19} aria-hidden="true"/> : <Sun size={21} aria-hidden="true"/>}
    </button>
  );
}
