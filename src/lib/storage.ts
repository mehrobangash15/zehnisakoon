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

/** Remove every ZehniSakoon item from this device, including offline caches. */
export async function deleteAllLocalData(keepLanguage = true) {
  const keys: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith('zs-')) keys.push(k);
  }
  keys.forEach((k) => {
    if (keepLanguage && k === STORAGE_KEYS.lang) return;
    localStorage.removeItem(k);
  });
  if ('caches' in window) {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith('zs-')).map((n) => caches.delete(n)));
  }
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
