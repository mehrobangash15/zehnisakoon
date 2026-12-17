'use client';

import { useEffect, useMemo, useState } from 'react';
import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import MoodFace from '@/components/MoodFace';
import { MOOD_LABELS } from '@/components/MoodCheckIn';
import { addMood, loadMoods, saveMoods, MoodEntry, MoodFactor } from '@/lib/mood';
import { loadActivity, clearActivity, ActivityKind } from '@/lib/activity';
import { todayKey } from '@/lib/storage';

const FACTORS: { id: MoodFactor; label: L }[] = [
  { id: 'family', label: { ps: 'کورنۍ', ur: 'گھر والے', en: 'Family' } },
  { id: 'work', label: { ps: 'کار', ur: 'کام', en: 'Work' } },
  { id: 'money', label: { ps: 'پیسې', ur: 'پیسے', en: 'Money' } },
  { id: 'health', label: { ps: 'روغتیا', ur: 'صحت', en: 'Health' } },
  { id: 'relationships', label: { ps: 'اړیکې', ur: 'رشتے', en: 'Relationships' } },
  { id: 'loneliness', label: { ps: 'یوازیتوب', ur: 'تنہائی', en: 'Loneliness' } },
  { id: 'studies', label: { ps: 'زده کړه', ur: 'پڑھائی', en: 'Studies' } },
  { id: 'other', label: { ps: 'نور', ur: 'دیگر', en: 'Other' } },
];

const SCALES: { key: 'sleep' | 'stress' | 'energy'; q: L; low: L; high: L }[] = [
  { key: 'sleep', q: { ps: 'خوب مو څنګه و؟', ur: 'نیند کیسی رہی؟', en: 'How did you sleep?' }, low: { ps: 'خراب', ur: 'خراب', en: 'Poorly' }, high: { ps: 'ښه', ur: 'اچھی', en: 'Well' } },
  { key: 'stress', q: { ps: 'څومره فشار احساسوئ؟', ur: 'کتنا دباؤ محسوس کر رہے ہیں؟', en: 'How stressed do you feel?' }, low: { ps: 'لږ', ur: 'کم', en: 'A little' }, high: { ps: 'ډېر', ur: 'بہت', en: 'A lot' } },
  { key: 'energy', q: { ps: 'څومره انرژي لرئ؟', ur: 'کتنی توانائی ہے؟', en: 'How energetic do you feel?' }, low: { ps: 'لږه', ur: 'کم', en: 'Low' }, high: { ps: 'ډېره', ur: 'زیادہ', en: 'High' } },
];

const ACT_LABELS: Record<ActivityKind, L> = {
  daily: { ps: 'ورځنی فعالیت', ur: 'روزانہ سرگرمی', en: 'Daily activity' },
  mood: { ps: 'د مزاج ثبت', ur: 'موڈ اندراج', en: 'Mood check-in' },
  breathing: { ps: 'د ساه پوکاڼي', ur: 'سانس کے بلبلے', en: 'Breathing Bubbles' },
  focus: { ps: 'د پاملرنې ننګونه', ur: 'توجہ کا چیلنج', en: 'Focus Challenge' },
  puzzle: { ps: 'پزل', ur: 'پزل', en: 'Puzzle' },
  memory: { ps: 'د حافظې جوړې', ur: 'یادداشت کے جوڑے', en: 'Memory Match' },
  exercise: { ps: 'تمرین', ur: 'مشق', en: 'Exercise' },
  journal: { ps: 'ډایري', ur: 'جرنل', en: 'Journal' },
  relax: { ps: 'آرامه شېبه', ur: 'پرسکون لمحہ', en: 'Peaceful moment' },
  letter: { ps: 'لیک', ur: 'خط', en: 'Letter' },
  control: { ps: 'زه څه کنټرولولی شم', ur: 'میں کیا کر سکتا ہوں', en: 'What can I control' },
};

function lastDays(n: number) {
  const out: string[] = [];
  const d = new Date();
  for (let i = n - 1; i >= 0; i--) { const x = new Date(d); x.setDate(d.getDate() - i); out.push(todayKey(x)); }
  return out;
}

/** The local calendar day of an entry, also for entries saved before v2. */
function dayOf(e: MoodEntry): string | undefined {
  if (e.day) return e.day;
  if (e.ts) return todayKey(new Date(e.ts));
  return undefined;
}

function avg(nums: number[]) { return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : null; }

