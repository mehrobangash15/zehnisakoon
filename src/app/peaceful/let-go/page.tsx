'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import { logActivity } from '@/lib/activity';

/*
 * "Let a worry drift away": a one-minute pause for a busy mind.
 * The person types one worry (or just keeps it in mind), it is placed inside a
 * small light, and the light slowly shrinks and drifts away while short calming
 * lines appear. Original wording and visuals for ZehniSakoon.
 *
 * Privacy: the typed worry lives only in React state on this screen. It is never
 * written to storage, the URL, analytics or logs, and it is cleared at the end.
 */

const DURATION = 60; // seconds

const LINES: { at: number; text: L }[] = [
  { at: 2, text: { ps: 'ورو ساه واخلئ. اړینه نه ده چې دا همدا اوس حل کړئ.', ur: 'آہستہ سانس لیں۔ اسے ابھی حل کرنا ضروری نہیں۔', en: 'Breathe slowly. You do not have to solve this right now.' } },
  { at: 12, text: { ps: 'فکر حقیقت نه دی. وګورئ چې دا څنګه کوچنی کېږي.', ur: 'خیال حقیقت نہیں ہوتا۔ اسے چھوٹا ہوتے دیکھیں۔', en: 'A thought is not a fact. Watch this one grow smaller.' } },
  { at: 22, text: { ps: 'اوږې ښکته پرېږدئ او ژامه نرمه کړئ.', ur: 'کندھے ڈھیلے چھوڑیں اور جبڑا نرم کریں۔', en: 'Let your shoulders drop and your jaw soften.' } },
  { at: 32, text: { ps: 'که مهم وي، وروسته یې بیا کتلی شئ. اوس یې لرې ته پرېږدئ.', ur: 'اگر یہ اہم ہے تو بعد میں دوبارہ دیکھ سکتے ہیں۔ ابھی اسے دور جانے دیں۔', en: 'If it matters, you can come back to it later. For now, let it drift.' } },
  { at: 42, text: { ps: 'شاوخوا پراخ او چوپ ځای ته پام وکړئ.', ur: 'اس کے اردگرد کی کھلی، خاموش جگہ کو محسوس کریں۔', en: 'Notice the wide, quiet space around it.' } },
  { at: 52, text: { ps: 'تاسو دلته یاست او ساه اخلئ. اوس لپاره همدومره بس دی.', ur: 'آپ یہاں ہیں اور سانس لے رہے ہیں۔ ابھی کے لیے اتنا کافی ہے۔', en: 'You are here, and you are breathing. That is enough for now.' } },
];

// Fixed, sparse points of light for the sky (no symbols, just small dots).
const DOTS = [
  [8, 12, 2], [22, 30, 1.5], [35, 8, 2], [48, 22, 1], [63, 10, 2], [77, 28, 1.5], [90, 14, 2],
  [12, 62, 1.5], [28, 80, 1], [55, 70, 1.5], [70, 86, 2], [86, 66, 1], [94, 88, 1.5], [42, 92, 1],
];

const BTN = 'bg-ocean-700 text-white rounded-full px-6 py-3 font-bold min-h-[44px]';
const BTN_LIGHT = 'bg-white border border-[#e4e6dd] text-ocean-700 rounded-full px-6 py-3 font-bold min-h-[44px]';

type Phase = 'intro' | 'drift' | 'done';

