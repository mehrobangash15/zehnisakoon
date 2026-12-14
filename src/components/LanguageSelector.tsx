'use client';

import { useLanguage } from '@/lib/LanguageContext';
import { Language } from '@/lib/translations';

export default function LanguageSelector() {
  const { lang, setLang, tr } = useLanguage();

  // Each name is shown in its own script and font
  const languages: { code: Language; label: string; font: string }[] = [
    { code: 'ps', label: 'پښتو', font: "var(--font-naskh), 'Noto Naskh Arabic', serif" },
    { code: 'ur', label: 'اردو', font: "var(--font-nastaliq), 'Noto Nastaliq Urdu', serif" },
    { code: 'en', label: 'English', font: "var(--font-nunito), 'Nunito', sans-serif" },
  ];

  return (
    <div className="flex gap-2 justify-center" role="group" aria-label={tr({ ps: 'ژبه', ur: 'زبان', en: 'Language' })}>
      {languages.map((l) => (
        <button
          key={l.code}
          lang={l.code}
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          style={{ fontFamily: l.font }}
          className={`
            min-w-[88px] px-5 py-2 rounded-full text-sm font-semibold border transition-colors duration-300
            ${lang === l.code
              ? 'bg-calm-600 border-calm-600 text-white'
              : 'bg-white border-[#dcebe2] text-ocean-700 hover:bg-lavender-100'
            }
          `}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
