'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { loadReminder, saveReminder, ReminderPrefs } from '@/lib/reminders';
import Icon from './Icon';

export default function ReminderSettings() {
  const { tr } = useLanguage();
  const [p, setP] = useState<ReminderPrefs>({ enabled: false, time: '18:00' });
  const [saved, setSaved] = useState(false);

  useEffect(() => setP(loadReminder()), []);

  async function update(next: ReminderPrefs) {
    setP(next);
    saveReminder(next);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    if (next.enabled && 'Notification' in window && Notification.permission === 'default') {
      try { await Notification.requestPermission(); } catch { /* optional */ }
    }
  }

  return (
    <section className="glass-card rounded-3xl p-5">
      <h2 className="text-lg font-bold text-ocean-700 mb-2 flex items-center gap-2"><Icon name="bell" className="w-5 h-5" />{tr({ ps: 'نرمه یادونه (اختیاري)', ur: 'ہلکی یاد دہانی (اختیاری)', en: 'Gentle reminder (optional)' })}</h2>
      <label className="flex items-center gap-3 mb-3 cursor-pointer">
        <input type="checkbox" checked={p.enabled} onChange={(e) => update({ ...p, enabled: e.target.checked })} className="w-5 h-5 accent-[#245c48]" />
        <span className="text-gray-700">{tr({ ps: 'هره ورځ ما ته یادونه وکړه', ur: 'روزانہ مجھے یاد دلائیں', en: 'Remind me each day' })}</span>
      </label>
      {p.enabled && (
        <label className="flex items-center gap-3 mb-3">
          <span className="text-gray-700">{tr({ ps: 'وخت', ur: 'وقت', en: 'Time' })}</span>
          <input type="time" value={p.time} onChange={(e) => update({ ...p, time: e.target.value })} className="rounded-xl border border-[#e4e6dd] px-3 py-2" dir="ltr" />
        </label>
      )}
      {saved && <p role="status" className="text-sm text-calm-700 mb-2">{tr({ ps: 'خوندي شو', ur: 'محفوظ ہو گیا', en: 'Saved' })}</p>}
      <p className="text-xs text-gray-500 leading-relaxed">
        {tr({
          ps: 'یادونه هغه وخت ښکاري چې تاسو د ټاکلي وخت وروسته ایپ پرانیزئ، یا که ایپ په شاته پرانیستی وي. یادونه یوازې "یوه نرمه یادونه" لیکي، نور څه نه ښيي.',
          ur: 'یاد دہانی تب دکھائی دیتی ہے جب آپ مقررہ وقت کے بعد ایپ کھولیں، یا ایپ پس منظر میں کھلی ہو۔ اس میں صرف "ایک ہلکی یاد دہانی" لکھا ہوتا ہے، اور کچھ نہیں۔',
          en: 'The reminder appears when you open the app after your chosen time, or if the app is open in the background. It only says “A gentle reminder”, nothing personal.',
        })}
      </p>
    </section>
  );
}
