import { readJSON, writeJSON, STORAGE_KEYS } from './storage';

// Private journal. Stored only on this device. If the user sets a PIN, entries
// are encrypted with AES-GCM using a key derived from the PIN (PBKDF2, SHA-256).
// The PIN itself is never stored. Forgetting it means the entries cannot be read.

export type JournalEntry = { id: string; title: string; body: string; mood?: number; created: string; updated: string };

type Locked = { v: 1; salt: string; iv: string; data: string };

const ITERATIONS = 150000;
const enc = new TextEncoder();
const dec = new TextDecoder();

const b64 = (buf: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

export function isLocked(): boolean {
  return !!readJSON<Locked | null>(STORAGE_KEYS.journalLock, null);
}

export function loadPlain(): JournalEntry[] {
  return readJSON<JournalEntry[]>(STORAGE_KEYS.journal, []);
}

export function savePlain(entries: JournalEntry[]) {
  writeJSON(STORAGE_KEYS.journal, entries);
}

async function deriveKey(pin: string, salt: Uint8Array) {
  const base = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: salt as BufferSource, iterations: ITERATIONS, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'],
  );
}

export type JournalKey = { key: CryptoKey; salt: Uint8Array };

export async function saveEncrypted(entries: JournalEntry[], k: JournalKey) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k.key, enc.encode(JSON.stringify(entries)));
  writeJSON(STORAGE_KEYS.journalLock, { v: 1, salt: b64(k.salt), iv: b64(iv), data: b64(data) } satisfies Locked);
}

/** Returns the entries and key, or null if the PIN is wrong. */
export async function unlock(pin: string): Promise<{ entries: JournalEntry[]; k: JournalKey } | null> {
  const locked = readJSON<Locked | null>(STORAGE_KEYS.journalLock, null);
  if (!locked) return null;
  const salt = unb64(locked.salt);
  const key = await deriveKey(pin, salt);
  try {
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(locked.iv) as BufferSource }, key, unb64(locked.data) as BufferSource);
    return { entries: JSON.parse(dec.decode(plain)), k: { key, salt } };
  } catch {
    return null;
  }
}

export async function enableLock(pin: string, entries: JournalEntry[]): Promise<JournalKey> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const k = { key: await deriveKey(pin, salt), salt };
  await saveEncrypted(entries, k);
  localStorage.removeItem(STORAGE_KEYS.journal);
  return k;
}

export function disableLock(entries: JournalEntry[]) {
  savePlain(entries);
  localStorage.removeItem(STORAGE_KEYS.journalLock);
}

export function deleteJournal() {
  localStorage.removeItem(STORAGE_KEYS.journal);
  localStorage.removeItem(STORAGE_KEYS.journalLock);
}
