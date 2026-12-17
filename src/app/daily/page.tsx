'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Icon from '@/components/Icon';
import { DAILY, dailyFor, DailyActivity } from '@/data/daily';
import { readJSON, writeJSON, todayKey, STORAGE_KEYS } from '@/lib/storage';
import { logActivity } from '@/lib/activity';
import ReminderSettings from '@/components/ReminderSettings';

type DailyLog = Record<string, string[]>; // day -> activity ids done

export default function DailyPage() {
  const { tr, dir } = useLanguage();
  const [today, setToday] = useState<DailyActivity>(DAILY[0]);
  const [log, setLog] = useState<DailyLog>({});
  const [day, setDay] = useState('');
  const [showOther, setShowOther] = useState(false);

  useEffect(() => {
    setToday(dailyFor());
    setDay(todayKey());
    setLog(readJSON<DailyLog>(STORAGE_KEYS.daily, {}));
  }, []);

  const doneToday = log[day] ?? [];

  function complete(a: DailyActivity) {
    if (doneToday.includes(a.id)) return;
    const next = { ...log, [day]: [...doneToday, a.id] };
    setLog(next);
    writeJSON(STORAGE_KEYS.daily, next);
    logActivity('daily');
  }

  const totalDone = Object.values(log).reduce((n, ids) => n + ids.length, 0);

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'نن پنځه دقیقې', ur: 'آج کے پانچ منٹ', en: 'Five Minutes for Yourself' }} backHref="/wellness" />

      <ActivityCard a={today} done={doneToday.includes(today.id)} onDone={() => complete(today)} featured />

      <p className="text-sm text-gray-500 mt-3 leading-relaxed">
        {tr({
          ps: 'دا کوچني عادتونه د ورځې د ښه والي لپاره دي. دا د ذهني ناروغۍ درملنه نه ده. که ډېر وخت خپه یاست، له ډاکټر سره خبرې وکړئ.',
          ur: 'یہ چھوٹی عادتیں روزمرہ فلاح کے لیے ہیں۔ یہ ذہنی بیماری کا علاج نہیں۔ اگر آپ کافی عرصے سے اداس ہیں تو ڈاکٹر سے بات کریں۔',
          en: 'These small habits support everyday wellbeing. They are not a treatment for mental illness. If you have felt low for a long time, please talk to a doctor.',
        })}
      </p>

      {totalDone > 0 && (
        <p className="mt-5 rounded-2xl bg-calm-50 border border-calm-200 px-4 py-3 text-calm-800">
          {tr({ ps: `تاسو تر اوسه ${totalDone} ځله د ځان لپاره وخت ایستلی. هره شېبه شمېرل کیږي.`, ur: `آپ اب تک ${totalDone} بار اپنے لیے وقت نکال چکے ہیں۔ ہر لمحہ اہم ہے۔`, en: `You have made time for yourself ${totalDone} times so far. Every moment counts.` })}{' '}
          <Link href="/games/garden" className="underline font-semibold">{tr({ ps: 'خپل باغ وګورئ', ur: 'اپنا باغ دیکھیں', en: 'See your garden' })}</Link>
        </p>
      )}

      <button onClick={() => setShowOther(!showOther)} className="mt-6 font-bold text-ocean-700 underline underline-offset-4" aria-expanded={showOther}>
        {tr({ ps: 'بل فعالیت غوره کړئ', ur: 'کوئی اور سرگرمی چنیں', en: 'Choose a different activity' })}
      </button>
      {showOther && (
        <div className="grid sm:grid-cols-2 gap-3 mt-3">
          {DAILY.filter((a) => a.id !== today.id).map((a) => (
            <ActivityCard key={a.id} a={a} done={doneToday.includes(a.id)} onDone={() => complete(a)} />
          ))}
        </div>
      )}

      <div className="mt-8"><ReminderSettings /></div>
    </div>
  );
}

function ActivityCard({ a, done, onDone, featured }: { a: DailyActivity; done: boolean; onDone: () => void; featured?: boolean }) {
  const { tr } = useLanguage();
  return (
    <article className={`glass-card rounded-3xl p-5 ${featured ? 'border-calm-300' : ''}`}>
      {featured && <p className="text-sm font-bold text-calm-600 mb-1">{tr({ ps: 'د نن فعالیت', ur: 'آج کی سرگرمی', en: 'Today’s activity' })}</p>}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-11 h-11 rounded-2xl bg-lavender-100 text-ocean-700 flex items-center justify-center flex-shrink-0"><Icon name={a.icon} /></div>
        <h2 className={`font-bold text-ocean-700 ${featured ? 'text-xl' : 'text-lg'}`}>{tr(a.title)}</h2>
      </div>
      <p className="text-gray-700 leading-relaxed mb-2">{tr(a.how)}</p>
      <p className="text-sm text-gray-500 leading-relaxed mb-4">{tr(a.why)}</p>
      {a.id === 'nature-sound' && (
        <Link href="/peaceful" className="inline-block mb-3 text-calm-600 font-semibold underline">{tr({ ps: 'پرسکونه شېبې پرانیزئ', ur: 'پرسکون لمحات کھولیں', en: 'Open Peaceful Moments' })}</Link>
      )}
      {(a.id === 'worry' || a.id === 'nature-sound') && (
        <Link href="/peaceful/let-go" className="inline-block mb-3 ms-3 text-calm-600 font-semibold underline">{tr({ ps: 'اندېښنه لرې ته پرېږدئ', ur: 'پریشانی کو دور جانے دیں', en: 'Let a worry drift away' })}</Link>
      )}
      {(a.id === 'worry' || a.id === 'three-good' || a.id === 'goal') && (
        <Link href="/journal" className="inline-block mb-3 ms-3 text-calm-600 font-semibold underline">{tr({ ps: 'په ډایري کې ولیکئ', ur: 'جرنل میں لکھیں', en: 'Write in your journal' })}</Link>
      )}
      <div>
        <button
          data-testid={featured ? 'daily-done' : undefined}
          onClick={onDone}
          disabled={done}
          className={`rounded-full px-5 py-3 font-bold ${done ? 'bg-calm-50 text-calm-700 border border-calm-200' : 'bg-ocean-700 hover:bg-ocean-800 text-white'} shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]`}
        >
          {done ? tr({ ps: '✓ نن مو وکړ', ur: '✓ آج ہو گیا', en: '✓ Done today' }) : tr({ ps: 'ما وکړ', ur: 'میں نے کر لیا', en: 'I did it' })}
        </button>
      </div>
    </article>
  );
}
