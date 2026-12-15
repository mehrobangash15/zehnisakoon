'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import { readJSON, writeJSON, STORAGE_KEYS, todayKey, newId } from '@/lib/storage';
import { logActivity } from '@/lib/activity';

// "What Can I Control Today?": sort worries into what I can influence and what
// I cannot, then choose one small step for each thing I can influence.
// Saved only on this device (zs-control).

type Worry = { id: string; text: string; side?: 'can' | 'cannot'; step?: string };
type Plan = { day: string; worries: Worry[]; done?: boolean };

export default function ControlPage() {
  const { tr, dir } = useLanguage();
  const [plan, setPlan] = useState<Plan>({ day: todayKey(), worries: [] });
  const [draft, setDraft] = useState('');
  const [stage, setStage] = useState<'list' | 'sort' | 'plan' | 'done'>('list');

  useEffect(() => {
    const saved = readJSON<Plan | null>(STORAGE_KEYS.control, null);
    if (saved && saved.day === todayKey()) {
      setPlan(saved);
      if (saved.done) setStage('done');
    }
  }, []);

  const save = (p: Plan) => { setPlan(p); writeJSON(STORAGE_KEYS.control, p); };
  const add = () => {
    const text = draft.trim();
    if (!text) return;
    save({ ...plan, worries: [...plan.worries, { id: newId(), text }] });
    setDraft('');
  };
  const update = (id: string, patch: Partial<Worry>) =>
    save({ ...plan, worries: plan.worries.map((w) => (w.id === id ? { ...w, ...patch } : w)) });
  const remove = (id: string) => save({ ...plan, worries: plan.worries.filter((w) => w.id !== id) });

  const can = plan.worries.filter((w) => w.side === 'can');
  const cannot = plan.worries.filter((w) => w.side === 'cannot');
  const allSorted = plan.worries.length > 0 && plan.worries.every((w) => w.side);

  const finish = () => { save({ ...plan, done: true }); logActivity('control'); setStage('done'); };
  const restart = () => { save({ day: todayKey(), worries: [] }); setStage('list'); };

  const btn = 'rounded-2xl px-4 py-2.5 font-bold';
  return (
    <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'نن زه په څه واک لرم؟', ur: 'آج میرے اختیار میں کیا ہے؟', en: 'What Can I Control Today?' }} backHref="/youth" />

      {stage === 'list' && (
        <section>
          <p className="text-gray-600 leading-relaxed mb-4">{tr({ ps: 'هغه شیان ولیکئ چې نن مو اندېښمن کوي. یو په یو.', ur: 'وہ باتیں لکھیں جو آج آپ کو پریشان کر رہی ہیں۔ ایک ایک کر کے۔', en: 'Write down the things worrying you today, one at a time.' })}</p>
          <div className="flex gap-2 mb-4">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') add(); }}
              maxLength={140}
              aria-label={tr({ ps: 'اندېښنه', ur: 'پریشانی', en: 'Worry' })}
              placeholder={tr({ ps: 'لکه: د سبا ازموینه', ur: 'مثلاً: کل کا امتحان', en: 'e.g. tomorrow’s exam' })}
              className="flex-1 min-w-0 rounded-2xl border border-[#e4e6dd] bg-white px-4 py-2.5"
            />
            <button onClick={add} disabled={!draft.trim()} className={`${btn} bg-ocean-700 text-white disabled:opacity-40`}>{tr({ ps: 'زیات کړئ', ur: 'شامل کریں', en: 'Add' })}</button>
          </div>
          <ul className="space-y-2 mb-5">
            {plan.worries.map((w) => (
              <li key={w.id} className="glass-card rounded-2xl p-3 flex items-center gap-2">
                <span className="flex-1">{w.text}</span>
                <button onClick={() => remove(w.id)} className="text-sm text-gray-500 underline">{tr({ ps: 'لرې کړئ', ur: 'ہٹائیں', en: 'Remove' })}</button>
              </li>
            ))}
          </ul>
          <button onClick={() => setStage('sort')} disabled={plan.worries.length === 0} className={`${btn} bg-calm-600 text-white disabled:opacity-40`}>{tr({ ps: 'بل ګام', ur: 'اگلا قدم', en: 'Next step' })}</button>
        </section>
      )}

      {stage === 'sort' && (
        <section>
          <p className="text-gray-600 leading-relaxed mb-4">{tr({ ps: 'د هرې اندېښنې لپاره: ایا تاسو پرې لږ تر لږه یو څه اغېز کولی شئ؟', ur: 'ہر پریشانی کے لیے: کیا آپ اس پر کچھ نہ کچھ اثر ڈال سکتے ہیں؟', en: 'For each worry: can you influence it, even a little?' })}</p>
          <ul className="space-y-3 mb-5">
            {plan.worries.map((w) => (
              <li key={w.id} className="glass-card rounded-2xl p-3">
                <p className="font-semibold mb-2">{w.text}</p>
                <div className="flex flex-wrap gap-2">
                  {(['can', 'cannot'] as const).map((s) => (
                    <button
                      key={s}
                      aria-pressed={w.side === s}
                      onClick={() => update(w.id, { side: s })}
                      className={`rounded-full px-3 py-2 text-sm font-bold border ${w.side === s ? 'bg-ocean-700 text-white border-ocean-700' : 'bg-white border-[#e4e6dd] text-gray-700'} shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]`}
                    >
                      {s === 'can'
                        ? tr({ ps: 'زه پرې اغېز کولی شم', ur: 'میں اثر ڈال سکتا/سکتی ہوں', en: 'I can influence this' })
                        : tr({ ps: 'زما په واک کې نه دی', ur: 'میرے اختیار میں نہیں', en: 'Outside my control' })}
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <div className="flex gap-2">
            <button onClick={() => setStage('list')} className={`${btn} bg-white border border-[#e4e6dd]`}>{tr({ ps: 'شاته', ur: 'واپس', en: 'Back' })}</button>
            <button onClick={() => setStage('plan')} disabled={!allSorted} className={`${btn} bg-calm-600 text-white disabled:opacity-40`}>{tr({ ps: 'بل ګام', ur: 'اگلا قدم', en: 'Next step' })}</button>
          </div>
        </section>
      )}

      {stage === 'plan' && (
        <section>
          {can.length > 0 && (
            <>
              <h2 className="font-bold text-ocean-700 mb-2">{tr({ ps: 'یو کوچنی ګام', ur: 'ایک چھوٹا قدم', en: 'One small step' })}</h2>
              <p className="text-sm text-gray-600 mb-3">{tr({ ps: 'د هر یوه لپاره یو کوچنی کار ولیکئ چې نن یې کولی شئ.', ur: 'ہر ایک کے لیے ایک چھوٹا کام لکھیں جو آج کر سکیں۔', en: 'For each, write one small thing you could do today.' })}</p>
              <ul className="space-y-3 mb-5">
                {can.map((w) => (
                  <li key={w.id} className="glass-card rounded-2xl p-3">
                    <label className="block font-semibold mb-2" htmlFor={`s-${w.id}`}>{w.text}</label>
                    <input id={`s-${w.id}`} value={w.step ?? ''} maxLength={140} onChange={(e) => update(w.id, { step: e.target.value })} className="w-full rounded-2xl border border-[#e4e6dd] bg-white px-3 py-2" placeholder={tr({ ps: 'لکه: ۳۰ دقیقې لوست', ur: 'مثلاً: ۳۰ منٹ پڑھائی', en: 'e.g. study for 30 minutes' })} />
                  </li>
                ))}
              </ul>
            </>
          )}
          {cannot.length > 0 && (
            <div className="rounded-2xl bg-lavender-100 p-4 mb-5 text-gray-700 leading-relaxed">
              <p className="font-bold mb-1">{tr({ ps: 'هغه چې ستاسو په واک کې نه دي', ur: 'جو آپ کے اختیار میں نہیں', en: 'What is outside your control' })}</p>
              <ul className="list-disc ps-5 mb-2">{cannot.map((w) => <li key={w.id}>{w.text}</li>)}</ul>
              <p className="text-sm">{tr({ ps: 'دا سمه ده چې دا یو څه وخت ته پرېږدئ. یوه اوږده ساه واخلئ او پر هغه څه تمرکز وکړئ چې کولی یې شئ.', ur: 'انہیں کچھ دیر کے لیے چھوڑ دینا ٹھیک ہے۔ ایک لمبی سانس لیں اور اس پر توجہ دیں جو آپ کر سکتے ہیں۔', en: 'It is okay to set these aside for now. Take a slow breath and focus on what you can do.' })}</p>
            </div>
          )}
          <div className="flex gap-2">
            <button onClick={() => setStage('sort')} className={`${btn} bg-white border border-[#e4e6dd]`}>{tr({ ps: 'شاته', ur: 'واپس', en: 'Back' })}</button>
            <button onClick={finish} className={`${btn} bg-calm-600 text-white`}>{tr({ ps: 'زما پلان خوندي کړئ', ur: 'میرا پلان محفوظ کریں', en: 'Save my plan' })}</button>
          </div>
        </section>
      )}

      {stage === 'done' && (
        <section>
          <p className="text-lg font-bold text-calm-600 mb-3">{tr({ ps: 'ښه کار مو وکړ. ستاسو د نن پلان:', ur: 'بہت اچھا۔ آج کا آپ کا پلان:', en: 'Well done. Your plan for today:' })}</p>
          <ul className="space-y-2 mb-5" data-testid="control-plan">
            {can.map((w) => (
              <li key={w.id} className="glass-card rounded-2xl p-3"><b>{w.text}</b>{w.step ? <span className="block text-gray-600">→ {w.step}</span> : null}</li>
            ))}
            {can.length === 0 && <li className="text-gray-600">{tr({ ps: 'نن یوازې ځان ته مهربان اوسئ.', ur: 'آج بس اپنے ساتھ نرمی کریں۔', en: 'Today, simply be kind to yourself.' })}</li>}
          </ul>
          <div className="flex flex-wrap gap-2">
            <button onClick={restart} className={`${btn} bg-white border border-[#e4e6dd]`}>{tr({ ps: 'بیا پیل کړئ', ur: 'دوبارہ شروع کریں', en: 'Start again' })}</button>
            <Link href="/games/breathing" className={`${btn} bg-ocean-700 text-white`}>{tr({ ps: 'لږ آرامه ساه', ur: 'تھوڑی پرسکون سانس', en: 'A few calm breaths' })}</Link>
          </div>
        </section>
      )}

      <p className="text-xs text-gray-500 mt-8">{tr({ ps: 'دا یوازې ستاسو په ټیلیفون کې ساتل کیږي او هره ورځ نوی پیلیږي.', ur: 'یہ صرف آپ کے فون پر محفوظ ہوتا ہے اور ہر روز نیا شروع ہوتا ہے۔', en: 'Saved only on this phone, and starts fresh each day.' })}</p>
    </div>
  );
}
