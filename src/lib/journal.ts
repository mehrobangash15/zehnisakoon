import { readJSON, writeJSON, STORAGE_KEYS } from './storage';

// Private journal. Stored only on this device (localStorage).
//
// Without a PIN, entries are saved as plain text (the privacy page says so).
// With a PIN, entries are encrypted with AES-GCM (256-bit) using the browser's
// Web Crypto API. The key is derived from the PIN with PBKDF2-SHA-256 and a
// random 16-byte salt. Every save uses a fresh random 12-byte IV.
// - The PIN itself is never stored, nor any hash of it. A wrong PIN is
//   detected only because AES-GCM decryption fails its integrity check.
// - The derived key is created as non-extractable, so page code cannot read
//   its raw bytes, and it lives only in memory while the journal is open.
// - While locked, no plaintext copy of the entries is kept anywhere.
// Limitation (stated on the privacy page): someone who copies the encrypted
// data off the phone can try PINs offline, so a longer PIN is much safer.

export type JournalEntry = { id: string; title: string; body: string; mood?: number; created: string; updated: string };

/** v1 used 150,000 PBKDF2 rounds. v2 stores its own round count (600,000, OWASP 2023 guidance). */
type Locked = { v: 1 | 2; salt: string; iv: string; data: string; iter?: number };

const ITERATIONS = 600000;
const LEGACY_ITERATIONS = 150000;
export const MIN_PIN_LENGTH = 6;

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

async function deriveKey(pin: string, salt: Uint8Array, iterations: number) {
  const base = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: salt as BufferSource, iterations, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'],
  );
}

export type JournalKey = { key: CryptoKey; salt: Uint8Array; iter: number };

export async function saveEncrypted(entries: JournalEntry[], k: JournalKey) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k.key, enc.encode(JSON.stringify(entries)));
  writeJSON(STORAGE_KEYS.journalLock, { v: 2, iter: k.iter, salt: b64(k.salt), iv: b64(iv), data: b64(data) } satisfies Locked);
  // Never leave a plaintext copy next to the encrypted one
  localStorage.removeItem(STORAGE_KEYS.journal);
}

/** Returns the entries and key, or null if the PIN is wrong. Old (v1) journals are upgraded to v2 on unlock. */
export async function unlock(pin: string): Promise<{ entries: JournalEntry[]; k: JournalKey } | null> {
  const locked = readJSON<Locked | null>(STORAGE_KEYS.journalLock, null);
  if (!locked) return null;
  const iter = locked.iter ?? LEGACY_ITERATIONS;
  const salt = unb64(locked.salt);
  const key = await deriveKey(pin, salt, iter);
  let entries: JournalEntry[];
  try {
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(locked.iv) as BufferSource }, key, unb64(locked.data) as BufferSource);
    entries = JSON.parse(dec.decode(plain));
  } catch {
    return null;
  }
  if (iter < ITERATIONS) {
    // Re-encrypt with the stronger setting and a new salt
    const k = await newKey(pin);
    await saveEncrypted(entries, k);
    return { entries, k };
  }
  return { entries, k: { key, salt, iter } };
}

async function newKey(pin: string): Promise<JournalKey> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return { key: await deriveKey(pin, salt, ITERATIONS), salt, iter: ITERATIONS };
}

export async function enableLock(pin: string, entries: JournalEntry[]): Promise<JournalKey> {
  const k = await newKey(pin);
  await saveEncrypted(entries, k);
  return k;
}

/** Change the PIN without ever writing the entries to storage unencrypted. */
export async function changePin(newPin: string, entries: JournalEntry[]): Promise<JournalKey> {
  return enableLock(newPin, entries);
}

/** Turn encryption off (the user chose this): entries go back to plain storage. */
export function disableLock(entries: JournalEntry[]) {
  savePlain(entries);
  localStorage.removeItem(STORAGE_KEYS.journalLock);
}

export function deleteJournal() {
  localStorage.removeItem(STORAGE_KEYS.journal);
  localStorage.removeItem(STORAGE_KEYS.journalLock);
}
