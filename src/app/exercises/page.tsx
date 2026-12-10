'use client';

import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';

type Exercise = 'breathing' | 'grounding' | 'muscle' | 'thinking';

export default function ExercisesPage() {
  const { t, dir } = useLanguage();
  const [active, setActive] = useState<Exercise | null>(null);

  const exercises: { key: Exercise; icon: string; titleKey: string; descKey: string }[] = [
    { key: 'breathing', icon: '🌬️', titleKey: 'exBreathing', descKey: 'exBreathingDesc' },
    { key: 'grounding', icon: '🌳', titleKey: 'exGrounding', descKey: 'exGroundingDesc' },
    { key: 'muscle', icon: '💪', titleKey: 'exMuscle', descKey: 'exMuscleDesc' },
    { key: 'thinking', icon: '💭', titleKey: 'exThinking', descKey: 'exThinkingDesc' },
  ];

  if (active === 'breathing') return <BreathingExercise onBack={() => setActive(null)} />;
  if (active === 'grounding') return <GroundingExercise onBack={() => setActive(null)} />;
  if (active === 'muscle') return <MuscleExercise onBack={() => setActive(null)} />;
  if (active === 'thinking') return <ThinkingExercise onBack={() => setActive(null)} />;

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuExercises" />

      <div className="space-y-4 mt-6">
        {exercises.map((ex) => (
          <button
            key={ex.key}
            onClick={() => setActive(ex.key)}
            className="w-full text-start bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4 hover:bg-teal-50 active:scale-[0.98] transition-all"
          >
            <span className="text-4xl">{ex.icon}</span>
            <div>
              <h3 className="text-lg font-bold text-gray-800">{t(ex.titleKey as any)}</h3>
              <p className="text-sm text-gray-500 mt-1">{t(ex.descKey as any)}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ===== BREATHING EXERCISE ===== */
function BreathingExercise({ onBack }: { onBack: () => void }) {
  const { t, dir } = useLanguage();
  const [phase, setPhase] = useState<'idle' | 'inhale' | 'hold' | 'exhale'>('idle');
  const [count, setCount] = useState(0);
  const [rounds, setRounds] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const phaseLabels = {
    idle: t('exBreathing' as any),
    inhale: '🫁 ' + (t('breatheIn' as any) || 'سانس اندر لیں'),
    hold: '⏸️ ' + (t('holdBreath' as any) || 'روکیں'),
    exhale: '💨 ' + (t('breatheOut' as any) || 'سانس باہر نکالیں'),
  };

  function start() {
    setRounds(0);
    runCycle('inhale');
  }

  function runCycle(startPhase: 'inhale') {
    setPhase('inhale');
    setCount(4);

    let step = 0;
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
      const cp = phases[currentPhaseIdx];
      const remaining = cp.duration - (elapsed % cp.duration === 0 ? cp.duration : elapsed % cp.duration);

      // Check if current phase is complete
      let totalBefore = 0;
      for (let i = 0; i <= currentPhaseIdx; i++) totalBefore += phases[i].duration;

      if (elapsed >= totalBefore) {
        currentPhaseIdx++;
        if (currentPhaseIdx >= phases.length) {
          // One round complete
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

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
      <PageHeader titleKey="exBreathing" />

      <div className="flex flex-col items-center justify-center mt-10">
        {/* Breathing circle */}
        <div
          className={`w-48 h-48 rounded-full flex items-center justify-center text-2xl font-bold transition-all duration-1000 ${
            phase === 'inhale' ? 'bg-blue-200 scale-125' :
            phase === 'hold' ? 'bg-yellow-200 scale-125' :
            phase === 'exhale' ? 'bg-green-200 scale-100' :
            'bg-gray-100 scale-100'
          }`}
        >
          {phase === 'idle' ? '🌬️' : count}
        </div>

        <p className="text-xl font-bold mt-6 text-gray-800">
          {phaseLabels[phase]}
        </p>

        {rounds > 0 && (
          <p className="text-sm text-gray-500 mt-2">
            {rounds} {t('rounds' as any) || 'مرتبہ'}
          </p>
        )}

        <div className="flex gap-3 mt-8">
          {phase === 'idle' ? (
            <button
              onClick={start}
              className="bg-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-bold"
            >
              ▶️ {t('start' as any) || 'شروع کریں'}
            </button>
          ) : (
            <button
              onClick={stop}
              className="bg-red-500 text-white px-8 py-4 rounded-xl text-lg font-bold"
            >
              ⏹️ {t('stop' as any) || 'رکیں'}
            </button>
          )}
        </div>

        <button onClick={onBack} className="mt-6 text-emerald-600 text-base">
          ← {t('back' as any) || 'واپس'}
        </button>
      </div>
    </div>
  );
}

/* ===== GROUNDING EXERCISE (5-4-3-2-1) ===== */
function GroundingExercise({ onBack }: { onBack: () => void }) {
  const { t, dir, lang } = useLanguage();
  const [step, setStep] = useState(0);

  const steps = [
    { count: 5, sense: '👀', label: lang === 'ps' ? '۵ شیان وګورئ چې لیدلی شئ' : lang === 'ur' ? '۵ چیزیں دیکھیں جو آپ کو نظر آ رہی ہیں' : '5 things you can SEE around you' },
    { count: 4, sense: '✋', label: lang === 'ps' ? '۴ شیان ولمس کړئ' : lang === 'ur' ? '۴ چیزیں چھوئیں' : '4 things you can TOUCH' },
    { count: 3, sense: '👂', label: lang === 'ps' ? '۳ آوازونه واورئ' : lang === 'ur' ? '۳ آوازیں سنیں' : '3 things you can HEAR' },
    { count: 2, sense: '👃', label: lang === 'ps' ? '۲ بوئونه سونګیئ' : lang === 'ur' ? '۲ چیزیں سونگھیں' : '2 things you can SMELL' },
    { count: 1, sense: '👅', label: lang === 'ps' ? '۱ شی خوند وکړئ' : lang === 'ur' ? '۱ چیز کا ذائقہ لیں' : '1 thing you can TASTE' },
  ];

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
      <PageHeader titleKey="exGrounding" />

      {step < 5 ? (
        <div className="mt-8 text-center">
          <div className="text-6xl mb-4">{steps[step].sense}</div>
          <div className="text-8xl font-bold text-emerald-600 mb-4">{steps[step].count}</div>
          <p className="text-xl leading-relaxed text-gray-700 mb-8 px-4">
            {steps[step].label}
          </p>

          <div className="flex justify-center gap-2 mb-6">
            {steps.map((_, i) => (
              <div key={i} className={`w-3 h-3 rounded-full ${i <= step ? 'bg-emerald-500' : 'bg-gray-200'}`} />
            ))}
          </div>

          <button
            onClick={() => setStep(step + 1)}
            className="bg-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-bold"
          >
            ✓ {lang === 'ps' ? 'بل' : lang === 'ur' ? 'اگلا' : 'Next'}
          </button>
        </div>
      ) : (
        <div className="mt-8 text-center">
          <div className="text-6xl mb-4">✨</div>
          <h2 className="text-2xl font-bold text-emerald-700 mb-3">
            {lang === 'ps' ? 'ښه وشوه! تاسو اوس حاضر یاست' : lang === 'ur' ? 'بہت اچھا! آپ اب یہاں موجود ہیں' : 'Well done! You are present now'}
          </h2>
          <p className="text-gray-600 mb-6">
            {lang === 'ps' ? 'تاسو اوس خپل ځان سره یاست' : lang === 'ur' ? 'آپ اب اپنے ساتھ ہیں' : 'You are with yourself now'}
          </p>
          <button
            onClick={() => setStep(0)}
            className="bg-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-bold"
          >
            🔄 {lang === 'ps' ? 'بیا وکړئ' : lang === 'ur' ? 'دوبارہ کریں' : 'Try Again'}
          </button>
        </div>
      )}

      <div className="text-center mt-6">
        <button onClick={onBack} className="text-emerald-600 text-base">
          ← {t('back' as any) || 'واپس'}
        </button>
      </div>
    </div>
  );
}

/* ===== MUSCLE RELAXATION ===== */
function MuscleExercise({ onBack }: { onBack: () => void }) {
  const { t, dir, lang } = useLanguage();
  const [step, setStep] = useState(0);

  const bodyParts = [
    { emoji: '✊', label: lang === 'ps' ? 'لاسونه ټینګ کړئ... اوس خلاص کړئ' : lang === 'ur' ? 'ہاتھ مٹھی بنائیں... اب چھوڑ دیں' : 'Make fists... now let go' },
    { emoji: '💪', label: lang === 'ps' ? 'بازوګان ټینګ کړئ... اوس خلاص کړئ' : lang === 'ur' ? 'بازو سخت کریں... اب ڈھیلے چھوڑیں' : 'Tighten arms... now relax' },
    { emoji: '🙂', label: lang === 'ps' ? 'مخ ټینګ کړئ... اوس خلاص کړئ' : lang === 'ur' ? 'چہرہ سکیڑیں... اب ڈھیلا چھوڑیں' : 'Scrunch face... now relax' },
    { emoji: '🫁', label: lang === 'ps' ? 'اوږي پورته کړئ... اوس ښکته کړئ' : lang === 'ur' ? 'کندھے اوپر اٹھائیں... اب نیچے گرائیں' : 'Raise shoulders... now drop them' },
    { emoji: '🦵', label: lang === 'ps' ? 'پښې ټینګ کړئ... اوس خلاص کړئ' : lang === 'ur' ? 'ٹانگیں سخت کریں... اب ڈھیلی چھوڑیں' : 'Tighten legs... now relax' },
  ];

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
      <PageHeader titleKey="exMuscle" />

      {step < bodyParts.length ? (
        <div className="mt-8 text-center">
          <div className="text-6xl mb-6">{bodyParts[step].emoji}</div>
          <p className="text-xl leading-relaxed text-gray-700 mb-8 px-4">
            {bodyParts[step].label}
          </p>

          <div className="flex justify-center gap-2 mb-6">
            {bodyParts.map((_, i) => (
              <div key={i} className={`w-3 h-3 rounded-full ${i <= step ? 'bg-emerald-500' : 'bg-gray-200'}`} />
            ))}
          </div>

          <button
            onClick={() => setStep(step + 1)}
            className="bg-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-bold"
          >
            ✓ {lang === 'ps' ? 'بل' : lang === 'ur' ? 'اگلا' : 'Next'}
          </button>
        </div>
      ) : (
        <div className="mt-8 text-center">
          <div className="text-6xl mb-4">😌</div>
          <h2 className="text-2xl font-bold text-emerald-700 mb-3">
            {lang === 'ps' ? 'بس! جسم آرام شو' : lang === 'ur' ? 'بس! جسم آرام میں ہے' : 'Done! Your body is relaxed'}
          </h2>
          <button
            onClick={() => setStep(0)}
            className="mt-4 bg-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-bold"
          >
            🔄 {lang === 'ps' ? 'بیا وکړئ' : lang === 'ur' ? 'دوبارہ کریں' : 'Try Again'}
          </button>
        </div>
      )}

      <div className="text-center mt-6">
        <button onClick={onBack} className="text-emerald-600 text-base">
          ← {t('back' as any) || 'واپس'}
        </button>
      </div>
    </div>
  );
}

/* ===== THINKING EXERCISE (Simple CBT) ===== */
function ThinkingExercise({ onBack }: { onBack: () => void }) {
  const { t, dir, lang } = useLanguage();
  const [step, setStep] = useState(0);

  const steps = [
    {
      emoji: '😟',
      title: lang === 'ps' ? 'ستاسو فکر څه دی؟' : lang === 'ur' ? 'آپ کا فکر کیا ہے؟' : 'What is worrying you?',
      desc: lang === 'ps' ? 'هغه خیال ولیکئ چې تاسو پریشانوي' : lang === 'ur' ? 'وہ خیال لکھیں جو آپ کو پریشان کر رہا ہے' : 'Write down the thought that is bothering you',
    },
    {
      emoji: '🤔',
      title: lang === 'ps' ? 'ایا دا رښتیا ده؟' : lang === 'ur' ? 'کیا یہ سچ ہے؟' : 'Is this really true?',
      desc: lang === 'ps' ? 'سوچ وکړئ - ایا ثبوت شته؟' : lang === 'ur' ? 'سوچیں - کیا اس کا ثبوت ہے؟' : 'Think - is there proof for this thought?',
    },
    {
      emoji: '💡',
      title: lang === 'ps' ? 'بل لاره سوچ وکړئ' : lang === 'ur' ? 'دوسرا نظریہ سوچیں' : 'Think of another way to see it',
      desc: lang === 'ps' ? 'ایا بله لاره شته چې دا وګورئ؟' : lang === 'ur' ? 'کیا اس کو دوسری طرف سے دیکھ سکتے ہیں؟' : 'Can you look at this differently?',
    },
    {
      emoji: '✨',
      title: lang === 'ps' ? 'نوی فکر' : lang === 'ur' ? 'نیا خیال' : 'New thought',
      desc: lang === 'ps' ? 'اوس یو ښه او رښتونی فکر ولیکئ' : lang === 'ur' ? 'اب ایک اچھا اور حقیقی خیال لکھیں' : 'Now write a kinder, more realistic thought',
    },
  ];

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
      <PageHeader titleKey="exThinking" />

      <div className="mt-8 text-center">
        <div className="text-6xl mb-4">{steps[step].emoji}</div>
        <h2 className="text-xl font-bold text-gray-800 mb-3">{steps[step].title}</h2>
        <p className="text-gray-600 mb-6 px-4">{steps[step].desc}</p>

        <textarea
          className="w-full border-2 border-gray-200 rounded-xl p-4 text-lg min-h-[100px] focus:border-emerald-400 focus:outline-none"
          dir={dir}
          placeholder="..."
        />

        <div className="flex justify-center gap-2 my-6">
          {steps.map((_, i) => (
            <div key={i} className={`w-3 h-3 rounded-full ${i <= step ? 'bg-emerald-500' : 'bg-gray-200'}`} />
          ))}
        </div>

        <div className="flex gap-3 justify-center">
          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="bg-gray-200 text-gray-700 px-6 py-3 rounded-xl text-lg"
            >
              {lang === 'ps' ? 'مخکی' : lang === 'ur' ? 'پچھلا' : 'Back'}
            </button>
          )}
          {step < steps.length - 1 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="bg-emerald-600 text-white px-8 py-3 rounded-xl text-lg font-bold"
            >
              {lang === 'ps' ? 'بل' : lang === 'ur' ? 'اگلا' : 'Next'}
            </button>
          ) : (
            <button
              onClick={() => setStep(0)}
              className="bg-emerald-600 text-white px-8 py-3 rounded-xl text-lg font-bold"
            >
              ✓ {lang === 'ps' ? 'بشپړ شو' : lang === 'ur' ? 'مکمل' : 'Done'}
            </button>
          )}
        </div>
      </div>

      <div className="text-center mt-6">
        <button onClick={onBack} className="text-emerald-600 text-base">
          ← {t('back' as any) || 'واپس'}
        </button>
      </div>
    </div>
  );
}