export default function LetGoPage() {
  const { tr, dir } = useLanguage();
  const [phase, setPhase] = useState<Phase>('intro');
  const [mode, setMode] = useState<'type' | 'mind'>('type');
  const [worry, setWorry] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const [still, setStill] = useState(false);
  const startedAt = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setStill(mq.matches);
    const on = () => setStill(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    if (phase !== 'drift') return;
    startedAt.current = Date.now();
    const id = setInterval(() => {
      const s = (Date.now() - startedAt.current) / 1000;
      if (s >= DURATION) { clearInterval(id); finish(); } else setElapsed(s);
    }, 250);
    return () => clearInterval(id);
  }, [phase]);

  function begin() { setElapsed(0); setPhase('drift'); window.scrollTo({ top: 0 }); }
  function finish() { setWorry(''); setElapsed(DURATION); setPhase('done'); logActivity('relax'); }
  function stop() { setWorry(''); setElapsed(0); setPhase('intro'); }
  function again() { setWorry(''); setElapsed(0); setPhase('intro'); }

  const p = Math.min(1, elapsed / DURATION);
  const eased = 1 - Math.pow(1 - p, 1.6);
  const line = [...LINES].reverse().find((l) => elapsed >= l.at);
  const orbStyle: React.CSSProperties = still
    ? { opacity: p < 0.85 ? 1 - p * 0.7 : Math.max(0, (1 - p) * 2) }
    : { transform: `translateY(${-eased * 34}%) scale(${1 - eased * 0.94})`, opacity: p < 0.85 ? 1 : Math.max(0, (1 - p) / 0.15) };
  const left = Math.max(0, Math.ceil(DURATION - elapsed));

  return (
    <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
      {phase !== 'drift' && <PageHeader
        title={{ ps: 'اندېښنه لرې ته پرېږدئ', ur: 'پریشانی کو دور جانے دیں', en: 'Let a worry drift away' }}
        backHref="/peaceful"
        intro={{
          ps: 'د بوخت ذهن لپاره یوه دقیقه دمه. یوه اندېښنه په یوه کوچنۍ رڼا کې کېږدئ او وګورئ چې څنګه اسمان ته لرې ځي.',
          ur: 'مصروف ذہن کے لیے ایک منٹ کا وقفہ۔ ایک پریشانی کو ایک چھوٹی سی روشنی میں رکھیں اور اسے آسمان میں دور جاتا دیکھیں۔',
          en: 'A one-minute pause for a busy mind. Put one worry into a small light and watch it drift away into the sky.',
        }}
      />}

      {phase === 'intro' && (
        <div className="glass-card rounded-3xl p-6 animate-fade-in" data-testid="letgo-intro">
          <fieldset className="mb-4">
            <legend className="font-bold text-ocean-700 mb-2">{tr({ ps: 'څنګه یې کوئ؟', ur: 'آپ کیسے کرنا چاہیں گے؟', en: 'How would you like to do it?' })}</legend>
            <div className="flex flex-wrap gap-2">
              {([['type', { ps: 'ویې لیکئ', ur: 'لکھ کر', en: 'Type it' }], ['mind', { ps: 'په زړه کې یې وساتئ', ur: 'دل میں رکھ کر', en: 'Keep it in my mind' }]] as const).map(([m, label]) => (
                <button key={m} data-testid={`letgo-mode-${m}`} aria-pressed={mode === m} onClick={() => setMode(m)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold border min-h-[44px] ${mode === m ? 'bg-ocean-700 text-white border-ocean-700' : 'bg-white text-ocean-700 border-[#e4e6dd]'}`}>{tr(label)}</button>
              ))}
            </div>
          </fieldset>

          {mode === 'type' ? (
            <label className="block mb-2">
              <span className="block text-gray-700 mb-1">{tr({ ps: 'ستاسو اندېښنه، په څو کلمو کې (اختیاري)', ur: 'آپ کی پریشانی، چند الفاظ میں (اختیاری)', en: 'Your worry, in a few words (optional)' })}</span>
              <textarea data-testid="letgo-text" value={worry} onChange={(e) => setWorry(e.target.value)} maxLength={120} rows={2}
                autoComplete="off" autoCorrect="off" spellCheck={false} dir="auto"
                className="w-full rounded-2xl border p-3 text-lg bg-white" />
            </label>
          ) : (
            <p className="text-gray-700 mb-2" data-testid="letgo-mind-note">{tr({ ps: 'اندېښنه په ذهن کې راوړئ. لیکلو یا ویلو ته اړتیا نشته.', ur: 'پریشانی کو ذہن میں لائیں۔ لکھنے یا بولنے کی ضرورت نہیں۔', en: 'Bring the worry to mind. You do not need to write it or say it.' })}</p>
          )}

          <p className="text-sm text-gray-500 mb-5" data-testid="letgo-privacy">{tr({
            ps: 'څه چې ولیکئ، یوازې په همدې پاڼه پاتې کېږي. نه ساتل کېږي او نه چېرته لېږل کېږي، او په پای کې ورکېږي.',
            ur: 'جو آپ لکھیں گے وہ صرف اسی اسکرین پر رہے گا۔ نہ محفوظ ہوگا نہ کہیں بھیجا جائے گا، اور آخر میں مٹ جائے گا۔',
            en: 'What you type stays on this screen only. It is never saved or sent anywhere, and it disappears at the end.',
          })}</p>
          <button data-testid="letgo-start" onClick={begin} className={BTN}>{tr({ ps: 'پیل (۱ دقیقه)', ur: 'شروع کریں (۱ منٹ)', en: 'Begin (1 minute)' })}</button>
        </div>
      )}

      {phase === 'drift' && (
        <div className="animate-fade-in">
          <div className="letgo-sky relative overflow-hidden rounded-3xl h-[64vh] min-h-[340px] max-h-[560px]" data-testid="letgo-sky">
            {DOTS.map(([x, y, r], i) => (
              <span key={i} aria-hidden="true" className="letgo-dot absolute rounded-full bg-white" style={{ left: `${x}%`, top: `${y}%`, width: r * 2, height: r * 2, animationDelay: `${(i % 5) * 0.9}s` }} />
            ))}
            <div className="absolute inset-0 flex items-center justify-center pb-16" aria-hidden="true">
              <div className="letgo-orb flex items-center justify-center text-center rounded-full w-52 h-52 sm:w-60 sm:h-60 p-6" style={orbStyle} data-testid="letgo-orb">
                {mode === 'type' && worry.trim() && <span className="text-[#263a32] font-semibold leading-snug break-words line-clamp-4" dir="auto">{worry}</span>}
              </div>
            </div>
            <p key={line?.at ?? -1} className="absolute inset-x-0 bottom-0 px-5 pb-6 text-lg sm:text-xl leading-relaxed text-[#f6efd2] text-center min-h-[4.5rem] animate-fade-in" data-testid="letgo-line">{line ? tr(line.text) : ''}</p>
          </div>
          <p className="sr-only" aria-live="polite">{line ? tr(line.text) : ''}</p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <span className="text-sm text-gray-500 tabular-nums" data-testid="letgo-time">{`0:${String(left).padStart(2, '0')}`}</span>
            <button onClick={stop} className={BTN_LIGHT} data-testid="letgo-stop">{tr({ ps: 'ودروئ', ur: 'بند کریں', en: 'Stop' })}</button>
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div className="glass-card rounded-3xl p-6 text-center animate-fade-in" data-testid="letgo-done">
          <h2 className="text-2xl font-bold text-ocean-700 mb-3">{tr({ ps: 'لرې لاړه', ur: 'یہ دور چلی گئی', en: 'It has drifted away' })}</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">{tr({
            ps: 'وګورئ چې اوس څنګه احساس کوئ. کېدای شي اندېښنه لا وي، او دا سمه ده. که بیا بیا راځي یا ډېره درنه وي، له یو باوري کس سره خبرې مرسته کولی شي.',
            ur: 'دیکھیں کہ اب کیسا محسوس ہو رہا ہے۔ ہو سکتا ہے پریشانی ابھی بھی ہو، اور یہ ٹھیک ہے۔ اگر یہ بار بار آئے یا بہت بھاری لگے تو کسی قابلِ اعتماد شخص سے بات کرنا مدد دے سکتا ہے۔',
            en: 'Notice how you feel now. The worry may still be there, and that is okay. If it keeps coming back or feels too heavy, talking to someone you trust can help.',
          })}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={again} className={BTN} data-testid="letgo-again">{tr({ ps: 'بله اندېښنه', ur: 'ایک اور پریشانی', en: 'Another worry' })}</button>
            <Link href="/peaceful" className={BTN_LIGHT}>{tr({ ps: 'پرسکونو شېبو ته', ur: 'پرسکون لمحات', en: 'Peaceful Moments' })}</Link>
          </div>
          <p className="text-sm text-gray-500 mt-5">
            <Link href="/support" className="underline text-calm-700">{tr({ ps: 'اوس له چا سره خبرې ته اړتیا لرئ؟ مرسته ومومئ', ur: 'ابھی کسی سے بات کرنی ہے؟ مدد حاصل کریں', en: 'Need to talk to someone now? Get help' })}</Link>
          </p>
        </div>
      )}
    </div>
  );
}
