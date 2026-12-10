'use client';

import { useLanguage } from '@/lib/LanguageContext';
import { Language } from '@/lib/translations';

export default function LanguageSelector() {
  const { lang, setLang } = useLanguage();

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'ps', label: 'پښتو', flag: '🏔️' },
    { code: 'ur', label: 'اردو', flag: '🇵🇰' },
    { code: 'en', label: 'English', flag: '🌐' },
  ];

  return (
    <div className="flex gap-2 justify-center">
      {languages.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={`px-4 py-2 rounded-full text-base font-medium transition-all ${
            lang === l.code
              ? 'bg-emerald-700 text-white shadow-md'
              : 'bg-white/80 text-emerald-800 border border-emerald-200 hover:bg-emerald-50'
          }`}
        >
          <span className="mr-1">{l.flag}</span> {l.label}
        </button>
      ))}
    </div>
  );
}
