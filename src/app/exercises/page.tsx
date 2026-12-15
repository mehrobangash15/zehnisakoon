'use client';

import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';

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
  const { t, dir } = useLanguage();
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

/* ===== BREATHING EXERCISE ===== */
function BreathingExercise({ onBack }: { onBack: () => void }) {
  const { t, tr, dir } = useLanguage();
  const [phase, setPhase] = useState<'idle' | 'inhale' | 'hold' | 'exhale'>('idle');
  const [count, setCount] = useState(0);
  const [rounds, setRounds] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const phaseLabels = {
    idle: t('exBreathing'),
    inhale: t('breatheIn') || 'سانس اندر لیں',
    hold: t('holdBreath') || 'روکیں',
    exhale: t('breatheOut') || 'سانس باہر نکالیں',
  };

  function start() {
    setRounds(0);
    runCycle();
  }

  function runCycle() {
    setPhase('inhale');
    setCount(4);

    const phases = [
      { name: 'inhale' as const, duration: 4 },
      { name: 'hold' as const, duration: 4 },
      { name: 'exhale' as const, duration: 4 },
    ];

    if (timerRef.current) clearInterval(timerRef.current);

    let elapsed = 0;
    let currentPhaseIdx = 0;
    setPhase(phases[0].name);
    setCount(phases[0].duration);

    timerRef.current = setInterval(() => {
      elapsed++;
      let totalBefore = 0;
      for (let i = 0; i <= currentPhaseIdx; i++) totalBefore += phases[i].duration;

      if (elapsed >= totalBefore) {
        currentPhaseIdx++;
        if (currentPhaseIdx >= phases.length) {
          setRounds((r) => r + 1);
          currentPhaseIdx = 0;
          elapsed = 0;
        }
        setPhase(phases[currentPhaseIdx].name);
        setCount(phases[currentPhaseIdx].duration);
      } else {
        let phaseElapsed = elapsed;
        for (let i = 0; i < currentPhaseIdx; i++) phaseElapsed -= phases[i].duration;
        setCount(phases[currentPhaseIdx].duration - phaseElapsed);
      }
    }, 1000);
  }

  function stop() {
    if (timerRef.current) clearInterval(timerRef.current);
    setPhase('idle');
    setCount(0);
  }

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);

  const phaseColors = {
    idle: 'bg-lavender-100',
    inhale: 'bg-ocean-200',
    hold: 'bg-sunset-200',
    exhale: 'bg-calm-200',
  };

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="exBreathing" />

      <div className="flex flex-col items-center justify-center mt-10 animate-fade-in">
        {/* Breathing circle */}
        <div className="relative">
          <div className={`absolute inset-0 rounded-full blur-2xl transition-all duration-1000 ${phaseColors[phase]} ${phase !== 'idle' ? 'opacity-60 scale-110' : 'opacity-0'}`} />
          <div
            className={`relative w-48 h-48 rounded-full flex items-center justify-center text-3xl font-bold transition-all duration-1000 ${phaseColors[phase]} ${
              phase === 'inhale' ? 'scale-125' :
              phase === 'hold' ? 'scale-125' :
              phase === 'exhale' ? 'scale-100' :
              'scale-100'
            }`}
          >
            {phase === 'idle' ? (
              <svg className="w-16 h-16 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10z" />
                <path d="M8 12s1-3 4-3 4 3 4 3-1 3-4 3-4-3-4-3z" />
              </svg>
            ) : (
              <span className={`${
                phase === 'inhale' ? 'text-ocean-700' :
                phase === 'hold' ? 'text-sunset-700' :
                'text-calm-700'
              }`}>
                {count}
              </span>
            )}
          </div>
        </div>

        <p className="text-xl font-semibold mt-8 text-gray-700">
          {phaseLabels[phase]}
        </p>

        {rounds > 0 && (
          <p className="text-sm text-gray-400 mt-2">
            {rounds} {t('rounds') || 'مرتبہ'}
          </p>
        )}

        <div className="flex gap-3 mt-8">
          {phase === 'idle' ? (
            <button
              onClick={start}
              className="bg-ocean-700 hover:bg-ocean-800 text-white px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 active:scale-95 shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]"
            >
              {t('start') || 'شروع کریں'}
            </button>
          ) : (
            <button
              onClick={stop}
              className="bg-red-500 hover:bg-red-600 text-white px-10 py-4 rounded-2xl text-lg font-bold transition-all duration-300"
            >
              {t('stop') || 'رکیں'}
            </button>
          )}
        </div>

        <p className="mt-6 text-sm text-gray-500 text-center max-w-xs">
          {tr({
            ps: 'که سر مو وګرځي یا ناارامه شئ، ودرېږئ او عادي ساه واخلئ. د ساه ساتلو برخه پرېښودل هم سمه ده.',
            ur: 'اگر چکر آئے یا بے چینی ہو تو رک جائیں اور عام طریقے سے سانس لیں۔ سانس روکنے والا حصہ چھوڑ دینا بھی ٹھیک ہے۔',
            en: 'If you feel dizzy or uncomfortable, stop and breathe normally. It is fine to skip the hold.',
          })}
        </p>

        <button onClick={onBack} className="mt-8 text-calm-600 text-base font-medium hover:text-calm-800 transition-colors">
          ← {t('back') || 'واپس'}
        </button>
      </div>
    </div>
  );
}

