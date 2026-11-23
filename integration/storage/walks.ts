import { STORAGE_KEYS } from '@/constants/storageKeys';
import type { Coordinate, Walk, WalkSummary } from '@/types/walk';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SQLite from 'expo-sqlite';

type SummaryRow = {
  id: string;
  date: string;
  distance: number;
  duration: number;
  pace: number;
  goal: number;
  goal_reached: number;
};
type WalkRow = SummaryRow & { route: string };

const SCHEMA = `
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS walks (
    user_id      TEXT    NOT NULL,
    id           TEXT    NOT NULL,
    date         TEXT    NOT NULL,
    distance     REAL    NOT NULL,
    duration     REAL    NOT NULL,
    pace         REAL    NOT NULL,
    goal         REAL    NOT NULL,
    goal_reached INTEGER NOT NULL,
    route        TEXT    NOT NULL,
    PRIMARY KEY (user_id, id)
  );
  CREATE INDEX IF NOT EXISTS idx_walks_user_date ON walks (user_id, date DESC);
`;

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

function getDb(): Promise<SQLite.SQLiteDatabase> {
  dbPromise ??= (async () => {
    const db = await SQLite.openDatabaseAsync('ultraride.db');
    await db.execAsync(SCHEMA);
    return db;
  })().catch((error) => {
    dbPromise = null; 
    throw error;
  });
  return dbPromise;
}

const insertWalk = (db: SQLite.SQLiteDatabase, userId: string, w: Walk) =>
  db.runAsync(
    `INSERT OR REPLACE INTO walks (user_id, id, date, distance, duration, pace, goal, goal_reached, route)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    userId, w.id, w.date, w.distance, w.duration, w.pace, w.goal, w.goalReached ? 1 : 0, JSON.stringify(w.route),
  );

const migrated = new Set<string>();

async function migrateLegacy(db: SQLite.SQLiteDatabase, userId: string) {
  if (migrated.has(userId)) return;
  migrated.add(userId);
  const key = `${STORAGE_KEYS.walks}:${userId}`;
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return;
    const walks = JSON.parse(raw) as Walk[];
    await db.withTransactionAsync(async () => {
      for (const w of walks) await insertWalk(db, userId, w);
    });
    await AsyncStorage.removeItem(key);
  } catch {
    
  }
}

async function open(userId: string) {
  const db = await getDb();
  await migrateLegacy(db, userId);
  return db;
}

export async function getWalks(userId: string): Promise<WalkSummary[]> {
  const db = await open(userId);
  const rows = await db.getAllAsync<SummaryRow>(
    `SELECT id, date, distance, duration, pace, goal, goal_reached
       FROM walks WHERE user_id = ? ORDER BY date DESC`,
    userId,
  );
  return rows.map(toSummary);
}

export async function getWalk(userId: string, id: string): Promise<Walk | null> {
  const db = await open(userId);
  const row = await db.getFirstAsync<WalkRow>(
    `SELECT id, date, distance, duration, pace, goal, goal_reached, route
       FROM walks WHERE user_id = ? AND id = ?`,
    userId, id,
  );
  return row ? { ...toSummary(row), route: JSON.parse(row.route) as Coordinate[] } : null;
}

// Salva a Caminhada
export async function saveWalk(userId: string, walk: Walk): Promise<void> {
  await insertWalk(await open(userId), userId, walk);
}

export async function deleteWalk(userId: string, id: string): Promise<void> {
  const db = await open(userId);
  await db.runAsync('DELETE FROM walks WHERE user_id = ? AND id = ?', userId, id);
}

const toSummary = (r: SummaryRow): WalkSummary => ({
  id: r.id,
  date: r.date,
  distance: r.distance,
  duration: r.duration,
  pace: r.pace,
  goal: r.goal,
  goalReached: r.goal_reached === 1,
});