import type { Walk } from '@/types/walk';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

type WalkSessionValue = {
  /** Há uma caminhada sendo registrada. */
  isActive: boolean;
  /** Caminhada finalizada, esperando o usuário salvar. */
  draft: Walk | null;
  start: () => void;
  finish: (walk: Walk) => void;
  /** Descarta a caminhada em andamento ou o rascunho. */
  reset: () => void;
};

const WalkSessionContext = createContext<WalkSessionValue | null>(null);

export function WalkSessionProvider({ children }: { children: ReactNode }) {
  const [isActive, setIsActive] = useState(false);
  const [draft, setDraft] = useState<Walk | null>(null);

  const start = useCallback(() => {
    setDraft(null);
    setIsActive(true);
  }, []);
  const finish = useCallback((walk: Walk) => {
    setIsActive(false);
    setDraft(walk);
  }, []);
  const reset = useCallback(() => {
    setIsActive(false);
    setDraft(null);
  }, []);

  const value = useMemo(
    () => ({ isActive, draft, start, finish, reset }),
    [isActive, draft, start, finish, reset],
  );
  return <WalkSessionContext.Provider value={value}>{children}</WalkSessionContext.Provider>;
}

export function useWalkSession() {
  const ctx = useContext(WalkSessionContext);
  if (!ctx) throw new Error('useWalkSession deve ser usado dentro de WalkSessionProvider');
  return ctx;
}
