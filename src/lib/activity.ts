import { readJSON, writeJSON, todayKey } from './storage';

// A private log of helpful things the user has done (on this device only).
// The FIRST time each kind of activity is done on a day it gives the garden a
// water drop, at most DROPS_PER_DAY a day. Repeating the same activity, or
// refreshing/reopening the app, earns nothing extra. The garden never shrinks
// and there are no streaks.

export type ActivityKind = 'daily' | 'mood' | 'breathing' | 'focus' | 'puzzle' | 'memory' | 'exercise' | 'journal' | 'relax' | 'letter' | 'control';

export type ActivityEvent = { kind: ActivityKind; day: string; ts: string };

const KEY = 'zs-activity';
const LIMIT = 1000;
export const DROPS_PER_DAY = 5;

export function loadActivity(): ActivityEvent[] {
  return readJSON<ActivityEvent[]>(KEY, []);
}

export function logActivity(kind: ActivityKind) {
  const now = new Date();
  const ev: ActivityEvent = { kind, day: todayKey(now), ts: now.toISOString() };
  const before = loadActivity();
  const firstOfKindToday = !before.some((e) => e.day === ev.day && e.kind === kind);
  writeJSON(KEY, [ev, ...before].slice(0, LIMIT));
  if (firstOfKindToday) earnDrop(ev.day);
}

/** Forget the activity history (the garden and its drops are kept). */
export function clearActivity() {
  writeJSON(KEY, []);
}

/* ===== Garden ===== */

export type GardenState = {
  /** Unused water drops the user can pour */
  drops: number;
  /** Total times watered: this is what makes the garden grow */
  watered: number;
  /** Drops earned per day, to apply the daily cap */
  earned: Record<string, number>;
};

const GARDEN_KEY = 'zs-garden';

export function loadGarden(): GardenState {
  // A new garden starts empty: every drop comes from something the user really did
  return readJSON<GardenState>(GARDEN_KEY, { drops: 0, watered: 0, earned: {} });
}

export function saveGarden(g: GardenState) {
  // keep only the last 60 days of the per-day counter
  const days = Object.keys(g.earned).sort().slice(-60);
  writeJSON(GARDEN_KEY, { ...g, earned: Object.fromEntries(days.map((d) => [d, g.earned[d]])) });
}

function earnDrop(day: string) {
  const g = loadGarden();
  const today = g.earned[day] ?? 0;
  if (today >= DROPS_PER_DAY) return;
  g.earned[day] = today + 1;
  g.drops += 1;
  saveGarden(g);
}

export function waterGarden(): GardenState {
  const g = loadGarden();
  if (g.drops > 0) {
    g.drops -= 1;
    g.watered += 1;
    saveGarden(g);
  }
  return g;
}

/** Start the garden again from nothing (the activity log is kept). */
export function resetGarden(): GardenState {
  const g = { drops: 0, watered: 0, earned: loadGarden().earned };
  saveGarden(g);
  return g;
}
