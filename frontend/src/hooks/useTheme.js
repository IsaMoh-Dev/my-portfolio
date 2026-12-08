import { useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';

/**
 * Light is the default theme (ibex.et style).
 * Dark is toggled by the sun/moon button and saved to localStorage.
 * The theme is applied via data-theme="dark" on <html> —
 * absence of the attribute means light.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return { theme, toggleTheme };
}
