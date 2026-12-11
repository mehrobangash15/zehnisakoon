'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import MoodFace from '@/components/MoodFace';

type MoodEntry = {
  mood: number;
  date: string;
  time: string;
  note?: string;
};

const moods = [
  { key: 'moodVeryGood', score: 5 },
  { key: 'moodGood', score: 4 },
  { key: 'moodOkay', score: 3 },
  { key: 'moodBad', score: 2 },
  { key: 'moodVeryBad', score: 1 },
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
          <h2 className="text-xl text-center font-semibold text-ocean-700 mt-6 mb-8">
            {lang === 'ps' ? 'نن تاسو څنګه احساس کوئ؟' : lang === 'ur' ? 'آج آپ کیسا محسوس کر رہے ہیں؟' : 'How are you feeling today?'}
          </h2>

          <div className="grid grid-cols-5 gap-3 mb-8">
            {moods.map((m) => (
              <button
                key={m.score}
                onClick={() => selectMood(m.score)}
                className="flex flex-col items-center gap-1.5 py-3 px-1 rounded-2xl bg-white border border-[#dcebe2] mood-bounce transition-colors duration-200 hover:border-calm-300"
              >
                <MoodFace score={m.score} className="w-11 h-11" />
                <span className="text-[11px] font-semibold text-ocean-700 leading-tight text-center">{t(m.key as any)}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-6 glass-card rounded-3xl p-6 animate-fade-in">
          <div className="text-center mb-5">
            <MoodFace score={selectedMood ?? 3} className="w-20 h-20 mx-auto" />
          </div>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full bg-lavender-50 border border-[#dcebe2] rounded-2xl p-4 text-lg min-h-[80px] focus:ring-2 focus:ring-calm-400 focus:outline-none mb-5 resize-none"
            dir={dir}
            placeholder={lang === 'ps' ? 'کومه خبره ولیکئ (اختیاري)...' : lang === 'ur' ? 'کچھ لکھیں (اختیاری)...' : 'Write something (optional)...'}
          />
          <div className="flex gap-3">
            <button
              onClick={() => { setShowNote(false); setSelectedMood(null); }}
              className="flex-1 bg-white border border-[#dcebe2] text-ocean-700 py-3 rounded-2xl text-lg font-semibold hover:bg-lavender-100 transition-colors"
            >
              {lang === 'ps' ? 'واپس' : lang === 'ur' ? 'واپس' : 'Back'}
            </button>
            <button
              onClick={saveMood}
              className="flex-1 bg-calm-600 text-white py-3 rounded-2xl text-lg font-bold hover:bg-calm-700 transition-colors duration-300"
            >
              {lang === 'ps' ? 'خوندي کړئ' : lang === 'ur' ? 'محفوظ کریں' : 'Save'}
            </button>
          </div>
        </div>
      )}

      {/* History */}
      {entries.length > 0 && (
        <div className="mt-10">
          <h3 className="text-lg font-bold text-ocean-700 mb-4">
            {lang === 'ps' ? 'ستاسو تاریخ' : lang === 'ur' ? 'آپ کی تاریخ' : 'Your History'}
          </h3>
          <div className="space-y-2 stagger-children">
            {entries.slice(0, 10).map((entry, i) => {
              const m = moods.find(m => m.score === entry.mood);
              return (
                <div key={i} className={`flex items-center gap-3 p-3.5 rounded-2xl glass-card`}>
                  <MoodFace score={m?.score ?? 3} className="w-9 h-9 flex-shrink-0" />
                  <div className="flex-1">
                    <span className="text-xs text-gray-500">{entry.date} — {entry.time}</span>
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
