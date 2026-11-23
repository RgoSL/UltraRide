import type { Walk, WalkSummary } from '@/types/walk';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import AsyncStorage from '@react-native-async-storage/async-storage';

// As caminhadas ficam só no aparelho, uma lista por usuário (outro usuário no mesmo aparelho não as vê).
const keyFor = (userId: string) => `${STORAGE_KEYS.walks}:${userId}`;

async function readAll(userId: string): Promise<Walk[]> {
  try {
    const raw = await AsyncStorage.getItem(keyFor(userId));
    return raw ? (JSON.parse(raw) as Walk[]) : [];
  } catch {
    return [];
  }
}

const writeAll = (userId: string, walks: Walk[]) =>
  AsyncStorage.setItem(keyFor(userId), JSON.stringify(walks));

/** Lista sem o percurso (leve para as telas de histórico e dashboard). */
export async function getWalks(userId: string): Promise<WalkSummary[]> {
  return (await readAll(userId)).map((w) => ({
    id: w.id,
    date: w.date,
    distance: w.distance,
    duration: w.duration,
    pace: w.pace,
    goal: w.goal,
    goalReached: w.goalReached,
  }));
}

/** Uma caminhada com o percurso. */
export async function getWalk(userId: string, id: string): Promise<Walk | null> {
  return (await readAll(userId)).find((w) => w.id === id) ?? null;
}

/** Salva (ou substitui, se o id já existir). */
export async function saveWalk(userId: string, walk: Walk): Promise<void> {
  const walks = (await readAll(userId)).filter((w) => w.id !== walk.id);
  walks.push(walk);
  await writeAll(userId, walks);
}

export async function deleteWalk(userId: string, id: string): Promise<void> {
  await writeAll(userId, (await readAll(userId)).filter((w) => w.id !== id));
}
