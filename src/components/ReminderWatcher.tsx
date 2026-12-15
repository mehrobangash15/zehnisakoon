'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import { loadReminder, saveReminder } from '@/lib/reminders';
import { readJSON, todayKey, STORAGE_KEYS } from '@/lib/storage';

/** Shows a discreet in-app reminder (and, if allowed, a plain notification) once a day after the chosen time. */
export default function ReminderWatcher() {
  const { tr, dir } = useLanguage();
  const [show, setShow] = useState(false);

  // The notification text follows the chosen language (read inside the timer, so it is always current)
  const body = tr({ ps: 'یوه نرمه یادونه', ur: 'ایک ہلکی یاد دہانی', en: 'A gentle reminder' });
  const bodyRef = useRef(body);
  useEffect(() => { bodyRef.current = body; }, [body]);

  useEffect(() => {
    function check() {
      const p = loadReminder();
      if (!p.enabled) return;
      const day = todayKey();
      if (p.lastShown === day) return;
      const [h, m] = p.time.split(':').map(Number);
      const now = new Date();
      if (now.getHours() * 60 + now.getMinutes() < h * 60 + m) return;
      const done = readJSON<Record<string, string[]>>(STORAGE_KEYS.daily, {})[day]?.length;
      if (done) return;
      saveReminder({ ...p, lastShown: day });
      setShow(true);
      if (document.hidden && 'Notification' in window && Notification.permission === 'granted') {
        navigator.serviceWorker?.ready.then((reg) => reg.showNotification('ZehniSakoon', { body: bodyRef.current, icon: '/icons/icon-192.png', tag: 'zs-daily' })).catch(() => {});
      }
    }
    check();
    const id = setInterval(check, 60000);
    return () => clearInterval(id);
  }, []);

  if (!show) return null;
  return (
    <div dir={dir} role="status" className="fixed bottom-20 inset-x-3 z-50 mx-auto max-w-md rounded-2xl bg-white border border-calm-300 shadow-lg px-4 py-3 flex items-center gap-3">
      <span className="flex-1 text-gray-700 text-sm">{tr({ ps: 'یوه نرمه یادونه: نن د ځان لپاره پنځه دقیقې؟', ur: 'ایک ہلکی یاد دہانی: آج اپنے لیے پانچ منٹ؟', en: 'A gentle reminder: five minutes for yourself today?' })}</span>
      <Link href="/daily" onClick={() => setShow(false)} className="bg-ocean-700 text-white rounded-full px-3 py-2 text-sm font-bold inline-flex items-center shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{tr({ ps: 'پرانیزئ', ur: 'کھولیں', en: 'Open' })}</Link>
      <button onClick={() => setShow(false)} className="text-gray-500 text-sm px-2">{tr({ ps: 'وروسته', ur: 'بعد میں', en: 'Later' })}</button>
    </div>
  );
}
