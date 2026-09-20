'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  }, []);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable: the choice simply lasts for this visit */
    }
    setTheme(next);
  }

  const label = theme === 'dark' ? 'Switch to light theme' : theme === 'light' ? 'Switch to dark theme' : 'Toggle color theme';

  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={label} title={label}>
      <Sun size={18} className="theme-icon theme-icon--sun" aria-hidden="true" />
      <Moon size={18} className="theme-icon theme-icon--moon" aria-hidden="true" />
    </button>
  );
}
