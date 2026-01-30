'use client';

import { createContext, useEffect, useState, ReactNode, useContext } from 'react';
import { FirebaseClientProvider } from '@/firebase/client-provider';

type Theme = 'light' | 'dark';
const ThemeContext = createContext({
  theme: 'light' as Theme,
  toggle: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export default function Providers({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    // load saved preference or system
    const saved = typeof window !== 'undefined' && localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (saved === 'dark' || (!saved && prefersDark)) {
        setTheme('dark');
        document.documentElement.classList.add('dark');
        document.documentElement.style.colorScheme = 'dark';

    } else {
        setTheme('light');
        document.documentElement.classList.remove('dark');
        document.documentElement.style.colorScheme = 'light';
    }
  }, []);

  function toggle() {
    setTheme((t) => {
      const next = t === 'light' ? 'dark' : 'light';
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.style.colorScheme = 'dark';
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.style.colorScheme = 'light';
        localStorage.setItem('theme', 'light');
      }
      return next;
    });
  }

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      <FirebaseClientProvider>{children}</FirebaseClientProvider>
    </ThemeContext.Provider>
  );
}
