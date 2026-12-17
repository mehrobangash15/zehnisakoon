'use client';

import { useEffect, useMemo, useState } from 'react';
import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import { readJSON, writeJSON, todayKey } from '@/lib/storage';
import { loadMoods, MoodEntry } from '@/lib/mood';
import { MOOD_LABELS } from '@/components/MoodCheckIn';

// "Prepare for a doctor's visit": a private note the person fills in and can
// show or print at an appointment. It is a referral aid, not a diagnosis.
// Saved only on this device (zs-prepare); never sent anywhere.

const KEY = 'zs-prepare';
type Notes = Record<string, string>;

const FIELDS: { id: string; label: L; hint: L }[] = [
  { id: 'concern', label: { ps: 'زه د څه په اړه اندېښمن یم؟', ur: 'مجھے کس بات کی فکر ہے؟', en: 'What is worrying me?' }, hint: { ps: 'په خپلو ټکو یې ولیکئ', ur: 'اپنے الفاظ میں لکھیں', en: 'In your own words' } },
  { id: 'since', label: { ps: 'له کله راهیسې؟', ur: 'کب سے؟', en: 'Since when?' }, hint: { ps: 'لکه: درې اونۍ', ur: 'مثلاً: تین ہفتے', en: 'e.g. three weeks' } },
  { id: 'daily', label: { ps: 'څنګه مې ورځنی ژوند اغېزمن شوی؟', ur: 'روزمرہ زندگی پر کیا اثر ہوا؟', en: 'How has it affected daily life?' }, hint: { ps: 'خوب، خوراک، کار، زده کړه، کورنۍ', ur: 'نیند، کھانا، کام، پڑھائی، گھر', en: 'Sleep, appetite, work, studies, family' } },
  { id: 'meds', label: { ps: 'هغه درمل چې اوس یې خورم', ur: 'جو دوائیں ابھی لے رہا/رہی ہوں', en: 'Medicines I take now' }, hint: { ps: 'نوم او مقدار، که پوهېږئ', ur: 'نام اور مقدار، اگر معلوم ہو', en: 'Name and dose, if you know' } },
  { id: 'questions', label: { ps: 'له ډاکټر څخه زما پوښتنې', ur: 'ڈاکٹر سے میرے سوالات', en: 'My questions for the doctor' }, hint: { ps: 'لکه: ایا دا درملنه لري؟', ur: 'مثلاً: کیا اس کا علاج ہے؟', en: 'e.g. Can this be treated?' } },
];