/* ===== GROUNDING EXERCISE (5-4-3-2-1) ===== */
function GroundingExercise({ onBack }: { onBack: () => void }) {
  const { t, dir, lang } = useLanguage();
  const [step, setStep] = useState(0);

  const senseIcons = [
    <svg key="eye" className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    <svg key="touch" className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 9.5V6a2 2 0 0 0-4 0v8l-1.3-1.3a2 2 0 0 0-2.8 2.8L6 19.5A6 6 0 0 0 11.5 22h1A6.5 6.5 0 0 0 19 15.5v-4a2 2 0 0 0-4 0"/></svg>,
    <svg key="ear" className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>,
    <svg key="nose" className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M12 2v10M12 12c-2 2-4 4-4 6a4 4 0 0 0 8 0c0-2-2-4-4-6z"/></svg>,
    <svg key="taste" className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10zM8 14s1.5 2 4 2 4-2 4-2"/></svg>,
  ];

  const gradients = [
    'from-ocean-400 to-ocean-600',
    'from-calm-500 to-calm-700',
    'from-lavender-400 to-lavender-600',
    'from-sunset-400 to-sunset-600',
    'from-lavender-400 to-lavender-600',
  ];

  const steps = [
    { count: 5, label: lang === 'ps' ? '۵ شیان وګورئ چې لیدلی شئ' : lang === 'ur' ? '۵ چیزیں دیکھیں جو آپ کو نظر آ رہی ہیں' : '5 things you can SEE around you' },
    { count: 4, label: lang === 'ps' ? '۴ شیان ولمس کړئ' : lang === 'ur' ? '۴ چیزیں چھوئیں' : '4 things you can TOUCH' },
    { count: 3, label: lang === 'ps' ? '۳ آوازونه واورئ' : lang === 'ur' ? '۳ آوازیں سنیں' : '3 things you can HEAR' },
    { count: 2, label: lang === 'ps' ? '۲ بوئونه سونګیئ' : lang === 'ur' ? '۲ چیزیں سونگھیں' : '2 things you can SMELL' },
    { count: 1, label: lang === 'ps' ? '۱ شی خوند وکړئ' : lang === 'ur' ? '۱ چیز کا ذائقہ لیں' : '1 thing you can TASTE' },
  ];

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="exGrounding" />

      {step < 5 ? (
        <div className="mt-8 text-center animate-fade-in" key={step}>
          <div className={`inline-flex w-24 h-24 rounded-3xl bg-lavender-100 items-center justify-center text-ocean-700 mb-6`}>
            {senseIcons[step]}
          </div>
          <div className="text-7xl font-bold text-ocean-700 mb-4">
            {steps[step].count}
          </div>
          <p className="text-xl leading-relaxed text-gray-600 mb-8 px-4">
            {steps[step].label}
          </p>

          <div className="flex justify-center gap-2 mb-8">
            {steps.map((_, i) => (
              <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i <= step ? `w-8 bg-calm-600` : 'w-2 bg-gray-200'}`} />
            ))}
          </div>

          <button
            onClick={() => setStep(step + 1)}
            className="bg-ocean-700 hover:bg-ocean-800 text-white px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 active:scale-95 shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]"
          >
            {lang === 'ps' ? 'بل' : lang === 'ur' ? 'اگلا' : 'Next'}
          </button>
        </div>
      ) : (
        <div className="mt-8 text-center animate-fade-in">
          <div className="inline-flex w-24 h-24 rounded-3xl bg-lavender-100 items-center justify-center text-ocean-700 mb-6">
            <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-ocean-700 mb-3">
            {lang === 'ps' ? 'ښه وشوه! تاسو اوس حاضر یاست' : lang === 'ur' ? 'بہت اچھا! آپ اب یہاں موجود ہیں' : 'Well done! You are present now'}
          </h2>
          <p className="text-gray-500 mb-6">
            {lang === 'ps' ? 'تاسو اوس خپل ځان سره یاست' : lang === 'ur' ? 'آپ اب اپنے ساتھ ہیں' : 'You are with yourself now'}
          </p>
          <button
            onClick={() => setStep(0)}
            className="bg-ocean-700 hover:bg-ocean-800 text-white px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 active:scale-95 shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]"
          >
            {lang === 'ps' ? 'بیا وکړئ' : lang === 'ur' ? 'دوبارہ کریں' : 'Try Again'}
          </button>
        </div>
      )}

      <div className="text-center mt-8">
        <button onClick={onBack} className="text-calm-600 text-base font-medium hover:text-calm-800 transition-colors">
          ← {t('back') || 'واپس'}
        </button>
      </div>
    </div>
  );
}

/* ===== MUSCLE RELAXATION ===== */
function MuscleExercise({ onBack }: { onBack: () => void }) {
  const { t, dir, lang } = useLanguage();
  const [step, setStep] = useState(0);

  const bodyIcons = [
    <svg key="fist" className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 9.5V6a2 2 0 0 0-4 0v8"/><path d="M6 14l-1.3-1.3a2 2 0 0 0-2.8 2.8L6 19.5A6 6 0 0 0 11.5 22h1A6.5 6.5 0 0 0 19 15.5v-4a2 2 0 0 0-4 0"/></svg>,
    <svg key="arm" className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1"/><path d="M4 10s1-1 4-1 5 2 8 2 4-1 4-1"/></svg>,
    <svg key="face" className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9" strokeWidth={3}/><line x1="15" y1="9" x2="15.01" y2="9" strokeWidth={3}/></svg>,
    <svg key="shoulder" className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M12 22V8M5 12l7-10 7 10"/></svg>,
    <svg key="leg" className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M12 2v8M9 22l3-12 3 12"/></svg>,
  ];

  const bodyParts = [
    { label: lang === 'ps' ? 'لاسونه ټینګ کړئ... اوس خلاص کړئ' : lang === 'ur' ? 'ہاتھ مٹھی بنائیں... اب چھوڑ دیں' : 'Make fists... now let go' },
    { label: lang === 'ps' ? 'بازوګان ټینګ کړئ... اوس خلاص کړئ' : lang === 'ur' ? 'بازو سخت کریں... اب ڈھیلے چھوڑیں' : 'Tighten arms... now relax' },
    { label: lang === 'ps' ? 'مخ ټینګ کړئ... اوس خلاص کړئ' : lang === 'ur' ? 'چہرہ سکیڑیں... اب ڈھیلا چھوڑیں' : 'Scrunch face... now relax' },
    { label: lang === 'ps' ? 'اوږي پورته کړئ... اوس ښکته کړئ' : lang === 'ur' ? 'کندھے اوپر اٹھائیں... اب نیچے گرائیں' : 'Raise shoulders... now drop them' },
    { label: lang === 'ps' ? 'پښې ټینګ کړئ... اوس خلاص کړئ' : lang === 'ur' ? 'ٹانگیں سخت کریں... اب ڈھیلی چھوڑیں' : 'Tighten legs... now relax' },
  ];

  const gradients = [
    'from-lavender-400 to-lavender-600',
    'from-ocean-400 to-ocean-600',
    'from-calm-500 to-calm-700',
    'from-sunset-400 to-sunset-600',
    'from-lavender-400 to-lavender-600',
  ];

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="exMuscle" />

      {step < bodyParts.length ? (
        <div className="mt-8 text-center animate-fade-in" key={step}>
          <div className={`inline-flex w-24 h-24 rounded-3xl bg-lavender-100 items-center justify-center text-ocean-700 mb-6`}>
            {bodyIcons[step]}
          </div>
          <p className="text-xl leading-relaxed text-gray-600 mb-8 px-4">
            {bodyParts[step].label}
          </p>

          <div className="flex justify-center gap-2 mb-8">
            {bodyParts.map((_, i) => (
              <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i <= step ? `w-8 bg-calm-600` : 'w-2 bg-gray-200'}`} />
            ))}
          </div>

          <button
            onClick={() => setStep(step + 1)}
            className="bg-ocean-700 hover:bg-ocean-800 text-white px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 active:scale-95 shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]"
          >
            {lang === 'ps' ? 'بل' : lang === 'ur' ? 'اگلا' : 'Next'}
          </button>
        </div>
      ) : (
        <div className="mt-8 text-center animate-fade-in">
          <div className="inline-flex w-24 h-24 rounded-3xl bg-lavender-100 items-center justify-center text-ocean-700 mb-6">
            <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-ocean-700 mb-3">
            {lang === 'ps' ? 'بس! جسم آرام شو' : lang === 'ur' ? 'بس! جسم آرام میں ہے' : 'Done! Your body is relaxed'}
          </h2>
          <button
            onClick={() => setStep(0)}
            className="mt-4 bg-ocean-700 hover:bg-ocean-800 text-white px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 active:scale-95 shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]"
          >
            {lang === 'ps' ? 'بیا وکړئ' : lang === 'ur' ? 'دوبارہ کریں' : 'Try Again'}
          </button>
        </div>
      )}

      <div className="text-center mt-8">
        <button onClick={onBack} className="text-calm-600 text-base font-medium hover:text-calm-800 transition-colors">
          ← {t('back') || 'واپس'}
        </button>
      </div>
    </div>
  );
}

