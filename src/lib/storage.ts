// Everything ZehniSakoon saves lives in this browser only (localStorage).
// Nothing is sent to a server. Every key starts with "zs-".

export const STORAGE_KEYS = {
  lang: 'zs-lang',
  mood: 'zs-mood',
  journal: 'zs-journal',
  letters: 'zs-letters',
  daily: 'zs-daily',
  garden: 'zs-garden',
  games: 'zs-games',
  reminders: 'zs-reminders',
  control: 'zs-control',
  activity: 'zs-activity',
  journalLock: 'zs-journal-lock',
} as const;

export function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: fail quietly, the app still works */
  }
}

/**
 * Remove every personal record ZehniSakoon keeps on this device:
 * - every localStorage and sessionStorage key that starts with "zs-"
 *   (mood, journal, encrypted journal, letters, garden, games, reminders,
 *   activity log, doctor-visit notes, chosen district...)
 * - any IndexedDB database whose name starts with "zs" (none are used today;
 *   this keeps the promise true if one is added later)
 * - any Cache Storage cache named "zs-private-*" (none are used today)
 * The offline copy of the app itself ("zs-app-*" caches) holds only public
 * pages, images and code, never personal data, so it is kept: the app still
 * works offline afterwards. Nothing belonging to other websites is touched.
 * Returns the number of personal items removed.
 */
export async function deleteAllLocalData(keepLanguage = true): Promise<number> {
  let removed = 0;
  for (const store of [localStorage, sessionStorage]) {
    const keys: string[] = [];
    for (let i = 0; i < store.length; i++) {
      const k = store.key(i);
      if (k && k.startsWith('zs-')) keys.push(k);
    }
    keys.forEach((k) => {
      if (keepLanguage && k === STORAGE_KEYS.lang) return;
      store.removeItem(k);
      removed++;
    });
  }
  try {
    const idb = indexedDB as IDBFactory & { databases?: () => Promise<{ name?: string }[]> };
    const dbs = idb.databases ? await idb.databases() : [];
    await Promise.all(dbs.filter((d) => d.name?.startsWith('zs')).map((d) => new Promise<void>((res) => {
      const r = indexedDB.deleteDatabase(d.name!);
      r.onsuccess = r.onerror = r.onblocked = () => res();
      removed++;
    })));
  } catch { /* IndexedDB unavailable: nothing to delete */ }
  if ('caches' in window) {
    const names = await caches.keys();
    const priv = names.filter((n) => n.startsWith('zs-private-'));
    await Promise.all(priv.map((n) => caches.delete(n)));
    removed += priv.length;
  }
  return removed;
}

/** Local date as YYYY-MM-DD (not UTC), so "today" matches the user's day. */
export function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function newId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
