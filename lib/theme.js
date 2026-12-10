'use client';
import { useEffect, useState } from 'react';

// Two looks for the same content: 'dark' (rainy night train) and 'light' (green countryside).
// The choice lives on <html data-theme> and in localStorage.
export const getTheme = () => (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

export function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch { /* private mode */ }
  window.dispatchEvent(new CustomEvent('theme:change', { detail: theme }));
}

export function useTheme() {
  const [theme, set] = useState('dark');
  useEffect(() => {
    set(getTheme());
    const on = (e) => set(e.detail);
    window.addEventListener('theme:change', on);
    return () => window.removeEventListener('theme:change', on);
  }, []);
  return theme;
}
