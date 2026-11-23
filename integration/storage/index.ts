import type { Settings } from '@/types/settings';
import type { User } from '@/types/user';
import { DEFAULT_SETTINGS } from '@/constants/defaults';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import AsyncStorage from '@react-native-async-storage/async-storage';

async function readJson<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export const storage = {
  getUser: () => readJson<User>(STORAGE_KEYS.user),
  setUser: (user: User) => AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user)),

  async getSettings(): Promise<Settings> {
    const saved = await readJson<Partial<Settings>>(STORAGE_KEYS.settings);
    return { ...DEFAULT_SETTINGS, ...saved };
  },
  setSettings: (settings: Settings) =>
    AsyncStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings)),

  /** Encerra a sessão (as configurações e as caminhadas ficam no aparelho). */
  clearSession: () => AsyncStorage.removeItem(STORAGE_KEYS.user),
};
