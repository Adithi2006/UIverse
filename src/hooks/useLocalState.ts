import { useEffect, useState } from 'react';

/**
 * Persists lightweight customization state in localStorage safely.
 * Falls back cleanly in private/restricted browsers without throwing.
 */
export function useLocalState<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved) {
        return { ...initialValue, ...JSON.parse(saved) } as T;
      }
    } catch {
      // Ignore storage read errors
    }
    return initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Ignore quota/storage write errors
    }
  }, [key, state]);

  return [state, setState] as const;
}

/** Converts a #rrggbb hex color string into "r, g, b" numeric string for rgba(). */
export function hexToRgbString(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '139, 92, 246';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return '139, 92, 246';
  return `${r}, ${g}, ${b}`;
}
