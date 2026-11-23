/** Ritmo em min/km. Retorna 0 quando ainda não há distância. */
export function calcPace(distanceKm: number, durationSec: number): number {
  if (distanceKm <= 0 || durationSec <= 0) return 0;
  return durationSec / 60 / distanceKm;
}
