'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import { addMood } from '@/lib/mood';
import MoodFace from './MoodFace';

export const MOOD_LABELS: Record<number, L> = {
  5: { ps: 'ډېر ښه', ur: 'بہت اچھا', en: 'Great' },
  4: { ps: 'ښه', ur: 'اچھا', en: 'Good' },
  3: { ps: 'سم', ur: 'ٹھیک', en: 'Okay' },
  2: { ps: 'خپه', ur: 'اداس', en: 'Low' },
  1: { ps: 'ډېر خپه', ur: 'بہت اداس', en: 'Very low' },
};

/** One-tap mood check-in for the home page. Saves only on this device. */
export default function MoodCheckIn() {
  const { tr } = useLanguage();
  const [saved, setSaved] = useState<number | null>(null);

  function pick(score: number) {
    addMood({ mood: score });
    setSaved(score);
  }

  return (
    <section className="glass-card rounded-3xl p-5" aria-labelledby="checkin-title">
      <h2 id="checkin-title" className="text-lg font-bold text-ocean-700 mb-3">
        {tr({ ps: 'نن څنګه یاست؟', ur: 'آج آپ کیسا محسوس کر رہے ہیں؟', en: 'How are you feeling today?' })}
      </h2>
      {saved === null ? (
        <div className="grid grid-cols-5 gap-2">
          {[5, 4, 3, 2, 1].map((s) => (
            <button
              key={s}
              onClick={() => pick(s)}
              className="flex flex-col items-center gap-1 py-2 rounded-2xl bg-lavender-50 border border-[#dcebe2] mood-bounce hover:border-calm-300"
            >
              <MoodFace score={s} className="w-10 h-10" />
              <span className="text-[11px] font-semibold text-ocean-700 leading-tight text-center">{tr(MOOD_LABELS[s])}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-4" role="status">
          <MoodFace score={saved} className="w-12 h-12 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-gray-700">
              {saved <= 2
                ? tr({
                    ps: 'مننه چې مو ووېل. سخت ورځې تېرېږي. که غواړئ، یو آرام تمرین وکړئ یا له یو باوري کس سره خبرې وکړئ.',
                    ur: 'بتانے کا شکریہ۔ مشکل دن گزر جاتے ہیں۔ چاہیں تو ایک پرسکون مشق کریں یا کسی قابلِ اعتماد شخص سے بات کریں۔',
                    en: 'Thank you for sharing. Hard days do pass. If you like, try a calming exercise or talk to someone you trust.',
                  })
                : tr({ ps: 'خوندي شو. مننه!', ur: 'محفوظ ہو گیا۔ شکریہ!', en: 'Saved. Thank you!' })}
            </p>
            <Link href="/mood" className="text-sm font-semibold text-calm-600 underline underline-offset-4 inline-flex items-center">
              {tr({ ps: 'خپل مزاج ډشبورډ وګورئ', ur: 'اپنا موڈ ڈیش بورڈ دیکھیں', en: 'Open your mood dashboard' })}
            </Link>
          </div>
        </div>
      )}
      <p className="text-xs text-gray-500 mt-3">
        {tr({ ps: 'یوازې ستاسو په ټیلیفون کې ساتل کیږي.', ur: 'صرف آپ کے فون پر محفوظ ہوتا ہے۔', en: 'Saved only on your phone.' })}
      </p>
    </section>
  );
}
