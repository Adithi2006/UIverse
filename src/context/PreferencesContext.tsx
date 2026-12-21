import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { PlaygroundToolSlug } from '../playground/toolsMeta';

export type MotionPreference = 'system' | 'reduced' | 'full';

export interface SavedPlaygroundPreset {
  id: string;
  name: string;
  toolSlug: PlaygroundToolSlug;
  data: Record<string, unknown>;
  createdAt: number;
  updatedAt: number;
}

export interface RecentToolEntry {
  slug: PlaygroundToolSlug;
  visitedAt: number;
}

interface StoredPreferences {
  motion: MotionPreference;
  ambientGlow: boolean;
  recentTools: RecentToolEntry[];
  savedPresets: SavedPlaygroundPreset[];
}

const STORAGE_KEY = 'uiverse-preferences-v1';

const DEFAULT_PREFERENCES: StoredPreferences = {
  motion: 'system',
  ambientGlow: true,
  recentTools: [],
  savedPresets: [],
};

function loadPreferences(): StoredPreferences {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<StoredPreferences>;
    return {
      motion:
        parsed.motion === 'reduced' || parsed.motion === 'full' || parsed.motion === 'system'
          ? parsed.motion
          : 'system',
      ambientGlow: typeof parsed.ambientGlow === 'boolean' ? parsed.ambientGlow : true,
      recentTools: Array.isArray(parsed.recentTools) ? parsed.recentTools.slice(0, 6) : [],
      savedPresets: Array.isArray(parsed.savedPresets) ? parsed.savedPresets : [],
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

interface PreferencesContextValue extends StoredPreferences {
  setMotion: (motion: MotionPreference) => void;
  setAmbientGlow: (enabled: boolean) => void;
  recordRecentTool: (slug: PlaygroundToolSlug) => void;
  savePreset: (name: string, toolSlug: PlaygroundToolSlug, data: Record<string, unknown>) => SavedPlaygroundPreset;
  renamePreset: (id: string, nextName: string) => void;
  deletePreset: (id: string) => void;
  resetPreferences: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<StoredPreferences>(() => loadPreferences());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage write errors (private mode / quota)
    }
  }, [prefs]);

  const setMotion = useCallback((motion: MotionPreference) => {
    setPrefs((prev) => ({ ...prev, motion }));
  }, []);

  const setAmbientGlow = useCallback((ambientGlow: boolean) => {
    setPrefs((prev) => ({ ...prev, ambientGlow }));
  }, []);

  const recordRecentTool = useCallback((slug: PlaygroundToolSlug) => {
    setPrefs((prev) => {
      const next = [
        { slug, visitedAt: Date.now() },
        ...prev.recentTools.filter((item) => item.slug !== slug),
      ].slice(0, 5);
      return { ...prev, recentTools: next };
    });
  }, []);

  const savePreset = useCallback(
    (name: string, toolSlug: PlaygroundToolSlug, data: Record<string, unknown>) => {
      const now = Date.now();
      const entry: SavedPlaygroundPreset = {
        id: `preset-${now}-${Math.random().toString(36).slice(2, 7)}`,
        name: name.trim().slice(0, 48) || 'Untitled Design',
        toolSlug,
        data,
        createdAt: now,
        updatedAt: now,
      };
      setPrefs((prev) => ({
        ...prev,
        savedPresets: [entry, ...prev.savedPresets].slice(0, 50),
      }));
      return entry;
    },
    []
  );

  const renamePreset = useCallback((id: string, nextName: string) => {
    const clean = nextName.trim().slice(0, 48);
    if (!clean) return;
    setPrefs((prev) => ({
      ...prev,
      savedPresets: prev.savedPresets.map((p) =>
        p.id === id ? { ...p, name: clean, updatedAt: Date.now() } : p
      ),
    }));
  }, []);

  const deletePreset = useCallback((id: string) => {
    setPrefs((prev) => ({
      ...prev,
      savedPresets: prev.savedPresets.filter((p) => p.id !== id),
    }));
  }, []);

  const resetPreferences = useCallback(() => {
    setPrefs(DEFAULT_PREFERENCES);
  }, []);

  return (
    <PreferencesContext.Provider
      value={{
        ...prefs,
        setMotion,
        setAmbientGlow,
        recordRecentTool,
        savePreset,
        renamePreset,
        deletePreset,
        resetPreferences,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return ctx;
}

/** Optional variant safe for components that may render outside the provider. */
export function useOptionalPreferences(): PreferencesContextValue | null {
  return useContext(PreferencesContext);
}