/* ===== THINKING EXERCISE (Simple CBT) ===== */
function ThinkingExercise({ onBack }: { onBack: () => void }) {
  const { t, dir, lang } = useLanguage();
  const [step, setStep] = useState(0);

  const stepIcons = [
    <svg key="worry" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="9.01" y2="9" strokeWidth={3}/><line x1="15" y1="9" x2="15.01" y2="9" strokeWidth={3}/></svg>,
    <svg key="think" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17" strokeWidth={3}/></svg>,
    <svg key="light" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M9 18h6M10 22h4M12 2v1M4.22 4.22l.71.71M1 12h1M4.22 19.78l.71-.71M18.36 18.36l.71.71M23 12h-1M19.78 4.22l-.71.71"/><path d="M18 12a6 6 0 1 0-12 0 6 6 0 0 0 12 0z"/></svg>,
    <svg key="star" className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  ];

  const gradients = [
    'from-sunset-400 to-sunset-600',
    'from-ocean-400 to-ocean-600',
    'from-calm-500 to-calm-700',
    'from-lavender-400 to-lavender-600',
  ];

  const steps = [
    {
      title: lang === 'ps' ? 'ستاسو فکر څه دی؟' : lang === 'ur' ? 'آپ کا فکر کیا ہے؟' : 'What is worrying you?',
      desc: lang === 'ps' ? 'هغه خیال ولیکئ چې تاسو پریشانوي' : lang === 'ur' ? 'وہ خیال لکھیں جو آپ کو پریشان کر رہا ہے' : 'Write down the thought that is bothering you',
    },
    {
      title: lang === 'ps' ? 'ایا دا رښتیا ده؟' : lang === 'ur' ? 'کیا یہ سچ ہے؟' : 'Is this really true?',
      desc: lang === 'ps' ? 'سوچ وکړئ - ایا ثبوت شته؟' : lang === 'ur' ? 'سوچیں - کیا اس کا ثبوت ہے؟' : 'Think - is there proof for this thought?',
    },
    {
      title: lang === 'ps' ? 'بل لاره سوچ وکړئ' : lang === 'ur' ? 'دوسرا نظریہ سوچیں' : 'Think of another way to see it',
      desc: lang === 'ps' ? 'ایا بله لاره شته چې دا وګورئ؟' : lang === 'ur' ? 'کیا اس کو دوسری طرف سے دیکھ سکتے ہیں؟' : 'Can you look at this differently?',
    },
    {
      title: lang === 'ps' ? 'نوی فکر' : lang === 'ur' ? 'نیا خیال' : 'New thought',
      desc: lang === 'ps' ? 'اوس یو ښه او رښتونی فکر ولیکئ' : lang === 'ur' ? 'اب ایک اچھا اور حقیقی خیال لکھیں' : 'Now write a kinder, more realistic thought',
    },
  ];

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="exThinking" />

      <div className="mt-8 text-center animate-fade-in" key={step}>
        <div className={`inline-flex w-20 h-20 rounded-3xl bg-lavender-100 items-center justify-center text-ocean-700 mb-6`}>
          {stepIcons[step]}
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">{steps[step].title}</h2>
        <p className="text-gray-500 mb-6 px-4">{steps[step].desc}</p>

        <textarea
          className="w-full glass-card rounded-2xl p-4 text-lg min-h-[100px] focus:ring-2 focus:ring-calm-400 focus:outline-none resize-none transition-all"
          dir={dir}
          placeholder="..."
        />

        <div className="flex justify-center gap-2 my-6">
          {steps.map((_, i) => (
            <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i <= step ? `w-8 bg-calm-600` : 'w-2 bg-gray-200'}`} />
          ))}
        </div>

        <div className="flex gap-3 justify-center">
          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="glass-card text-gray-600 px-6 py-3 rounded-2xl text-lg font-medium transition-all"
            >
              {lang === 'ps' ? 'مخکی' : lang === 'ur' ? 'پچھلا' : 'Back'}
            </button>
          )}
          {step < steps.length - 1 ? (
            <button
              onClick={() => setStep(step + 1)}
              className={`bg-ocean-700 hover:bg-ocean-800 text-white px-10 py-3 rounded-full text-lg font-bold transition-all duration-300 active:scale-95 shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]`}
            >
              {lang === 'ps' ? 'بل' : lang === 'ur' ? 'اگلا' : 'Next'}
            </button>
          ) : (
            <button
              onClick={() => setStep(0)}
              className="bg-ocean-700 hover:bg-ocean-800 text-white px-10 py-3 rounded-full text-lg font-bold transition-all duration-300 active:scale-95 shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]"
            >
              {lang === 'ps' ? 'بشپړ شو' : lang === 'ur' ? 'مکمل' : 'Done'}
            </button>
          )}
        </div>
      </div>

      <div className="text-center mt-8">
        <button onClick={onBack} className="text-calm-600 text-base font-medium hover:text-calm-800 transition-colors">
          ← {t('back') || 'واپس'}
        </button>
      </div>
    </div>
  );
}
