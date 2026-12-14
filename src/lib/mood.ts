import { readJSON, writeJSON, STORAGE_KEYS, todayKey } from './storage';
import { logActivity } from './activity';

export type MoodFactor = 'family' | 'work' | 'money' | 'health' | 'relationships' | 'loneliness' | 'studies' | 'other';

export type MoodEntry = {
  /** 5 = great … 1 = very low */
  mood: number;
  /** Shown text from older versions of the app */
  date: string;
  time: string;
  note?: string;
  /** Added in v2: ISO timestamp and local day key, used for charts */
  ts?: string;
  day?: string;
  /** Optional extras, 1 (low) … 5 (high) */
  sleep?: number;
  stress?: number;
  energy?: number;
  factors?: MoodFactor[];
};

export const MOOD_LIMIT = 400; // about a year of daily check-ins

export function loadMoods(): MoodEntry[] {
  return readJSON<MoodEntry[]>(STORAGE_KEYS.mood, []);
}

export function saveMoods(entries: MoodEntry[]) {
  writeJSON(STORAGE_KEYS.mood, entries.slice(0, MOOD_LIMIT));
}

export function addMood(partial: Omit<MoodEntry, 'date' | 'time' | 'ts' | 'day'>): MoodEntry[] {
  const now = new Date();
  const entry: MoodEntry = {
    ...partial,
    date: now.toLocaleDateString(),
    time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    ts: now.toISOString(),
    day: todayKey(now),
  };
  const updated = [entry, ...loadMoods()];
  saveMoods(updated);
  logActivity('mood');
  return updated;
}

/** Change the mood of one saved entry (found by its timestamp). Returns true if it was saved. */
export function updateMoodAt(ts: string, mood: number): boolean {
  const list = loadMoods();
  const i = list.findIndex((e) => e.ts === ts);
  if (i < 0) return false;
  list[i] = { ...list[i], mood };
  saveMoods(list);
  return loadMoods()[i]?.mood === mood;
}

/** True if an entry with this timestamp is really in storage (so we never claim a save that failed). */
export function isMoodStored(ts?: string): boolean {
  return !!ts && loadMoods().some((e) => e.ts === ts);
}
