'use client';

import { useLanguage } from '@/lib/LanguageContext';
import { Language } from '@/lib/translations';

export default function LanguageSelector() {
  const { lang, setLang } = useLanguage();

  const languages: { code: Language; label: string; icon: string }[] = [
    { code: 'ps', label: 'پښتو', icon: '🏔️' },
    { code: 'ur', label: 'اردو', icon: '🌙' },
    { code: 'en', label: 'English', icon: '🌐' },
  ];

  return (
    <div className="flex gap-2 justify-center">
      {languages.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={`
            px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300
            ${lang === l.code
              ? 'bg-gradient-to-r from-calm-600 to-ocean-500 text-white shadow-lg shadow-calm-500/20 scale-105'
              : 'glass-card text-calm-800 hover:shadow-md hover:scale-[1.02] active:scale-95'
            }
          `}
        >
          <span className="mr-1.5 text-base">{l.icon}</span>
          {l.label}
        </button>
      ))}
    </div>
  );
}