export default function PreparePage() {
  const { tr, dir } = useLanguage();
  const [notes, setNotes] = useState<Notes>({});
  const [moods, setMoods] = useState<MoodEntry[]>([]);
  const [withMood, setWithMood] = useState(true);
  const [confirmClear, setConfirmClear] = useState(false);
  useEffect(() => { setNotes(readJSON<Notes>(KEY, {})); setMoods(loadMoods()); }, []);
  const set = (id: string, v: string) => { const n = { ...notes, [id]: v }; setNotes(n); writeJSON(KEY, n); };

  const recent = useMemo(() => {
    const since = new Date(); since.setDate(since.getDate() - 14);
    const from = todayKey(since);
    return moods.filter((m) => m.day && m.day >= from);
  }, [moods]);
  const avg = (k: 'mood' | 'sleep' | 'stress') => {
    const v = recent.map((m) => m[k]).filter((x): x is number => typeof x === 'number');
    return v.length ? (v.reduce((a, b) => a + b, 0) / v.length) : null;
  };
  const mood = avg('mood');

  return (
    <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
      <div className="print:hidden"><PageHeader title={{ ps: 'د ډاکټر لیدنې ته چمتووالی', ur: 'ڈاکٹر سے ملاقات کی تیاری', en: 'Prepare for a doctor’s visit' }} backHref="/professional" /></div>
      <h1 className="hidden print:block text-xl font-bold mb-2">{tr({ ps: 'زما یادښتونه د ډاکټر لپاره', ur: 'ڈاکٹر کے لیے میرے نوٹس', en: 'My notes for the doctor' })} · <span dir="ltr">{todayKey()}</span></h1>
      <p className="text-gray-600 leading-relaxed mb-5 print:hidden">
        {tr({
          ps: 'په لیدنه کې د ویلو شیان هېرول اسانه دي. دلته یې ولیکئ او ډاکټر ته یې وښایاست یا چاپ یې کړئ. دا یوازې ستاسو په ټیلیفون کې ساتل کیږي.',
          ur: 'ملاقات میں باتیں بھول جانا آسان ہے۔ یہاں لکھیں اور ڈاکٹر کو دکھائیں یا پرنٹ کریں۔ یہ صرف آپ کے فون پر محفوظ ہے۔',
          en: 'It is easy to forget things during an appointment. Write them here, then show or print them for the doctor. Saved only on this phone.',
        })}
      </p>

      <div className="space-y-4">
        {FIELDS.map((f) => (
          <div key={f.id}>
            <label htmlFor={`p-${f.id}`} className="block font-bold text-ocean-700 mb-1">{tr(f.label)}</label>
            <textarea id={`p-${f.id}`} rows={2} value={notes[f.id] ?? ''} onChange={(e) => set(f.id, e.target.value)} placeholder={tr(f.hint)} className="w-full rounded-2xl border border-[#e4e6dd] bg-white px-4 py-2.5 print:border-0 print:p-0" />
          </div>
        ))}
      </div>

      {recent.length > 0 && (
        <div className="mt-6">
          <label className="flex items-center gap-2 text-sm text-gray-700 print:hidden">
            <input type="checkbox" checked={withMood} onChange={(e) => setWithMood(e.target.checked)} />
            {tr({ ps: 'د تېرو ۱۴ ورځو مزاج لنډیز هم پکې شامل کړئ', ur: 'پچھلے ۱۴ دنوں کے موڈ کا خلاصہ شامل کریں', en: 'Include a summary of my mood from the last 14 days' })}
          </label>
          {withMood && (
            <div className="glass-card rounded-2xl p-4 mt-2 text-sm text-gray-700" data-testid="mood-summary">
              <p>{tr({ ps: 'د مزاج ثبتونه:', ur: 'موڈ کے اندراج:', en: 'Mood check-ins:' })} {recent.length}</p>
              {mood !== null && <p>{tr({ ps: 'منځنی مزاج:', ur: 'اوسط موڈ:', en: 'Average mood:' })} {tr(MOOD_LABELS[Math.round(mood)])} ({mood.toFixed(1)}/5)</p>}
              {avg('sleep') !== null && <p>{tr({ ps: 'منځنی خوب:', ur: 'اوسط نیند:', en: 'Average sleep:' })} {avg('sleep')!.toFixed(1)}/5</p>}
              {avg('stress') !== null && <p>{tr({ ps: 'منځنی فشار:', ur: 'اوسط دباؤ:', en: 'Average stress:' })} {avg('stress')!.toFixed(1)}/5</p>}
            </div>
          )}
        </div>
      )}

      <p className="text-xs text-gray-500 mt-6">{tr({ ps: 'دا تشخیص نه دی. ډاکټر به خپله ارزونه وکړي.', ur: 'یہ تشخیص نہیں ہے۔ ڈاکٹر اپنا جائزہ خود لے گا۔', en: 'This is not a diagnosis. The doctor will make their own assessment.' })}</p>

      <div className="flex flex-wrap gap-2 mt-5 print:hidden">
        <button onClick={() => window.print()} className="rounded-full bg-ocean-700 text-white px-5 py-2.5 font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{tr({ ps: 'چاپ / PDF', ur: 'پرنٹ / PDF', en: 'Print / save as PDF' })}</button>
        {!confirmClear && (
          <button onClick={() => setConfirmClear(true)} className="rounded-full bg-white border border-[#e4e6dd] px-5 py-2.5 font-bold">{tr({ ps: 'پاک یې کړئ', ur: 'صاف کریں', en: 'Clear' })}</button>
        )}
      </div>
      {confirmClear && (
        <div role="alertdialog" aria-labelledby="clear-q" className="mt-3 rounded-2xl bg-red-50 border border-red-200 p-4 print:hidden" data-testid="clear-confirm">
          <p id="clear-q" className="text-sm text-red-800 font-semibold">{tr({ ps: 'ټول یادښتونه له دې ټیلیفون څخه پاک شي؟ بیرته نه راګرځي.', ur: 'تمام نوٹس اس فون سے مٹا دیے جائیں؟ یہ واپس نہیں آئیں گے۔', en: 'Delete all these notes from this phone? They cannot be recovered.' })}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <button onClick={() => { setNotes({}); writeJSON(KEY, {}); setConfirmClear(false); }} className="rounded-full bg-red-600 text-white px-5 py-2.5 font-bold">{tr({ ps: 'هو، پاک یې کړئ', ur: 'ہاں، مٹا دیں', en: 'Yes, delete' })}</button>
            <button onClick={() => setConfirmClear(false)} className="rounded-full bg-white border border-[#e4e6dd] px-5 py-2.5 font-bold">{tr({ ps: 'نه', ur: 'نہیں', en: 'Cancel' })}</button>
          </div>
        </div>
      )}
    </div>
  );
}