function BarChart({ days, values, max, color, label }: { days: string[]; values: (number | null)[]; max: number; color: string; label: string }) {
  const w = 300, h = 110, bw = w / days.length;
  return (
    <svg viewBox={`0 0 ${w} ${h + 18}`} className="w-full" role="img" aria-label={label} style={{ direction: "ltr" }}>
      <line x1="0" y1={h} x2={w} y2={h} stroke="#e4e6dd" />
      {values.map((v, i) => v === null ? (
        <circle key={i} cx={i * bw + bw / 2} cy={h - 3} r={1.6} fill="#c9d6d1" />
      ) : (
        <rect key={i} x={i * bw + bw * 0.18} y={h - (v / max) * h} width={bw * 0.64} height={(v / max) * h} rx={Math.min(4, bw / 4)} fill={color}>
          <title>{`${days[i]}: ${v.toFixed(1)}`}</title>
        </rect>
      ))}
      {days.length <= 7 && days.map((d, i) => <text key={d} x={i * bw + bw / 2} y={h + 14} fontSize="9" textAnchor="middle" fill="#4f6660">{d.slice(8)}</text>)}
      {days.length > 7 && [0, days.length - 1].map((i) => <text key={i} x={i * bw + bw / 2} y={h + 14} fontSize="9" textAnchor="middle" fill="#4f6660">{days[i].slice(5)}</text>)}
    </svg>
  );
}

