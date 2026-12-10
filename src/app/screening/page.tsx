'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';

const questionKeys = [
  'screeningQ1', 'screeningQ2', 'screeningQ3', 'screeningQ4', 'screeningQ5',
  'screeningQ6', 'screeningQ7', 'screeningQ8', 'screeningQ9',
] as const;
const answerKeys = ['answerNever', 'answerSometimes', 'answerOften', 'answerAlways'] as const;
const answerScores = [0, 1, 2, 3];

const answerGradients = [
  'from-calm-400 to-calm-500',
  'from-ocean-400 to-ocean-500',
  'from-lavender-400 to-lavender-500',
  'from-sunset-400 to-sunset-500',
];

export default function ScreeningPage() {
  const { t, dir, lang } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const total = 9;

  function selectAnswer(score: number) {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);

    if (current + 1 < total) {
      setCurrent(current + 1);
    } else {
      setShowResult(true);
    }
  }

  function getResult() {
    const sum = answers.reduce((a, b) => a + b, 0);
    const max = total * 3;
    const pct = sum / max;

    if (pct <= 0.2) return {
      level: 'resultGood',
      gradient: 'from-calm-400 to-calm-600',
      bgGradient: 'from-calm-50 to-calm-100',
      textColor: 'text-calm-700',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
        </svg>
      ),
    };
    if (pct <= 0.4) return {
      level: 'resultMild',
      gradient: 'from-ocean-400 to-ocean-600',
      bgGradient: 'from-ocean-50 to-ocean-100',
      textColor: 'text-ocean-700',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="10"/><line x1="8" y1="15" x2="16" y2="15"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
        </svg>
      ),
    };
    if (pct <= 0.65) return {
      level: 'resultModerate',
      gradient: 'from-sunset-400 to-sunset-600',
      bgGradient: 'from-sunset-50 to-amber-100',
      textColor: 'text-sunset-700',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
        </svg>
      ),
    };
    return {
      level: 'resultSevere',
      gradient: 'from-red-400 to-rose-600',
      bgGradient: 'from-red-50 to-rose-100',
      textColor: 'text-red-700',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
        </svg>
      ),
    };
  }

  function restart() {
    setCurrent(0);
    setAnswers([]);
    setShowResult(false);
  }

  if (showResult) {
    const result = getResult();
    return (
      <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
        <PageHeader titleKey="menuCheckYourself" />

        <div className={`glass-card rounded-3xl p-8 text-center mt-4 animate-fade-in bg-gradient-to-br ${result.bgGradient}`}>
          <div className={`inline-flex w-20 h-20 rounded-3xl bg-gradient-to-br ${result.gradient} items-center justify-center text-white shadow-lg mb-5`}>
            {result.icon}
          </div>
          <h2 className={`text-2xl font-bold mb-3 ${result.textColor}`}>
            {t(result.level as any)}
          </h2>
          <p className="text-gray-600 leading-relaxed mb-2">
            {t(`${result.level}Desc` as any)}
          </p>
        </div>

        {result.level === 'resultSevere' && (
          <a
            href="/crisis"
            className="flex items-center justify-center gap-3 mt-5 bg-gradient-to-r from-red-500 to-rose-500 text-white py-4 rounded-2xl text-lg font-bold shadow-lg shadow-red-400/30 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72"/>
            </svg>
            {t('menuCrisis')}
          </a>
        )}

        <div className="flex gap-3 mt-5">
          <button
            onClick={restart}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-calm-500 to-ocean-500 text-white py-4 rounded-2xl text-lg font-bold shadow-lg shadow-calm-400/30 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M1 4v6h6"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
            </svg>
            {t('tryAgain') || (lang === 'ps' ? 'بیا هڅه وکړئ' : lang === 'ur' ? 'دوبارہ کریں' : 'Try Again')}
          </button>
        </div>

        <a
          href="/"
          className="block mt-3 text-center text-calm-600 py-3 text-base font-medium hover:text-calm-700 transition-colors"
        >
          ← {t('home')}
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuCheckYourself" />

      {/* Progress */}
      <div className="mt-4 mb-6 animate-fade-in">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-bold bg-gradient-to-r from-calm-600 to-ocean-500 bg-clip-text text-transparent">
            {current + 1} / {total}
          </span>
          <span className="text-gray-400">
            {Math.round(((current + 1) / total) * 100)}%
          </span>
        </div>
        <div className="w-full h-2.5 bg-white/60 rounded-full overflow-hidden backdrop-blur-sm shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-calm-400 via-ocean-400 to-lavender-400 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((current + 1) / total) * 100}%` }}
          />
        </div>
        {/* Step dots */}
        <div className="flex justify-between mt-2 px-1">
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i < current ? 'bg-calm-400 scale-100' : i === current ? 'bg-ocean-500 scale-125' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Question */}
      <div className="glass-card rounded-3xl p-6 mb-6 animate-fade-in">
        <div className="inline-flex w-10 h-10 rounded-xl bg-gradient-to-br from-lavender-400 to-lavender-600 items-center justify-center text-white shadow-md mb-4">
          <span className="text-lg font-bold">{current + 1}</span>
        </div>
        <p className="text-xl leading-relaxed text-gray-800 font-medium">
          {t(questionKeys[current] as any)}
        </p>
      </div>

      {/* Answer options */}
      <div className="space-y-3 stagger-children">
        {answerKeys.map((key, i) => (
          <button
            key={key}
            onClick={() => selectAnswer(answerScores[i])}
            className="w-full text-start glass-card hover:shadow-lg rounded-2xl px-5 py-4 text-lg transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] group"
          >
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${answerGradients[i]} flex items-center justify-center text-white text-sm font-bold shadow-sm group-hover:shadow-md transition-shadow`}>
                {i + 1}
              </div>
              <span className="text-gray-700 font-medium">{t(key as any)}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
