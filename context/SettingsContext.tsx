import type { Settings } from '@/types/settings';
import { DEFAULT_SETTINGS } from '@/constants/defaults';
import { storage } from '@/integration/storage';
import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

type SettingsContextValue = {
  settings: Settings;
  loading: boolean;
  /** Salva automaticamente a cada alteração. */
  update: (changes: Partial<Settings>) => void;
};

export const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    storage
      .getSettings()
      .then(setSettings)
      .finally(() => setLoading(false));
  }, []);

  const update = useCallback((changes: Partial<Settings>) => {
    setSettings((current) => {
      const next = { ...current, ...changes };
      storage.setSettings(next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ settings, loading, update }), [settings, loading, update]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}
