import { useCallback, useEffect, useSyncExternalStore } from 'react';

export type Theme = 'system' | 'light' | 'dark';
/** Same key and plain-string format as the pre-paint script in index.html. */
const KEY = 'hommik.theme';
const ORDER: Theme[] = ['system', 'light', 'dark'];

function readTheme(): Theme {
  try {
    const raw = window.localStorage.getItem(KEY);
    return ORDER.find((theme) => theme === raw) ?? 'system';
  } catch {
    return 'system';
  }
}

// One shared value, so the header toggle and the display settings always agree.
let current: Theme = readTheme();
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function setTheme(next: Theme): void {
  current = next;
  try {
    window.localStorage.setItem(KEY, next);
  } catch {
    // Unavailable storage only means the choice is not remembered.
  }
  listeners.forEach((listener) => listener());
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, () => current);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && media.matches);
      document.documentElement.classList.toggle('dark', dark);
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [theme]);

  const cycle = useCallback(() => setTheme(ORDER[(ORDER.indexOf(current) + 1) % ORDER.length] ?? 'system'), []);

  return { theme, cycle, setTheme };
}

/** Whether the page is drawn dark right now (the setting resolved against the system). */
export function useResolvedDark(): boolean {
  return useSyncExternalStore(
    (listener) => {
      const observer = new MutationObserver(listener);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      return () => observer.disconnect();
    },
    () => document.documentElement.classList.contains('dark'),
  );
}
