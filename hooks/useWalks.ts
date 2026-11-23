import type { Walk, WalkSummary } from '@/types/walk';
import * as walksStorage from '@/integration/storage/walks';
import { sortByDateDesc } from '@/utils/walks';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';

/** Lista as caminhadas do usuário (guardadas no aparelho) e atualiza ao voltar para a tela. */
export function useWalks({ autoLoad = true }: { autoLoad?: boolean } = {}) {
  const { user } = useAuth();
  const [walks, setWalks] = useState<WalkSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!user) return;
    setError(null);
    try {
      setWalks(sortByDateDesc(await walksStorage.getWalks(user.id)));
    } catch {
      setError('Não foi possível carregar as caminhadas.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      if (autoLoad) refresh();
      else setLoading(false);
    }, [autoLoad, refresh]),
  );

  const save = useCallback(
    async (walk: Walk) => {
      if (user) await walksStorage.saveWalk(user.id, walk);
    },
    [user],
  );

  return { walks, loading, error, refresh, save };
}

/** Busca uma caminhada com o percurso. */
export function useWalk(id: string | undefined) {
  const { user } = useAuth();
  const [walk, setWalk] = useState<Walk | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id || !user) return;
    setLoading(true);
    setError(null);
    try {
      const found = await walksStorage.getWalk(user.id, id);
      setWalk(found);
      if (!found) setError('Caminhada não encontrada.');
    } catch {
      setWalk(null);
      setError('Não foi possível carregar a caminhada.');
    } finally {
      setLoading(false);
    }
  }, [id, user]);

  useEffect(() => {
    load();
  }, [load]);

  const remove = useCallback(async () => {
    if (id && user) await walksStorage.deleteWalk(user.id, id);
  }, [id, user]);

  return { walk, loading, error, reload: load, remove };
}
