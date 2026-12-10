'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';

type MoodEntry = {
  mood: number;
  date: string;
  time: string;
  note?: string;
};

const moods = [
  { emoji: '😄', key: 'moodVeryGood', score: 5, color: 'bg-green-100 border-green-400' },
  { emoji: '🙂', key: 'moodGood', score: 4, color: 'bg-lime-100 border-lime-400' },
  { emoji: '😐', key: 'moodOkay', score: 3, color: 'bg-yellow-100 border-yellow-400' },
  { emoji: '😔', key: 'moodBad', score: 2, color: 'bg-orange-100 border-orange-400' },
  { emoji: '😢', key: 'moodVeryBad', score: 1, color: 'bg-red-100 border-red-400' },
];

export default function MoodPage() {
  const { t, dir, lang } = useLanguage();
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [showNote, setShowNote] = useState(false);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('zs-mood');
    if (stored) {
      try { setEntries(JSON.parse(stored)); } catch {}
    }
  }, []);

  function saveMood() {
    const now = new Date();
    const entry: MoodEntry = {
      mood: selectedMood!,
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      ...(note ? { note } : {}),
    };
    const updated = [entry, ...entries].slice(0, 30); // keep last 30
    setEntries(updated);
    localStorage.setItem('zs-mood', JSON.stringify(updated));
    setSelectedMood(null);
    setShowNote(false);
    setNote('');
  }

  function selectMood(score: number) {
    setSelectedMood(score);
    setShowNote(true);
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuMoodTracker" />

      {!showNote ? (
        <>
          <h2 className="text-xl text-center font-bold text-gray-700 mt-6 mb-6">
            {lang === 'ps' ? 'نن تاسو څنګه احساس کوئ؟' : lang === 'ur' ? 'آج آپ کیسا محسوس کر رہے ہیں؟' : 'How are you feeling today?'}
          </h2>

          <div className="grid grid-cols-5 gap-2 mb-8">
            {moods.map((m) => (
              <button
                key={m.score}
                onClick={() => selectMood(m.score)}
                className={`flex flex-col items-center p-3 rounded-xl border-2 hover:scale-110 active:scale-95 transition-all ${m.color}`}
              >
                <span className="text-4xl mb-1">{m.emoji}</span>
                <span className="text-xs text-gray-600 leading-tight text-center">{t(m.key as any)}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-6 bg-white rounded-2xl p-5 shadow-sm">
          <div className="text-center mb-4">
            <span className="text-5xl">{moods.find(m => m.score === selectedMood)?.emoji}</span>
          </div>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full border-2 border-gray-200 rounded-xl p-4 text-lg min-h-[80px] focus:border-emerald-400 focus:outline-none mb-4"
            dir={dir}
            placeholder={lang === 'ps' ? 'کومه خبره ولیکئ (اختیاري)...' : lang === 'ur' ? 'کچھ لکھیں (اختیاری)...' : 'Write something (optional)...'}
          />
          <div className="flex gap-3">
            <button
              onClick={() => { setShowNote(false); setSelectedMood(null); }}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl text-lg"
            >
              {lang === 'ps' ? 'واپس' : lang === 'ur' ? 'واپس' : 'Back'}
            </button>
            <button
              onClick={saveMood}
              className="flex-1 bg-emerald-600 text-white py-3 rounded-xl text-lg font-bold"
            >
              ✓ {lang === 'ps' ? 'خوندي کړئ' : lang === 'ur' ? 'محفوظ کریں' : 'Save'}
            </button>
          </div>
        </div>
      )}

      {/* History */}
      {entries.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-bold text-gray-700 mb-3">
            {lang === 'ps' ? 'ستاسو تاریخ' : lang === 'ur' ? 'آپ کی تاریخ' : 'Your History'}
          </h3>
          <div className="space-y-2">
            {entries.slice(0, 10).map((entry, i) => {
              const m = moods.find(m => m.score === entry.mood);
              return (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border-2 ${m?.color || 'bg-gray-50 border-gray-200'}`}>
                  <span className="text-2xl">{m?.emoji}</span>
                  <div className="flex-1">
                    <span className="text-sm text-gray-500">{entry.date} — {entry.time}</span>
                    {entry.note && <p className="text-sm text-gray-700 mt-0.5">{entry.note}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
