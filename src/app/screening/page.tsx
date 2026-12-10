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

export default function ScreeningPage() {
  const { t, dir } = useLanguage();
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
    const max = total * 3; // 27
    const pct = sum / max;

    if (pct <= 0.2) return { level: 'resultGood', color: 'bg-green-100 text-green-800 border-green-300', emoji: '😊' };
    if (pct <= 0.4) return { level: 'resultMild', color: 'bg-yellow-100 text-yellow-800 border-yellow-300', emoji: '🌤️' };
    if (pct <= 0.65) return { level: 'resultModerate', color: 'bg-orange-100 text-orange-800 border-orange-300', emoji: '☁️' };
    return { level: 'resultSevere', color: 'bg-red-100 text-red-800 border-red-300', emoji: '🆘' };
  }

  function restart() {
    setCurrent(0);
    setAnswers([]);
    setShowResult(false);
  }

  if (showResult) {
    const result = getResult();
    return (
      <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
        <PageHeader titleKey="menuCheckYourself" />

        <div className={`rounded-2xl border-2 p-6 text-center mt-6 ${result.color}`}>
          <div className="text-6xl mb-4">{result.emoji}</div>
          <h2 className="text-xl font-bold mb-3">
            {t(result.level as any)}
          </h2>
          <p className="text-base leading-relaxed mb-4">
            {t(`${result.level}Desc` as any)}
          </p>
        </div>

        {/* If severe, show crisis link */}
        {result.level === 'resultSevere' && (
          <a
            href="/crisis"
            className="block mt-4 text-center bg-red-600 text-white py-4 rounded-xl text-lg font-bold"
          >
            🆘 {t('menuCrisis')}
          </a>
        )}

        <button
          onClick={restart}
          className="block w-full mt-4 text-center bg-emerald-600 text-white py-4 rounded-xl text-lg font-bold"
        >
          🔄 {t('tryAgain') || 'دوبارہ کریں'}
        </button>

        <a
          href="/"
          className="block mt-3 text-center text-emerald-600 py-3 text-base"
        >
          ← {t('home')}
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuCheckYourself" />

      {/* Progress bar */}
      <div className="mt-4 mb-6">
        <div className="flex justify-between text-sm text-emerald-600 mb-1">
          <span>{current + 1} / {total}</span>
        </div>
        <div className="w-full h-3 bg-emerald-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-300"
            style={{ width: `${((current + 1) / total) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <p className="text-xl leading-relaxed text-gray-800 font-medium">
          {t(questionKeys[current] as any)}
        </p>
      </div>

      {/* Answer options */}
      <div className="space-y-3">
        {answerKeys.map((key, i) => (
          <button
            key={key}
            onClick={() => selectAnswer(answerScores[i])}
            className="w-full text-start bg-white hover:bg-emerald-50 active:bg-emerald-100 border-2 border-gray-200 hover:border-emerald-400 rounded-xl px-5 py-4 text-lg transition-all duration-150"
          >
            {t(key as any)}
          </button>
        ))}
      </div>
    </div>
  );
}
