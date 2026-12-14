'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import { Language } from '@/lib/translations';
import BrandMark from './BrandMark';
import Icon from './Icon';

const LANGS: { code: Language; label: string }[] = [
  { code: 'ps', label: 'پښتو' },
  { code: 'ur', label: 'اردو' },
  { code: 'en', label: 'English' },
];

/** Sticky top bar on every page: brand, language switch and a clear emergency button. */
export default function SiteHeader() {
  const { lang, setLang, tr, dir } = useLanguage();

  return (
    <header dir={dir} className="sticky top-0 z-40 bg-[#f4f9f6]/95 backdrop-blur border-b border-[#dcebe2]">
      <div className="max-w-3xl mx-auto px-4 h-16 flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2 min-w-0 me-auto" aria-label={tr({ ps: 'کور پاڼه', ur: 'ہوم پیج', en: 'Home page' })}>
          <BrandMark className="w-9 h-9 flex-shrink-0" />
          <span className="flex flex-col leading-none min-w-0">
            <span lang="ur" className="brand-urdu text-ocean-700 text-[15px]">ذہنی سکون</span>
            <span lang="en" className="brand-latin text-calm-600 text-[12px] font-extrabold tracking-wide">ZehniSakoon</span>
          </span>
        </Link>

        <label className="sr-only" htmlFor="zs-lang-select">
          {tr({ ps: 'ژبه', ur: 'زبان', en: 'Language' })}
        </label>
        <select
          id="zs-lang-select"
          value={lang}
          onChange={(e) => setLang(e.target.value as Language)}
          className="h-10 rounded-full border border-[#dcebe2] bg-white px-3 text-sm font-semibold text-ocean-700 focus:outline-none focus:ring-2 focus:ring-calm-400"
        >
          {LANGS.map((l) => (
            <option key={l.code} value={l.code} lang={l.code}>{l.label}</option>
          ))}
        </select>

        <Link
          href="/crisis"
          aria-label={tr({ ps: 'بیړنۍ مرسته', ur: 'فوری مدد', en: 'Urgent help' })}
          className="h-10 min-h-0 inline-flex items-center gap-1.5 rounded-full bg-red-500 hover:bg-red-600 px-3.5 text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-red-300"
        >
          <Icon name="phone" className="w-4 h-4" />
          <span>{tr({ ps: 'مرسته', ur: 'مدد', en: 'Help' })}</span>
        </Link>
      </div>
    </header>
  );
}
