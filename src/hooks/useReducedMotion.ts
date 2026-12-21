import { useEffect, useState } from 'react';
import { useOptionalPreferences } from '../context/PreferencesContext';

const QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Reactively tracks the user's `prefers-reduced-motion` OS preference combined
 * with any explicit UIverse preference override ('system' | 'reduced' | 'full').
 */
export function useReducedMotion(): boolean {
  const prefs = useOptionalPreferences();
  const [osReduced, setOsReduced] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(QUERY).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const onChange = (event: MediaQueryListEvent) => setOsReduced(event.matches);
    setOsReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (prefs?.motion === 'reduced') return true;
  if (prefs?.motion === 'full') return false;
  return osReduced;
}
