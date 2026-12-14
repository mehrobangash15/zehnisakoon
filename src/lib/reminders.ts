import { readJSON, writeJSON, STORAGE_KEYS } from './storage';

export type ReminderPrefs = { enabled: boolean; time: string; lastShown?: string };

export function loadReminder(): ReminderPrefs {
  return readJSON<ReminderPrefs>(STORAGE_KEYS.reminders, { enabled: false, time: '18:00' });
}
export function saveReminder(p: ReminderPrefs) {
  writeJSON(STORAGE_KEYS.reminders, p);
}