export default function MoodPage() {
  const { tr, dir, lang } = useLanguage();
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [acts, setActs] = useState<ReturnType<typeof loadActivity>>([]);
  const [mood, setMood] = useState<number | null>(null);
  const [extras, setExtras] = useState<{ sleep?: number; stress?: number; energy?: number }>({});
  const [factors, setFactors] = useState<MoodFactor[]>([]);
  const [note, setNote] = useState('');
  const [range, setRange] = useState<7 | 30>(7);
  const [savedMsg, setSavedMsg] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmActs, setConfirmActs] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => { setEntries(loadMoods()); setActs(loadActivity()); }, []);

  function save() {
    if (!mood) return;
    const updated = addMood({ mood, ...extras, ...(factors.length ? { factors } : {}), ...(note.trim() ? { note: note.trim() } : {}) });
    setEntries(updated);
    setActs(loadActivity());
    setMood(null); setExtras({}); setFactors([]); setNote('');
    setSavedMsg(true); setTimeout(() => setSavedMsg(false), 2500);
  }

  function remove(i: number) {
    const next = entries.filter((_, k) => k !== i);
    setEntries(next); saveMoods(next);
  }

  // Deleting all check-ins also clears the activity history shown on this page,
  // so nothing from before is left in the dashboard. The garden is kept.
  function clearAll() { setEntries([]); saveMoods([]); clearActivity(); setActs([]); setConfirmClear(false); }
  function clearActs() { clearActivity(); setActs([]); setConfirmActs(false); }

  const days = useMemo(() => lastDays(range), [range]);
  // Show dates in the reader's language and local time zone (older entries keep their saved text)
  const locale = lang === 'en' ? 'en-GB' : lang === 'ur' ? 'ur-PK' : 'ps-AF';
  const when = (e: MoodEntry) => e.ts
    ? new Date(e.ts).toLocaleString(locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    : `${e.date} ${e.time}`;
  const byDay = useMemo(() => {
    const m: Record<string, MoodEntry[]> = {};
    // Older entries (before v2) have no `day`: work it out from the timestamp
    entries.forEach((e) => { const d = dayOf(e); if (d) (m[d] ||= []).push(e); });
    return m;
  }, [entries]);
  const moodVals = days.map((d) => avg((byDay[d] || []).map((e) => e.mood)));
  const sleepVals = days.map((d) => avg((byDay[d] || []).filter((e) => e.sleep).map((e) => e.sleep!)));
  const actsInRange = acts.filter((a) => days.includes(a.day));
  const actCounts = Object.entries(actsInRange.reduce<Record<string, number>>((m, a) => { m[a.kind] = (m[a.kind] || 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]);
  const reflections = entries.filter((e) => e.note).slice(0, 8);

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'د مزاج ډشبورډ', ur: 'موڈ ڈیش بورڈ', en: 'Wellbeing dashboard' }} backHref="/wellness"
        intro={{ ps: 'دا د ځان د پېژندنې یوه شخصي وسیله ده، کلینیکي ارزونه نه ده. ګرافونه یوازې ستاسو له خپلو ثبتونو جوړېږي.', ur: 'یہ اپنے آپ کو سمجھنے کا ایک ذاتی ذریعہ ہے، کلینیکل جائزہ نہیں۔ گراف صرف آپ کے اپنے اندراجات سے بنتے ہیں۔', en: 'A personal reflection tool, not a clinical assessment. The charts are drawn only from what you have saved.' }} />

      {/* Check-in */}
      <section className="glass-card rounded-3xl p-5 mb-6">
        <h2 className="text-lg font-bold text-ocean-700 mb-3">{tr({ ps: 'نن څنګه یاست؟', ur: 'آج آپ کیسا محسوس کر رہے ہیں؟', en: 'How are you feeling today?' })}</h2>
        <div className="grid grid-cols-5 gap-2 mb-4">
          {[5, 4, 3, 2, 1].map((s) => (
            <button key={s} onClick={() => setMood(s)} aria-pressed={mood === s}
              className={`flex flex-col items-center gap-1 py-2 rounded-2xl border ${mood === s ? 'border-calm-500 bg-calm-50' : 'border-[#e4e6dd] bg-white'}`}>
              <MoodFace score={s} className="w-10 h-10" />
              <span className="text-[11px] font-semibold text-ocean-700 text-center leading-tight">{tr(MOOD_LABELS[s])}</span>
            </button>
          ))}
        </div>

        {mood && (
          <>
            <p className="text-sm text-gray-500 mb-3">{tr({ ps: 'لاندې پوښتنې اختیاري دي.', ur: 'نیچے والے سوالات اختیاری ہیں۔', en: 'The questions below are optional.' })}</p>
            {SCALES.map((sc) => (
              <div key={sc.key} className="mb-3">
                <p className="text-gray-700 mb-1">{tr(sc.q)}</p>
                <div className="flex items-center gap-1" role="group" aria-label={tr(sc.q)}>
                  <span className="text-xs text-gray-500 w-14">{tr(sc.low)}</span>
                  {[1, 2, 3, 4, 5].map((v) => (
                    <button key={v} onClick={() => setExtras({ ...extras, [sc.key]: extras[sc.key] === v ? undefined : v })} aria-pressed={extras[sc.key] === v}
                      className={`w-10 h-10 min-h-0 rounded-full border text-sm font-bold ${extras[sc.key] === v ? 'bg-calm-600 border-calm-600 text-white' : 'bg-white border-[#e4e6dd] text-ocean-700'}`}>{v}</button>
                  ))}
                  <span className="text-xs text-gray-500 w-14 text-end">{tr(sc.high)}</span>
                </div>
              </div>
            ))}
            <p className="text-gray-700 mb-1">{tr({ ps: 'ستاسو په مزاج څه اغېز کوي؟', ur: 'آپ کے موڈ پر کیا اثر ڈال رہا ہے؟', en: 'What is affecting your mood?' })}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {FACTORS.map((f) => (
                <button key={f.id} onClick={() => setFactors(factors.includes(f.id) ? factors.filter((x) => x !== f.id) : [...factors, f.id])} aria-pressed={factors.includes(f.id)}
                  className={`px-3 py-1.5 rounded-full border text-sm ${factors.includes(f.id) ? 'bg-ocean-600 border-ocean-600 text-white' : 'bg-white border-[#e4e6dd] text-ocean-700'}`}>{tr(f.label)}</button>
              ))}
            </div>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} dir={dir}
              placeholder={tr({ ps: 'یوه یادونه (اختیاري)', ur: 'کوئی بات لکھیں (اختیاری)', en: 'A note for yourself (optional)' })}
              className="w-full rounded-2xl border border-[#e4e6dd] bg-lavender-50 p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-calm-400" />
            <button onClick={save} className="w-full bg-ocean-700 hover:bg-ocean-800 text-white py-3 rounded-full text-lg font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{tr({ ps: 'خوندي کړئ', ur: 'محفوظ کریں', en: 'Save' })}</button>
          </>
        )}
        {savedMsg && <p role="status" className="mt-3 text-calm-700 font-semibold">{tr({ ps: 'خوندي شو. مننه!', ur: 'محفوظ ہو گیا۔ شکریہ!', en: 'Saved. Thank you!' })}</p>}
      </section>

      {/* Dashboard */}
      <div className="flex gap-2 mb-3" role="group">
        {[7, 30].map((r) => (
          <button key={r} onClick={() => setRange(r as 7 | 30)} aria-pressed={range === r}
            className={`px-4 py-2 rounded-full border text-sm font-semibold ${range === r ? 'bg-ocean-700 border-calm-600 text-white' : 'bg-white border-[#e4e6dd] text-ocean-700'} shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]`}>
            {r === 7 ? tr({ ps: 'اونۍ', ur: 'ہفتہ', en: 'Week' }) : tr({ ps: 'میاشت', ur: 'مہینہ', en: 'Month' })}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        <section className="glass-card rounded-2xl p-4">
          <h3 className="font-bold text-ocean-700 mb-2">{tr({ ps: 'مزاج', ur: 'موڈ', en: 'Mood' })}</h3>
          {moodVals.every((v) => v === null)
            ? <p className="text-sm text-gray-500 py-6 text-center" data-testid="mood-chart-empty">{tr({ ps: 'په دې ورځو کې لا هیڅ ثبت نشته. ګراف یوازې ستاسو له خپلو ثبتونو جوړېږي.', ur: 'ان دنوں میں ابھی کوئی اندراج نہیں۔ گراف صرف آپ کے اپنے اندراجات سے بنتا ہے۔', en: 'No check-ins in these days yet. The chart is drawn only from your own entries.' })}</p>
            : <BarChart days={days} values={moodVals} max={5} color="#3f9e8f" label={tr({ ps: 'د مزاج ګراف', ur: 'موڈ کا گراف', en: 'Mood chart' })} />}
          <p className="text-xs text-gray-500 mt-1">{tr({ ps: 'لوړ = ښه مزاج · ټکی = هغه ورځ چې ثبت نه لري (دا سمه ده)', ur: 'اونچا = بہتر موڈ · نقطہ = وہ دن جس کا اندراج نہیں (یہ ٹھیک ہے)', en: 'Higher = better mood · dot = a day with no check-in (that is fine)' })}</p>
        </section>
        <section className="glass-card rounded-2xl p-4">
          <h3 className="font-bold text-ocean-700 mb-2">{tr({ ps: 'خوب', ur: 'نیند', en: 'Sleep' })}</h3>
          {sleepVals.every((v) => v === null)
            ? <p className="text-sm text-gray-500 py-6 text-center">{tr({ ps: 'لا د خوب هیڅ ځواب نشته. د مزاج د ثبت پر مهال «خوب مو څنګه و؟» ته ځواب ورکړئ.', ur: 'ابھی نیند کا کوئی جواب نہیں۔ موڈ درج کرتے وقت «نیند کیسی رہی؟» کا جواب دیں۔', en: 'No sleep answers yet. Answer “How did you sleep?” when you check in.' })}</p>
            : <BarChart days={days} values={sleepVals} max={5} color="#7aa7e0" label={tr({ ps: 'د خوب ګراف', ur: 'نیند کا گراف', en: 'Sleep chart' })} />}
          <p className="text-xs text-gray-500 mt-1">{tr({ ps: 'لوړ = ښه خوب', ur: 'اونچا = بہتر نیند', en: 'Higher = slept better' })}</p>
        </section>
      </div>

      <section className="glass-card rounded-2xl p-4 mb-6">
        <h3 className="font-bold text-ocean-700 mb-2">{tr({ ps: 'بشپړ شوي فعالیتونه', ur: 'مکمل کی گئی سرگرمیاں', en: 'Completed activities' })} ({actsInRange.length})</h3>
        {actCounts.length === 0 ? (
          <p className="text-gray-500 text-sm">{tr({ ps: 'لا هیڅ نشته. هر وخت چې وغواړئ پیل کړئ.', ur: 'ابھی کچھ نہیں۔ جب چاہیں شروع کریں۔', en: 'Nothing yet. Start whenever you like.' })}</p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {actCounts.map(([k, n]) => <li key={k} className="rounded-full bg-calm-50 border border-calm-200 px-3 py-1 text-sm text-calm-800">{tr(ACT_LABELS[k as ActivityKind])} · {n}</li>)}
          </ul>
        )}
        {acts.length > 0 && (!confirmActs ? (
          <button data-testid="acts-clear" onClick={() => setConfirmActs(true)} className="mt-3 text-sm text-red-600 font-semibold underline">{tr({ ps: 'د فعالیتونو تاریخچه پاکه کړئ', ur: 'سرگرمیوں کا ریکارڈ حذف کریں', en: 'Clear activity history' })}</button>
        ) : (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-red-700">{tr({ ps: 'ستاسو باغ پاتې کیږي. ډاډه یاست؟', ur: 'آپ کا باغ برقرار رہے گا۔ کیا آپ کو یقین ہے؟', en: 'Your garden is kept. Are you sure?' })}</span>
            <button data-testid="acts-clear-yes" onClick={clearActs} className="bg-red-500 text-white rounded-xl px-4 py-2 font-bold">{tr({ ps: 'هو', ur: 'ہاں', en: 'Yes' })}</button>
            <button onClick={() => setConfirmActs(false)} className="bg-white border border-[#e4e6dd] rounded-xl px-4 py-2">{tr({ ps: 'نه', ur: 'نہیں', en: 'No' })}</button>
          </div>
        ))}
      </section>

      {reflections.length > 0 && (
        <section className="mb-6">
          <h3 className="font-bold text-ocean-700 mb-2">{tr({ ps: 'ستاسو یادښتونه', ur: 'آپ کے خیالات', en: 'Your reflections' })}</h3>
          <div className="space-y-2">
            {reflections.map((e, i) => (
              <div key={i} className="glass-card rounded-2xl p-3 flex gap-3">
                <MoodFace score={e.mood} className="w-8 h-8 flex-shrink-0" />
                <div><p className="text-xs text-gray-500">{when(e)}</p><p className="text-gray-700">{e.note}</p></div>
              </div>
            ))}
          </div>
        </section>
      )}

      {entries.length > 0 && (
        <section className="mb-6">
          <h3 className="font-bold text-ocean-700 mb-2">{tr({ ps: 'ټول ثبتونه', ur: 'تمام اندراجات', en: 'All check-ins' })}</h3>
          <div className="space-y-2">
            {(showAll ? entries : entries.slice(0, 30)).map((e, i) => (
              <div key={i} data-testid="mood-entry" data-mood={e.mood} className="glass-card rounded-2xl p-3 flex items-center gap-3">
                <MoodFace score={e.mood} className="w-8 h-8 flex-shrink-0" />
                <span className="flex-1 text-sm text-gray-600">{tr(MOOD_LABELS[e.mood] ?? MOOD_LABELS[3])} · {when(e)}</span>
                <button data-testid="mood-delete" onClick={() => remove(i)} className="text-sm text-red-600 px-2" aria-label={tr({ ps: 'پاک کړئ', ur: 'حذف کریں', en: 'Delete' })}>✕</button>
              </div>
            ))}
          </div>
          {entries.length > 30 && !showAll && (
            <button onClick={() => setShowAll(true)} className="mt-3 me-4 text-ocean-700 font-semibold underline">{tr({ ps: `ټول ${entries.length} ثبتونه وښایاست`, ur: `تمام ${entries.length} اندراجات دکھائیں`, en: `Show all ${entries.length} check-ins` })}</button>
          )}
          {!confirmClear ? (
            <button onClick={() => setConfirmClear(true)} className="mt-3 text-red-600 font-semibold underline">{tr({ ps: 'د مزاج او فعالیتونو ټول ثبتونه پاک کړئ', ur: 'تمام موڈ اور سرگرمیوں کا ریکارڈ حذف کریں', en: 'Delete all mood check-ins and activity history' })}</button>
          ) : (
            <div className="mt-3 flex items-center gap-2">
              <span className="text-red-700">{tr({ ps: 'ډاډه یاست؟', ur: 'کیا آپ کو یقین ہے؟', en: 'Are you sure?' })}</span>
              <button onClick={clearAll} className="bg-red-500 text-white rounded-xl px-4 py-2 font-bold">{tr({ ps: 'هو', ur: 'ہاں', en: 'Yes' })}</button>
              <button onClick={() => setConfirmClear(false)} className="bg-white border border-[#e4e6dd] rounded-xl px-4 py-2">{tr({ ps: 'نه', ur: 'نہیں', en: 'No' })}</button>
            </div>
          )}
        </section>
      )}

      <p className="text-xs text-gray-500 leading-relaxed">
        {tr({
          ps: 'دا یوازې ستاسو د خپل ځان لپاره یادښت دی او یوازې په دې ټیلیفون کې ساتل کیږي. دا تشخیص نه دی. که ډېرې ورځې خپه یاست، له ډاکټر یا باوري کس سره خبرې وکړئ.',
          ur: 'یہ صرف آپ کے اپنے لیے ریکارڈ ہے اور صرف اسی فون پر محفوظ ہے۔ یہ تشخیص نہیں ہے۔ اگر کئی دن سے اداس ہیں تو ڈاکٹر یا کسی قابلِ اعتماد شخص سے بات کریں۔',
          en: 'This is a record just for you, kept only on this phone. It is not a diagnosis. If you have felt low for many days, talk to a doctor or someone you trust.',
        })}
      </p>
    </div>
  );
}
