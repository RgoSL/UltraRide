import type { Coordinate, WalkSummary } from '@/types/walk';
import { haversineKm } from '@/utils/distance';
import { startOfDay, startOfWeek } from '@/utils/format';

export const sortByDateDesc = (walks: WalkSummary[]) =>
  [...walks].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

/** Totais do dashboard (calculados no app, a partir das caminhadas guardadas). */
export function computeTotals(walks: WalkSummary[]) {
  return {
    distance: walks.reduce((sum, w) => sum + w.distance, 0),
    duration: walks.reduce((sum, w) => sum + w.duration, 0),
    count: walks.length,
  };
}

export function weekDistance(walks: WalkSummary[], now = new Date()): number {
  const start = startOfWeek(now).getTime();
  return walks
    .filter((w) => new Date(w.date).getTime() >= start)
    .reduce((sum, w) => sum + w.distance, 0);
}

/** Distância por dia da semana atual: [seg, ter, qua, qui, sex, sáb, dom]. */
export function weekDays(walks: WalkSummary[], now = new Date()) {
  const start = startOfWeek(now);
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(start);
    day.setDate(start.getDate() + i);
    const distance = walks
      .filter((w) => startOfDay(new Date(w.date)).getTime() === day.getTime())
      .reduce((sum, w) => sum + w.distance, 0);
    return { date: day, distance, isToday: day.getTime() === startOfDay(now).getTime() };
  });
}

/** Agrupa para a lista mobile: Esta semana / Semana passada / Anteriores. */
export function groupByWeek(walks: WalkSummary[], now = new Date()) {
  const thisWeek = startOfWeek(now).getTime();
  const lastWeek = thisWeek - 7 * 24 * 3600 * 1000;
  const groups = { 'Esta semana': [] as WalkSummary[], 'Semana passada': [] as WalkSummary[], Anteriores: [] as WalkSummary[] };
  for (const w of sortByDateDesc(walks)) {
    const t = new Date(w.date).getTime();
    if (t >= thisWeek) groups['Esta semana'].push(w);
    else if (t >= lastWeek) groups['Semana passada'].push(w);
    else groups.Anteriores.push(w);
  }
  return (Object.entries(groups) as [string, WalkSummary[]][]).filter(([, list]) => list.length > 0);
}

/** Séries do gráfico "Evolução da caminhada": distância acumulada e ritmo ao longo do percurso. */
export function routeEvolution(route: Coordinate[], samples = 24) {
  if (route.length < 2) return { distance: [] as number[], pace: [] as number[] };
  const cumKm = [0];
  for (let i = 1; i < route.length; i++) cumKm.push(cumKm[i - 1] + haversineKm(route[i - 1], route[i]));
  const distance: number[] = [];
  const pace: number[] = [];
  const window = Math.max(1, Math.floor(route.length / samples));
  for (let s = 1; s <= samples; s++) {
    const i = Math.min(route.length - 1, Math.round((s / samples) * (route.length - 1)));
    const j = Math.max(0, i - window);
    distance.push(cumKm[i]);
    const dKm = cumKm[i] - cumKm[j];
    const dMin = (route[i].timestamp - route[j].timestamp) / 60000;
    pace.push(dKm > 0.001 ? Math.min(dMin / dKm, 30) : 0);
  }
  return { distance, pace };
}
