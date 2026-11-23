import type { Settings } from '@/types/settings';

export const DEFAULT_GOAL_KM = 5;
export const DEFAULT_SOUND_INTERVAL_KM = 1;
export const WEEKLY_GOAL_KM = 20;

export const GOAL_OPTIONS_KM = [3, 5, 10, 15, 21];
export const SOUND_INTERVAL_OPTIONS_KM = [0.5, 1, 2, 5];

// A API do professor aceita cadastro sem CEP? (ponto em aberto nº 1 da arquitetura)
export const DEFAULT_CEP = '';

export const DEFAULT_SETTINGS: Settings = {
  goal: DEFAULT_GOAL_KM,
  soundInterval: DEFAULT_SOUND_INTERVAL_KM,
  sound: true,
  vibration: true,
  theme: 'dark',
  units: 'km',
};
