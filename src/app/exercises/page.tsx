'use client';

import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import ReviewNotice from '@/components/ReviewNotice';
import { logActivity } from '@/lib/activity';
import { L } from '@/lib/LanguageContext';
import { NO_WRITING_NOTE } from '@/data/guided';

type Exercise = 'breathing' | 'grounding' | 'muscle' | 'thinking';

const BreathIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10z" />
    <path d="M8 12s1-3 4-3 4 3 4 3-1 3-4 3-4-3-4-3z" />
  </svg>
);

const TreeIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22V8" />
    <path d="M5 12l7-10 7 10" />
    <path d="M8 17l4-6 4 6" />
  </svg>
);

const BodyIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5" r="3" />
    <path d="M12 8v8M8 11h8M9 22l3-6 3 6" />
  </svg>
);

const BrainIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.3 4.7 3.3 6L12 22l3.7-7c2-1.3 3.3-3.5 3.3-6a7 7 0 0 0-7-7z" />
    <path d="M12 6v4M10 10h4" />
  </svg>
);

export default function ExercisesPage() {
  const { t, tr, dir } = useLanguage();
  const [active, setActiveState] = useState<Exercise | null>(null);

  // Allow links such as /exercises#breathing
  useEffect(() => {
    const h = window.location.hash.replace('#', '');
    if (['breathing', 'grounding', 'muscle', 'thinking'].includes(h)) setActiveState(h as Exercise);
  }, []);
  function setActive(e: Exercise | null) {
    setActiveState(e);
    history.replaceState(null, '', e ? `#${e}` : '/exercises');
    window.scrollTo(0, 0);
  }

  const exercises: { key: Exercise; icon: React.ReactNode; titleKey: string; descKey: string; gradient: string }[] = [
    { key: 'breathing', icon: <BreathIcon />, titleKey: 'exBreathing', descKey: 'exBreathingDesc', gradient: 'from-ocean-400 to-ocean-600' },
    { key: 'grounding', icon: <TreeIcon />, titleKey: 'exGrounding', descKey: 'exGroundingDesc', gradient: 'from-calm-500 to-calm-700' },
    { key: 'muscle', icon: <BodyIcon />, titleKey: 'exMuscle', descKey: 'exMuscleDesc', gradient: 'from-lavender-400 to-lavender-600' },
    { key: 'thinking', icon: <BrainIcon />, titleKey: 'exThinking', descKey: 'exThinkingDesc', gradient: 'from-sunset-400 to-sunset-600' },
  ];

  if (active === 'breathing') return <BreathingExercise onBack={() => setActive(null)} />;
  if (active === 'grounding') return <GroundingExercise onBack={() => setActive(null)} />;
  if (active === 'muscle') return <MuscleExercise onBack={() => setActive(null)} />;
  if (active === 'thinking') return <ThinkingExercise onBack={() => setActive(null)} />;

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuExercises" />
      <ReviewNotice area="exercises" updated="2026-12-15" />
      <p className="text-gray-600 leading-relaxed">{tr({
        ps: 'دا تمرینونه کېدای شي له ځینو خلکو سره د آرامۍ یا تمرکز مرسته وکړي. هر چا ته یو شان اغېز نه کوي. که ناارامه شوئ، هر وخت ودرېږئ. دا د درملنې ځای نه نیسي.',
        ur: 'یہ مشقیں کچھ لوگوں کو سکون یا توجہ میں مدد دے سکتی ہیں۔ ہر کسی پر ایک جیسا اثر نہیں ہوتا۔ بے آرامی ہو تو کسی بھی وقت رک جائیں۔ یہ علاج کا متبادل نہیں۔',
        en: 'These exercises may help some people feel calmer or more focused. They do not work the same way for everyone. Stop at any time if you feel uncomfortable. They are not a replacement for treatment.',
      })}</p>

      <div className="space-y-3 mt-6 stagger-children">
        {exercises.map((ex) => (
          <button
            key={ex.key}
            onClick={() => setActive(ex.key)}
            className="w-full text-start glass-card rounded-3xl p-5 flex items-center gap-4 active:scale-[0.98] transition-all duration-300"
          >
            <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-lavender-100 flex items-center justify-center text-ocean-700`}>
              {ex.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-800">{t(ex.titleKey)}</h3>
              <p className="text-sm text-gray-500 mt-0.5">{t(ex.descKey)}</p>
            </div>
            <svg className={`w-5 h-5 text-gray-500 flex-shrink-0 ${dir === 'rtl' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ===== Shared bits ===== */
const BTN = 'bg-ocean-700 hover:bg-ocean-800 text-white px-8 py-3.5 rounded-full text-lg font-bold transition-all duration-300 active:scale-95 shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]';
const BTN_LIGHT = 'bg-white border border-[#e4e6dd] text-ocean-700 px-6 py-3 rounded-full text-base font-bold';

function BackLink({ onBack }: { onBack: () => void }) {
  const { tr, dir } = useLanguage();
  return (
    <div className="text-center mt-8">
      <button onClick={onBack} className="text-calm-700 text-base font-semibold hover:text-calm-800 inline-flex items-center gap-1 min-h-[44px]">
        <span aria-hidden="true">{dir === 'rtl' ? '→' : '←'}</span> {tr({ ps: 'ټول تمرینونه', ur: 'تمام مشقیں', en: 'All exercises' })}
      </button>
    </div>
  );
}

function StopNote({ text }: { text: L }) {
  const { tr } = useLanguage();
  return <p className="mt-6 text-sm text-gray-600 text-center max-w-sm mx-auto leading-relaxed">{tr(text)}</p>;
}

/* ===== BREATHING EXERCISE =====
 * No breath-holding. The pace is a gentle suggestion: in, then a slightly
 * longer out. Users can choose a slower or quicker pace, pause, resume and
 * stop at any time, and are told to breathe naturally if counting feels hard.
 */
type Pace = { id: 'gentle' | 'slow' | 'quick'; inhale: number; exhale: number; label: L };
const PACES: Pace[] = [
  { id: 'quick', inhale: 3, exhale: 4, label: { ps: 'لنډ (۳ دننه، ۴ بهر)', ur: 'مختصر (۳ اندر، ۴ باہر)', en: 'Shorter (3 in, 4 out)' } },
  { id: 'gentle', inhale: 4, exhale: 5, label: { ps: 'منځنی (۴ دننه، ۵ بهر)', ur: 'درمیانہ (۴ اندر، ۵ باہر)', en: 'Medium (4 in, 5 out)' } },
  { id: 'slow', inhale: 4, exhale: 6, label: { ps: 'ورو (۴ دننه، ۶ بهر)', ur: 'آہستہ (۴ اندر، ۶ باہر)', en: 'Slower (4 in, 6 out)' } },
];

function BreathingExercise({ onBack }: { onBack: () => void }) {
  const { t, tr, dir } = useLanguage();
  const [pace, setPace] = useState<Pace>(PACES[1]);
  const [status, setStatus] = useState<'idle' | 'running' | 'paused'>('idle');
  const [phase, setPhase] = useState<'inhale' | 'exhale'>('inhale');
  const [count, setCount] = useState(0);
  const [rounds, setRounds] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const st = useRef({ phase: 'inhale' as 'inhale' | 'exhale', left: 0 });
  const logged = useRef(false);

  const clear = () => { if (timerRef.current) clearInterval(timerRef.current); timerRef.current = null; };

  function tick() {
    const s = st.current;
    s.left -= 1;
    if (s.left <= 0) {
      if (s.phase === 'inhale') { s.phase = 'exhale'; s.left = pace.exhale; }
      else {
        s.phase = 'inhale'; s.left = pace.inhale;
        setRounds((r) => {
          const n = r + 1;
          if (n >= 3 && !logged.current) { logged.current = true; logActivity('exercise'); }
          return n;
        });
      }
    }
    setPhase(s.phase); setCount(s.left);
  }

  function start() {
    clear();
    st.current = { phase: 'inhale', left: pace.inhale };
    setPhase('inhale'); setCount(pace.inhale); setRounds(0); setStatus('running');
    timerRef.current = setInterval(tick, 1000);
  }
  function pause() { clear(); setStatus('paused'); }
  function resume() { clear(); setStatus('running'); timerRef.current = setInterval(tick, 1000); }
  function stop() { clear(); setStatus('idle'); setCount(0); }

  useEffect(() => clear, []);

  const big = status !== 'idle' && phase === 'inhale';
  const label = status === 'idle' ? t('exBreathing') : status === 'paused' ? tr({ ps: 'درول شوی', ur: 'رکا ہوا', en: 'Paused' }) : phase === 'inhale' ? t('breatheIn') : t('breatheOut');

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="exBreathing" backHref="/exercises" />
      <p className="text-gray-600 leading-relaxed mb-4">{tr({
        ps: 'په پوزه یا خوله، هر ډول چې ستاسو لپاره اسانه وي، ورو ساه واخلئ او بیا یې په لږ اوږده توګه پرېږدئ. ساه مه بندوئ. که شمېرل ګران وي، په خپل طبیعي ډول ساه واخلئ او یوازې دایرې ته وګورئ.',
        ur: 'ناک یا منہ سے، جیسے آپ کو آسان لگے، آہستہ سانس اندر لیں اور پھر تھوڑا لمبا باہر نکالیں۔ سانس نہ روکیں۔ اگر گننا مشکل لگے تو اپنے قدرتی انداز میں سانس لیں اور بس دائرے کو دیکھیں۔',
        en: 'Breathe in gently through your nose or mouth, whichever is easier, then breathe out a little more slowly. Do not hold your breath. If counting feels hard, just breathe naturally and watch the circle.',
      })}</p>

      {status === 'idle' && (
        <fieldset className="mb-4">
          <legend className="font-bold text-ocean-700 mb-2">{tr({ ps: 'سرعت وټاکئ', ur: 'رفتار چنیں', en: 'Choose a pace' })}</legend>
          <div className="flex flex-wrap gap-2">
            {PACES.map((p) => (
              <button key={p.id} data-testid={`pace-${p.id}`} aria-pressed={pace.id === p.id} onClick={() => setPace(p)}
                className={`rounded-full px-4 py-2 text-sm font-semibold border ${pace.id === p.id ? 'bg-ocean-700 text-white border-ocean-700' : 'bg-white text-ocean-700 border-[#e4e6dd]'}`}>{tr(p.label)}</button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="flex flex-col items-center justify-center mt-6 animate-fade-in">
        <div
          className={`breath-ex-circle relative w-44 h-44 rounded-full flex items-center justify-center text-3xl font-bold bg-ocean-100 border-4 border-ocean-200 ${big ? 'scale-125' : 'scale-100'}`}
          style={{ transition: `transform ${status === 'running' ? (big ? pace.inhale : pace.exhale) : 0.3}s ease-in-out` }}
          aria-hidden="true"
        >
          {status !== 'idle' && <span className="text-ocean-700">{count}</span>}
        </div>
        <p className="text-xl font-semibold mt-10 text-gray-700" aria-live="polite" data-testid="ex-breath-phase">{label}</p>
        {rounds > 0 && <p className="text-sm text-gray-500 mt-2">{rounds} {t('rounds')}</p>}

        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {status === 'idle' && <button data-testid="ex-breath-start" onClick={start} className={BTN}>{t('start')}</button>}
          {status === 'running' && <button data-testid="ex-breath-pause" onClick={pause} className={BTN_LIGHT}>{tr({ ps: 'ودروئ', ur: 'روکیں', en: 'Pause' })}</button>}
          {status === 'paused' && <button data-testid="ex-breath-resume" onClick={resume} className={BTN}>{tr({ ps: 'بیا پیل', ur: 'دوبارہ شروع', en: 'Resume' })}</button>}
          {status !== 'idle' && <button data-testid="ex-breath-stop" onClick={stop} className={BTN_LIGHT}>{tr({ ps: 'پای', ur: 'ختم کریں', en: 'Stop' })}</button>}
        </div>

        <StopNote text={{
          ps: 'که سر مو وګرځي، ساه مو تنګه شي یا ناارامه شئ، ودرېږئ او په عادي ډول ساه واخلئ. د ساه یا زړه ناروغي لرونکي کسان دې خپل ډاکټر ته غوږ ونیسي.',
          ur: 'اگر چکر آئے، سانس تنگ ہو یا بے آرامی ہو تو رک جائیں اور معمول کے مطابق سانس لیں۔ سانس یا دل کی بیماری والے افراد اپنے ڈاکٹر کی ہدایت پر عمل کریں۔',
          en: 'If you feel dizzy, short of breath or uncomfortable, stop and breathe normally. If you have a breathing or heart condition, follow your doctor’s advice.',
        }} />
      </div>
      <BackLink onBack={onBack} />
    </div>
  );
}

/* ===== GROUNDING EXERCISE (5-4-3-2-1) ===== */
function GroundingExercise({ onBack }: { onBack: () => void }) {
  const { tr, dir } = useLanguage();
  const [step, setStep] = useState(-1);

  const steps: { count: number; label: L; alt: L }[] = [
    { count: 5, label: { ps: 'شاوخوا ۵ شیان وګورئ او په زړه کې یې نومونه واخلئ', ur: 'اردگرد ۵ چیزیں دیکھیں اور دل میں ان کے نام لیں', en: 'Look around and name 5 things you can see' }, alt: { ps: 'که نه شئ لیدلی، د ۵ شیانو په اړه فکر وکړئ چې د خپلې کوټې په اړه پېژنئ.', ur: 'اگر دیکھ نہیں سکتے تو اپنے کمرے کی ۵ چیزوں کے بارے میں سوچیں۔', en: 'If you cannot see, think of 5 things you know are in the room.' } },
    { count: 4, label: { ps: '۴ شیان ولمس کړئ او احساس یې کړئ (کالي، مېز، ځمکه)', ur: '۴ چیزیں چھوئیں اور محسوس کریں (کپڑے، میز، فرش)', en: 'Notice 4 things you can touch or feel (clothes, a table, the floor)' }, alt: { ps: 'دا هم سمه ده چې یوازې خپلو پښو ته پام وکړئ چې پر ځمکه دي.', ur: 'بس اپنے پاؤں کو فرش پر محسوس کرنا بھی ٹھیک ہے۔', en: 'Simply noticing your feet on the floor is fine too.' } },
    { count: 3, label: { ps: '۳ آوازونه واورئ', ur: '۳ آوازیں سنیں', en: 'Listen for 3 sounds' }, alt: { ps: 'که چوپتیا وي، خپله ساه یا د پکې غږ هم حسابیږي.', ur: 'اگر خاموشی ہو تو اپنی سانس یا پنکھے کی آواز بھی شمار ہوتی ہے۔', en: 'If it is quiet, your own breathing or a fan counts too.' } },
    { count: 2, label: { ps: '۲ بوی وپېژنئ', ur: '۲ خوشبوئیں یا بو پہچانیں', en: 'Notice 2 things you can smell' }, alt: { ps: 'که هېڅ بوی نه احساسوئ، د دوو خوښو بویونو په اړه فکر وکړئ.', ur: 'اگر کوئی بو محسوس نہ ہو تو دو پسندیدہ خوشبوؤں کے بارے میں سوچیں۔', en: 'If you cannot smell anything, think of two smells you like.' } },
    { count: 1, label: { ps: '۱ خوند وپېژنئ', ur: '۱ ذائقہ پہچانیں', en: 'Notice 1 thing you can taste' }, alt: { ps: 'یو ګوټ اوبه هم کافي دي، یا یوازې د خولې خوند ته پام وکړئ.', ur: 'پانی کا ایک گھونٹ بھی کافی ہے، یا بس منہ کے ذائقے پر توجہ دیں۔', en: 'A sip of water is enough, or just notice the taste in your mouth.' } },
  ];

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="exGrounding" backHref="/exercises" />

      {step === -1 && (
        <div className="glass-card rounded-3xl p-6 animate-fade-in">
          <p className="text-gray-700 leading-relaxed mb-4">{tr({
            ps: 'کله چې فکرونه یا احساسات ډېر شي، دا تمرین ښايي له ځینو خلکو سره مرسته وکړي چې خپل شاوخوا ته بېرته پام واړوي. دا وېره له منځه نه وړي، خو کېدای شي لږ ځای درکړي. په خپل وخت یې وکړئ؛ هېڅ ګړندۍ اړتیا نشته.',
            ur: 'جب خیالات یا جذبات بہت زیادہ ہو جائیں تو یہ مشق کچھ لوگوں کو اپنے اردگرد سے دوبارہ جڑنے میں مدد دے سکتی ہے۔ یہ ڈر کو ختم نہیں کرتی، لیکن تھوڑی گنجائش دے سکتی ہے۔ اپنے وقت پر کریں؛ کوئی جلدی نہیں۔',
            en: 'When thoughts or feelings get overwhelming, this exercise may help some people reconnect with their surroundings. It will not make fear disappear, but it can give a little space. Go at your own pace; there is no rush.',
          })}</p>
          <p data-testid="ground-no-writing" className="text-calm-700 bg-[#edf3eb] rounded-xl px-3 py-2 mb-4 text-sm">{tr(NO_WRITING_NOTE)}</p>
          <button data-testid="ground-start" onClick={() => setStep(0)} className={BTN}>{tr({ ps: 'پیل', ur: 'شروع کریں', en: 'Begin' })}</button>
        </div>
      )}

      {step >= 0 && step < 5 && (
        <div className="mt-4 text-center animate-fade-in" key={step}>
          <div className="text-7xl font-bold text-ocean-700 mb-4" aria-hidden="true">{steps[step].count}</div>
          <p className="text-xl leading-relaxed text-gray-700 mb-2 px-2" aria-live="polite" data-testid="ground-step">{tr(steps[step].label)}</p>
          <p className="text-sm text-gray-500 mb-3 px-2">{tr(steps[step].alt)}</p>
          <p className="text-sm text-calm-700 mb-6 px-2" data-testid="ground-step-note">{tr(NO_WRITING_NOTE)}</p>
          <div className="flex justify-center gap-2 mb-8" aria-hidden="true">
            {steps.map((_, i) => <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i <= step ? 'w-8 bg-calm-600' : 'w-2 bg-gray-200'}`} />)}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => setStep(step - 1)} className={BTN_LIGHT}>{tr({ ps: 'شاته', ur: 'پیچھے', en: 'Back' })}</button>
            <button data-testid="ground-next" onClick={() => { if (step === 4) logActivity('exercise'); setStep(step + 1); }} className={BTN}>{tr({ ps: 'بل', ur: 'اگلا', en: 'Next' })}</button>
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="mt-4 text-center animate-fade-in glass-card rounded-3xl p-6" data-testid="ground-done">
          <h2 className="text-2xl font-bold text-ocean-700 mb-3">{tr({ ps: 'تاسو تمرین پای ته ورساوه', ur: 'آپ نے مشق مکمل کر لی', en: 'You finished the exercise' })}</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">{tr({
            ps: 'یوه شېبه وګورئ چې اوس څنګه احساس کوئ. که لږ توپیر وي یا هېڅ توپیر نه وي، دواړه سم دي. که وېره ډېره پاتې شي، له یو باوري کس یا ماهر سره خبرې وکړئ.',
            ur: 'ایک لمحہ دیکھیں کہ اب کیسا محسوس ہو رہا ہے۔ تھوڑا فرق ہو یا کوئی فرق نہ ہو، دونوں ٹھیک ہیں۔ اگر ڈر بہت زیادہ رہے تو کسی قابلِ اعتماد شخص یا ماہر سے بات کریں۔',
            en: 'Take a moment to notice how you feel now. A small difference, or none, are both okay. If fear stays very strong, talk to someone you trust or a professional.',
          })}</p>
          <button onClick={() => setStep(0)} className={BTN}>{tr({ ps: 'بیا وکړئ', ur: 'دوبارہ کریں', en: 'Do it again' })}</button>
        </div>
      )}
      <BackLink onBack={onBack} />
    </div>
  );
}

/* ===== PROGRESSIVE MUSCLE RELAXATION ===== */
function MuscleExercise({ onBack }: { onBack: () => void }) {
  const { tr, dir } = useLanguage();
  const [step, setStep] = useState(-1);

  const parts: L[] = [
    { ps: 'لاسونه: موټي په نرمۍ ټینګ کړئ، شاوخوا ۵ ثانیې... بیا یې خلاص کړئ او ۱۰ ثانیې د خلاصېدو احساس ته پام وکړئ.', ur: 'ہاتھ: مٹھیاں نرمی سے بند کریں، تقریباً ۵ سیکنڈ... پھر کھول دیں اور ۱۰ سیکنڈ ڈھیلے پن کو محسوس کریں۔', en: 'Hands: gently make fists for about 5 seconds... then let go, and notice the loosening for about 10 seconds.' },
    { ps: 'مټې: مټې په نرمۍ ټینګې کړئ... بیا یې سستې پرېږدئ.', ur: 'بازو: بازوؤں کو نرمی سے سخت کریں... پھر ڈھیلا چھوڑ دیں۔', en: 'Arms: gently tense your arms... then let them go loose.' },
    { ps: 'اوږې: اوږې غوږونو ته پورته کړئ... بیا یې ورو ښکته کړئ.', ur: 'کندھے: کندھے کانوں کی طرف اٹھائیں... پھر آہستہ نیچے گرا دیں۔', en: 'Shoulders: lift your shoulders towards your ears... then slowly let them drop.' },
    { ps: 'مخ: سترګې او تندی په نرمۍ ټینګ کړئ... بیا یې آرام پرېږدئ.', ur: 'چہرہ: آنکھیں اور ماتھا نرمی سے سکیڑیں... پھر ڈھیلا چھوڑ دیں۔', en: 'Face: gently scrunch your eyes and forehead... then let your face soften.' },
    { ps: 'پښې: د پښو ګوتې ښکته کړئ او پنډۍ ټینګې کړئ... بیا یې خلاصې کړئ.', ur: 'ٹانگیں: پاؤں کی انگلیاں نیچے موڑیں اور پنڈلیاں سخت کریں... پھر ڈھیلا چھوڑ دیں۔', en: 'Legs: curl your toes and tense your calves... then release.' },
  ];

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="exMuscle" backHref="/exercises" />

      {step === -1 && (
        <div className="glass-card rounded-3xl p-6 animate-fade-in">
          <p className="text-gray-700 leading-relaxed mb-3">{tr({
            ps: 'په دې تمرین کې هر ځل د بدن یوه برخه په نرمۍ ټینګوئ او بیا یې خلاصوئ، او د دواړو احساسونو توپیر ته پام کوئ. ځینې خلک وروسته آرامه احساسوي؛ نور لږ توپیر احساسوي.',
            ur: 'اس مشق میں ہر بار جسم کا ایک حصہ نرمی سے سخت کرتے ہیں اور پھر ڈھیلا چھوڑتے ہیں، اور دونوں احساسات کے فرق پر توجہ دیتے ہیں۔ کچھ لوگ بعد میں زیادہ پرسکون محسوس کرتے ہیں؛ کچھ کو کم فرق محسوس ہوتا ہے۔',
            en: 'In this exercise you gently tense one part of the body at a time, then release it, noticing the difference between the two. Some people feel more relaxed afterwards; others notice less change.',
          })}</p>
          <ul className="list-disc ps-6 text-sm text-gray-600 space-y-1 mb-4">
            <li>{tr({ ps: 'یوازې نیم زور وکاروئ. درد باید نه وي.', ur: 'صرف آدھی طاقت لگائیں۔ درد نہیں ہونا چاہیے۔', en: 'Use only about half your strength. It should never hurt.' })}</li>
            <li>{tr({ ps: 'که د بدن کومه برخه ټپي یا دردناکه وي، هغه پرېږدئ.', ur: 'اگر جسم کا کوئی حصہ زخمی یا دردناک ہو تو اسے چھوڑ دیں۔', en: 'Skip any part that is injured or painful.' })}</li>
            <li>{tr({ ps: 'ساه مه بندوئ؛ عادي ساه واخلئ.', ur: 'سانس نہ روکیں؛ معمول کے مطابق سانس لیتے رہیں۔', en: 'Keep breathing normally; do not hold your breath.' })}</li>
          </ul>
          <button data-testid="pmr-start" onClick={() => setStep(0)} className={BTN}>{tr({ ps: 'پیل', ur: 'شروع کریں', en: 'Begin' })}</button>
        </div>
      )}

      {step >= 0 && step < parts.length && (
        <div className="mt-4 text-center animate-fade-in" key={step}>
          <p className="text-xl leading-relaxed text-gray-700 mb-8 px-2" aria-live="polite" data-testid="pmr-step">{tr(parts[step])}</p>
          <div className="flex justify-center gap-2 mb-8" aria-hidden="true">
            {parts.map((_, i) => <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i <= step ? 'w-8 bg-calm-600' : 'w-2 bg-gray-200'}`} />)}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => setStep(step - 1)} className={BTN_LIGHT}>{tr({ ps: 'شاته', ur: 'پیچھے', en: 'Back' })}</button>
            <button data-testid="pmr-next" onClick={() => { if (step === parts.length - 1) logActivity('exercise'); setStep(step + 1); }} className={BTN}>{tr({ ps: 'بل', ur: 'اگلا', en: 'Next' })}</button>
          </div>
        </div>
      )}

      {step === parts.length && (
        <div className="mt-4 text-center animate-fade-in glass-card rounded-3xl p-6" data-testid="pmr-done">
          <h2 className="text-2xl font-bold text-ocean-700 mb-3">{tr({ ps: 'تمرین پای ته ورسېد', ur: 'مشق مکمل ہو گئی', en: 'Exercise complete' })}</h2>
          <p className="text-gray-600 mb-6">{tr({ ps: 'وګورئ چې ستاسو بدن اوس څنګه احساس کوي. هر ځواب سم دی.', ur: 'دیکھیں کہ اب آپ کا جسم کیسا محسوس کر رہا ہے۔ ہر جواب ٹھیک ہے۔', en: 'Notice how your body feels now. Any answer is okay.' })}</p>
          <button onClick={() => setStep(0)} className={BTN}>{tr({ ps: 'بیا وکړئ', ur: 'دوبارہ کریں', en: 'Do it again' })}</button>
        </div>
      )}
      <BackLink onBack={onBack} />
    </div>
  );
}

/* ===== THOUGHT REFLECTION (CBT-informed) =====
 * Not "replace bad thoughts with good ones": the person writes the thought,
 * looks at evidence for and against it, and writes a balanced alternative.
 * Answers live only in memory while the page is open and are never saved.
 */
function ThinkingExercise({ onBack }: { onBack: () => void }) {
  const { tr, dir } = useLanguage();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(['', '', '', '', '']);

  const steps: { title: L; desc: L }[] = [
    { title: { ps: 'کوم فکر تاسو ځوروي؟', ur: 'کون سا خیال آپ کو پریشان کر رہا ہے؟', en: 'What thought is troubling you?' }, desc: { ps: 'فکر لکه څنګه چې ستاسو په ذهن کې دی، ولیکئ. د مثال په توګه: «زه به په امتحان کې ناکام شم.»', ur: 'خیال کو ویسے ہی لکھیں جیسے ذہن میں آیا۔ مثال: «میں امتحان میں فیل ہو جاؤں گا۔»', en: 'Write it the way it sounds in your mind. For example: “I will fail the exam.”' } },
    { title: { ps: 'کوم شواهد دا فکر ملاتړ کوي؟', ur: 'کون سے ثبوت اس خیال کے حق میں ہیں؟', en: 'What supports this thought?' }, desc: { ps: 'هغه حقایق ولیکئ چې دا فکر رښتیا ښيي. ستاسو اندېښنه مهمه ده.', ur: 'وہ حقائق لکھیں جو اس خیال کو سچ دکھاتے ہیں۔ آپ کی فکر اہم ہے۔', en: 'Write the facts that make it feel true. Your concern matters.' } },
    { title: { ps: 'کوم شواهد دا فکر نه ملاتړ کوي؟', ur: 'کون سے ثبوت اس خیال کے خلاف ہیں؟', en: 'What does not fit this thought?' }, desc: { ps: 'ایا داسې څه شته چې دا فکر په بشپړه توګه رښتیا نه ښيي؟ پخوا څه پېښ شوي؟', ur: 'کیا کچھ ایسا ہے جو دکھائے کہ یہ خیال پوری طرح سچ نہیں؟ پہلے کیا ہوا تھا؟', en: 'Is there anything that shows it may not be completely true? What happened in the past?' } },
    { title: { ps: 'یو ملګري ته به مو څه ویل؟', ur: 'آپ کسی دوست سے کیا کہتے؟', en: 'What would you say to a friend?' }, desc: { ps: 'که ستاسو ملګري همدا فکر درلودای، تاسو به ورته څه ویلي وای؟', ur: 'اگر آپ کے دوست کو یہی خیال آتا تو آپ اس سے کیا کہتے؟', en: 'If a friend had this same thought, what would you tell them?' } },
    { title: { ps: 'یو متوازن فکر', ur: 'ایک متوازن خیال', en: 'A more balanced thought' }, desc: { ps: 'دواړه اړخونه په پام کې ونیسئ. دا باید «مثبت» نه وي، یوازې ډېر رښتینی او منصفانه. مثال: «امتحان ګران دی، خو ما تیاری کړې او پخوا مې هم ګران امتحانونه تېر کړي.»', ur: 'دونوں پہلوؤں کو سامنے رکھیں۔ اسے «مثبت» ہونا ضروری نہیں، بس زیادہ حقیقی اور منصفانہ۔ مثال: «امتحان مشکل ہے، لیکن میں نے تیاری کی ہے اور پہلے بھی مشکل امتحان پاس کیے ہیں۔»', en: 'Take both sides into account. It does not have to be “positive”, just more realistic and fair. For example: “The exam is hard, but I have prepared and I have passed hard exams before.”' } },
  ];
  const last = steps.length - 1;

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="exThinking" backHref="/exercises" />
      {step === 0 && (
        <p className="text-gray-600 leading-relaxed mb-4">{tr({
          ps: 'موخه دا نه ده چې بد فکر په زور «ښه» فکر ته بدل کړئ. موخه دا ده چې فکر په ارامۍ وڅېړئ، شواهد وګورئ او یو متوازن نظر پیدا کړئ. ځینې ستونزې رښتیا هم سختې دي. ستاسو ځوابونه چېرته نه خوندي کیږي.',
          ur: 'مقصد یہ نہیں کہ بری سوچ کو زبردستی «اچھی» سوچ میں بدلیں۔ مقصد یہ ہے کہ خیال کا سکون سے جائزہ لیں، ثبوت دیکھیں اور ایک متوازن نظریہ تلاش کریں۔ کچھ مسائل واقعی مشکل ہوتے ہیں۔ آپ کے جوابات کہیں محفوظ نہیں ہوتے۔',
          en: 'The aim is not to force a “bad” thought into a “good” one. It is to look at the thought calmly, check the evidence and find a more balanced view. Some problems really are hard. Your answers are not saved anywhere.',
        })}</p>
      )}

      <div className="mt-2 animate-fade-in" key={step}>
        <p className="text-sm text-gray-500 mb-1">{step + 1} / {steps.length}</p>
        <h2 className="text-xl font-bold text-gray-800 mb-2">{tr(steps[step].title)}</h2>
        <p className="text-gray-600 mb-4 leading-relaxed">{tr(steps[step].desc)}</p>
        {step > 0 && answers[0] && (
          <p className="text-sm rounded-xl bg-lavender-50 border border-[#e4e6dd] px-3 py-2 mb-3 text-gray-700">
            <span className="font-semibold">{tr({ ps: 'فکر:', ur: 'خیال:', en: 'Thought:' })}</span> {answers[0]}
          </p>
        )}
        <textarea
          data-testid="thought-input"
          aria-label={tr(steps[step].title)}
          value={answers[step]}
          onChange={(e) => setAnswers(answers.map((a, i) => (i === step ? e.target.value : a)))}
          className="w-full glass-card rounded-2xl p-4 text-lg min-h-[110px] focus:ring-2 focus:ring-calm-400 focus:outline-none resize-none"
          dir={dir}
        />
        <div className="flex justify-center gap-2 my-6" aria-hidden="true">
          {steps.map((_, i) => <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i <= step ? 'w-8 bg-calm-600' : 'w-2 bg-gray-200'}`} />)}
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          {step > 0 && <button onClick={() => setStep(step - 1)} className={BTN_LIGHT}>{tr({ ps: 'شاته', ur: 'پیچھے', en: 'Back' })}</button>}
          {step < last ? (
            <button data-testid="thought-next" onClick={() => setStep(step + 1)} className={BTN}>{tr({ ps: 'بل', ur: 'اگلا', en: 'Next' })}</button>
          ) : (
            <button data-testid="thought-done" onClick={() => { logActivity('exercise'); setAnswers(['', '', '', '', '']); setStep(0); }} className={BTN}>{tr({ ps: 'پای ته ورسوئ او پاک یې کړئ', ur: 'مکمل کریں اور صاف کریں', en: 'Finish and clear' })}</button>
          )}
        </div>
      </div>

      <StopNote text={{
        ps: 'که فکرونه د ځان د زیان په اړه وي، دا تمرین مه کوئ: همدا اوس له یو چا سره خبرې وکړئ یا ۱۱۲۲ ته زنګ ووهئ.',
        ur: 'اگر خیالات خود کو نقصان پہنچانے کے بارے میں ہوں تو یہ مشق نہ کریں: ابھی کسی سے بات کریں یا ۱۱۲۲ پر کال کریں۔',
        en: 'If your thoughts are about harming yourself, please do not use this exercise: talk to someone now or call 1122.',
      }} />
      <BackLink onBack={onBack} />
    </div>
  );
}
