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
  { emoji: '😄', key: 'moodVeryGood', score: 5, gradient: 'from-calm-100 to-calm-200', ring: 'ring-calm-400', textColor: 'text-calm-700' },
  { emoji: '🙂', key: 'moodGood', score: 4, gradient: 'from-ocean-100 to-ocean-200', ring: 'ring-ocean-400', textColor: 'text-ocean-700' },
  { emoji: '😐', key: 'moodOkay', score: 3, gradient: 'from-sunset-100 to-sunset-200', ring: 'ring-amber-400', textColor: 'text-amber-700' },
  { emoji: '😔', key: 'moodBad', score: 2, gradient: 'from-lavender-100 to-lavender-200', ring: 'ring-lavender-400', textColor: 'text-lavender-700' },
  { emoji: '😢', key: 'moodVeryBad', score: 1, gradient: 'from-red-100 to-rose-100', ring: 'ring-red-400', textColor: 'text-red-700' },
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
    const updated = [entry, ...entries].slice(0, 30);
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
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuMoodTracker" />

      {!showNote ? (
        <div className="animate-fade-in">
          <h2 className="text-xl text-center font-semibold text-gray-600 mt-6 mb-8">
            {lang === 'ps' ? 'نن تاسو څنګه احساس کوئ؟' : lang === 'ur' ? 'آج آپ کیسا محسوس کر رہے ہیں؟' : 'How are you feeling today?'}
          </h2>

          <div className="grid grid-cols-5 gap-3 mb-8">
            {moods.map((m) => (
              <button
                key={m.score}
                onClick={() => selectMood(m.score)}
                className={`flex flex-col items-center p-3 rounded-2xl bg-gradient-to-b ${m.gradient} mood-bounce transition-all duration-200 shadow-sm hover:shadow-md`}
              >
                <span className="text-4xl mb-1.5">{m.emoji}</span>
                <span className={`text-[10px] font-medium ${m.textColor} leading-tight text-center`}>{t(m.key as any)}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-6 glass-card rounded-3xl p-6 animate-fade-in">
          <div className="text-center mb-5">
            <span className="text-6xl">{moods.find(m => m.score === selectedMood)?.emoji}</span>
          </div>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full glass-card rounded-2xl p-4 text-lg min-h-[80px] focus:ring-2 focus:ring-calm-400 focus:outline-none mb-5 resize-none"
            dir={dir}
            placeholder={lang === 'ps' ? 'کومه خبره ولیکئ (اختیاري)...' : lang === 'ur' ? 'کچھ لکھیں (اختیاری)...' : 'Write something (optional)...'}
          />
          <div className="flex gap-3">
            <button
              onClick={() => { setShowNote(false); setSelectedMood(null); }}
              className="flex-1 glass-card text-gray-600 py-3 rounded-2xl text-lg font-medium hover:shadow-md transition-all"
            >
              {lang === 'ps' ? 'واپس' : lang === 'ur' ? 'واپس' : 'Back'}
            </button>
            <button
              onClick={saveMood}
              className="flex-1 bg-gradient-to-r from-calm-500 to-calm-600 text-white py-3 rounded-2xl text-lg font-bold shadow-lg shadow-calm-500/30 hover:shadow-xl transition-all duration-300"
            >
              {lang === 'ps' ? 'خوندي کړئ' : lang === 'ur' ? 'محفوظ کریں' : 'Save'}
            </button>
          </div>
        </div>
      )}

      {/* History */}
      {entries.length > 0 && (
        <div className="mt-10">
          <h3 className="text-lg font-bold text-gray-700 mb-4">
            {lang === 'ps' ? 'ستاسو تاریخ' : lang === 'ur' ? 'آپ کی تاریخ' : 'Your History'}
          </h3>
          <div className="space-y-2 stagger-children">
            {entries.slice(0, 10).map((entry, i) => {
              const m = moods.find(m => m.score === entry.mood);
              return (
                <div key={i} className={`flex items-center gap-3 p-3.5 rounded-2xl glass-card`}>
                  <span className="text-2xl">{m?.emoji}</span>
                  <div className="flex-1">
                    <span className="text-xs text-gray-400">{entry.date} — {entry.time}</span>
                    {entry.note && <p className="text-sm text-gray-600 mt-0.5">{entry.note}</p>}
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
