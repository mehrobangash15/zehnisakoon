'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import { addMood, isMoodStored, updateMoodAt } from '@/lib/mood';
import MoodFace from './MoodFace';
import Icon from './Icon';

export const MOOD_LABELS: Record<number, L> = {
  5: { ps: 'ډېر خوشحاله', ur: 'بہت خوش', en: 'Very happy' },
  4: { ps: 'خوشحاله', ur: 'خوش', en: 'Happy' },
  3: { ps: 'سم', ur: 'ٹھیک', en: 'Okay' },
  2: { ps: 'خپه', ur: 'اداس', en: 'Sad' },
  1: { ps: 'ډېر خپه', ur: 'بہت اداس', en: 'Very sad' },
};

/**
 * Mood check-in for the home page: choose, then save. Saves only on this device.
 * It only says "saved" after reading the entry back from storage.
 */
export default function MoodCheckIn() {
  const { tr } = useLanguage();
  const [choice, setChoice] = useState<number | null>(null);
  const [savedTs, setSavedTs] = useState<string | null>(null);
  const [savedMood, setSavedMood] = useState<number | null>(null);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState(false);

  function save() {
    if (choice === null) return;
    setError(false);
    if (savedTs && editing) {
      if (updateMoodAt(savedTs, choice)) { setSavedMood(choice); setEditing(false); } else setError(true);
      return;
    }
    const entry = addMood({ mood: choice })[0];
    if (isMoodStored(entry?.ts)) { setSavedTs(entry.ts!); setSavedMood(choice); } else setError(true);
  }

  const showPicker = savedMood === null || editing;

  return (
    <section className="rounded-[1.75rem] bg-white border border-[#e4e6dd] shadow-[var(--zs-shadow-md)] p-5 sm:p-7" aria-labelledby="checkin-title">
      <div className="flex items-center justify-between gap-3 mb-5">
        <h2 id="checkin-title" className="text-xl sm:text-2xl font-bold text-ocean-700">
          {tr({ ps: 'نن څنګه یاست؟', ur: 'آج آپ کیسا محسوس کر رہے ہیں؟', en: 'How are you feeling today?' })}
        </h2>
        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-lavender-100 px-3 py-1 text-xs font-semibold text-ocean-700"><Icon name="lock" className="w-3.5 h-3.5" />{tr({ ps: 'یوازې ستاسو په وسیله', ur: 'صرف آپ کے آلے پر', en: 'Only on your device' })}</span>
      </div>

      {showPicker ? (
        <>
          <div className="grid grid-cols-5 gap-1.5 sm:gap-3" role="group" aria-labelledby="checkin-title">
            {[5, 4, 3, 2, 1].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setChoice(s)}
                aria-pressed={choice === s}
                data-testid={`mood-${s}`}
                className="mood-choice relative flex flex-col items-center gap-1.5 px-0.5 py-3 sm:py-4 rounded-2xl sm:rounded-3xl bg-[#f6f8f3] border border-[#e4e6dd]"
              >
                <span className="mood-check absolute z-10 -top-2 -end-2 w-6 h-6 shadow-[var(--zs-shadow-sm)] ring-2 ring-white rounded-full bg-ocean-700 text-white flex items-center justify-center" aria-hidden="true"><Icon name="tick" className="w-3 h-3" /></span>
                <MoodFace score={s} className="mood-face w-10 h-10 sm:w-14 sm:h-14 transition-transform" />
                <span className="text-[11px] sm:text-sm font-semibold text-ocean-700 leading-tight text-center">{tr(MOOD_LABELS[s])}</span>
              </button>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" onClick={save} disabled={choice === null} data-testid="mood-save"
              className="btn btn-primary disabled:opacity-40 disabled:shadow-none">
              {editing
                ? tr({ ps: 'بدلون خوندي کړئ', ur: 'تبدیلی محفوظ کریں', en: 'Save change' })
                : tr({ ps: 'خوندي کړئ', ur: 'محفوظ کریں', en: 'Save' })}
            </button>
            {editing && (
              <button type="button" onClick={() => { setEditing(false); setChoice(savedMood); }} className="btn btn-soft">
                {tr({ ps: 'لغوه', ur: 'منسوخ', en: 'Cancel' })}
              </button>
            )}
            <span className="text-sm text-gray-500" aria-live="polite">
              {choice === null
                ? (!editing && tr({ ps: 'یو مخ وټاکئ، بیا یې خوندي کړئ.', ur: 'ایک چہرہ چنیں، پھر محفوظ کریں۔', en: 'Choose a face, then save.' }))
                : <>{tr({ ps: 'ستاسو انتخاب:', ur: 'آپ کا انتخاب:', en: 'You chose:' })} <strong className="text-ocean-700">{tr(MOOD_LABELS[choice])}</strong></>}
            </span>
          </div>
        </>
      ) : (
        <div className="flex items-start gap-4 rounded-3xl bg-lavender-100/70 p-4" role="status">
          <span className="pop-in relative flex-shrink-0">
            <MoodFace score={savedMood!} className="w-14 h-14" />
            <span className="absolute -bottom-1 -end-1 w-6 h-6 rounded-full bg-calm-600 text-white flex items-center justify-center"><Icon name="tick" className="w-4 h-4" /></span>
          </span>
          <div className="flex-1">
            <p className="font-bold text-ocean-700">{tr({ ps: 'ستاسو په ټیلیفون کې خوندي شو.', ur: 'آپ کے فون پر محفوظ ہو گیا۔', en: 'Saved on your phone.' })}</p>
            <p className="text-gray-600 text-sm mt-0.5">
              {savedMood! <= 2
                ? tr({
                    ps: 'مننه چې مو ووېل. سخت ورځې تېرېږي. که غواړئ، یو آرام تمرین وکړئ یا له یو باوري کس سره خبرې وکړئ.',
                    ur: 'بتانے کا شکریہ۔ مشکل دن گزر جاتے ہیں۔ چاہیں تو ایک پرسکون مشق کریں یا کسی قابلِ اعتماد شخص سے بات کریں۔',
                    en: 'Thank you for sharing. Hard days do pass. If you like, try a calming exercise or talk to someone you trust.',
                  })
                : tr({ ps: 'مننه چې خپل حال مو ثبت کړ.', ur: 'اپنا حال درج کرنے کا شکریہ۔', en: 'Thank you for checking in.' })}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
              <button type="button" onClick={() => { setEditing(true); setChoice(savedMood); }} className="text-sm font-bold text-calm-600 underline underline-offset-4">
                {tr({ ps: 'بدل یې کړئ', ur: 'تبدیل کریں', en: 'Change' })}
              </button>
              <Link href="/mood" className="text-sm font-bold text-calm-600 underline underline-offset-4 inline-flex items-center">
                {tr({ ps: 'خپل مزاج ډشبورډ وګورئ', ur: 'اپنا موڈ ڈیش بورڈ دیکھیں', en: 'Open your mood dashboard' })}
              </Link>
              {savedMood! <= 2 && (
                <Link href="/games/breathing" className="text-sm font-bold text-calm-600 underline underline-offset-4 inline-flex items-center">
                  {tr({ ps: 'دوه دقیقې ساه', ur: 'دو منٹ سانس', en: 'Two minutes of breathing' })}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {tr({ ps: 'خوندي نه شو. ښايي ستاسو براوزر ذخیره بنده کړې وي (لکه پټ حالت).', ur: 'محفوظ نہیں ہو سکا۔ شاید آپ کے براؤزر نے اسٹوریج بند کی ہے (جیسے پرائیویٹ موڈ)۔', en: 'Could not save. Your browser may be blocking storage (for example in private mode).' })}
        </p>
      )}
      <p className="text-xs text-gray-500 mt-3 sm:hidden">
        {tr({ ps: 'یوازې ستاسو په ټیلیفون کې ساتل کیږي.', ur: 'صرف آپ کے فون پر محفوظ ہوتا ہے۔', en: 'Saved only on your phone.' })}
      </p>
    </section>
  );
}
