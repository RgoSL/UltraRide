const MONTHS = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];
const pad = (n: number) => String(n).padStart(2, '0');

/** 5.24 → "5,24" */
export const formatKm = (km: number, digits = 2) => km.toFixed(digits).replace('.', ',');
export const formatKmUnit = (km: number, digits = 2) => `${formatKm(km, digits)} km`;

/** Meta: 5 → "5 km", 0.5 → "500 m" */
export const formatGoal = (km: number) =>
  km < 1 ? `${Math.round(km * 1000)} m` : `${String(km).replace('.', ',')} km`;

/** 2912 → "48:32" · 3912 → "1:05:12" */
export function formatDuration(totalSec: number): string {
  const s = Math.max(0, Math.round(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

/** 2912 → "48 min" */
export const formatMinutes = (totalSec: number) => `${Math.round(totalSec / 60)} min`;

/** 19920 → "5h 32min" */
export function formatTotalTime(totalSec: number): string {
  const totalMin = Math.round(totalSec / 60);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return h > 0 ? `${h}h ${pad(m)}min` : `${m}min`;
}

/** 9.27 → "9:16/km" */
export function formatPace(pace: number): string {
  if (!pace || !isFinite(pace)) return '--:--/km';
  let min = Math.floor(pace);
  let sec = Math.round((pace - min) * 60);
  if (sec === 60) {
    min += 1;
    sec = 0;
  }
  return `${min}:${pad(sec)}/km`;
}

export const formatDateFull = (iso: string) => {
  const d = new Date(iso);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
};
export const formatDateShort = (iso: string) => {
  const d = new Date(iso);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
};
export const formatDateLong = (iso: string) => {
  const d = new Date(iso);
  return `${pad(d.getDate())} de ${MONTHS[d.getMonth()]}`;
};
export const formatTime = (iso: string) => {
  const d = new Date(iso);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

// ---------- datas relativas / semanas (semana começa na segunda) ----------
export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export function startOfWeek(d: Date): Date {
  const day = startOfDay(d);
  const offset = (day.getDay() + 6) % 7; // segunda = 0
  day.setDate(day.getDate() - offset);
  return day;
}

export const isSameDay = (a: Date, b: Date) => startOfDay(a).getTime() === startOfDay(b).getTime();

/** "Hoje", "Ontem" ou "28/09" */
export function formatRelativeDay(iso: string, now = new Date()): string {
  const d = new Date(iso);
  if (isSameDay(d, now)) return 'Hoje';
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (isSameDay(d, yesterday)) return 'Ontem';
  return formatDateShort(iso);
}
