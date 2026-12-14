'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage, L } from '@/lib/LanguageContext';
import { Language } from '@/lib/translations';
import BrandMark from './BrandMark';
import Icon from './Icon';

const LANGS: { code: Language; label: string }[] = [
  { code: 'ps', label: 'پښتو' },
  { code: 'ur', label: 'اردو' },
  { code: 'en', label: 'English' },
];

const NAV: { href: string; label: L }[] = [
  { href: '/wellness', label: { ps: 'ورځنی ښه والی', ur: 'روزانہ تندرستی', en: 'Daily wellness' } },
  { href: '/games', label: { ps: 'ذهني لوبې', ur: 'ذہنی کھیل', en: 'Mind games' } },
  { href: '/learn', label: { ps: 'زده کړه', ur: 'سیکھیں', en: 'Learn' } },
  { href: '/support', label: { ps: 'مرسته', ur: 'مدد', en: 'Support' } },
];

/** Sticky top bar on every page: brand, main links, language switch and a clear emergency button. */
export default function SiteHeader() {
  const { lang, setLang, tr, dir } = useLanguage();
  const path = usePathname() || '/';
  const langLabel = tr({ ps: 'ژبه', ur: 'زبان', en: 'Language' });

  return (
    <header dir={dir} className="sticky top-0 z-40 bg-[#f7f6f1]/90 backdrop-blur-md border-b border-[#e3ebe5]">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2 min-w-0 me-auto group" aria-label={tr({ ps: 'کور پاڼه', ur: 'ہوم پیج', en: 'Home page' })}>
          <BrandMark className="w-9 h-9 flex-shrink-0 transition-transform duration-500 group-hover:rotate-[-6deg]" />
          <span className="flex flex-col leading-none min-w-0">
            <span lang="ur" className="brand-urdu text-ocean-700 text-[15px]">ذہنی سکون</span>
            <span lang="en" className="brand-latin text-calm-600 text-[12px] font-extrabold tracking-wide">ZehniSakoon</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 me-2" aria-label={tr({ ps: 'اصلي لارښود', ur: 'مرکزی نیویگیشن', en: 'Main navigation' })}>
          {NAV.map((n) => {
            const on = path === n.href || path.startsWith(n.href + '/');
            return (
              <Link key={n.href} href={n.href} aria-current={on ? 'page' : undefined}
                className={`px-3 rounded-full text-sm font-bold inline-flex items-center transition-colors ${on ? 'bg-ocean-50 text-ocean-700' : 'text-gray-600 hover:text-ocean-700 hover:bg-white'}`}>
                {tr(n.label)}
              </Link>
            );
          })}
        </nav>

        {/* Phones: compact menu. Wider screens: all three languages visible at once. */}
        <label className="sr-only" htmlFor="zs-lang-select">{langLabel}</label>
        <select
          id="zs-lang-select"
          value={lang}
          onChange={(e) => setLang(e.target.value as Language)}
          className="sm:hidden h-10 rounded-full border border-[#e3ebe5] bg-white px-3 text-sm font-semibold text-ocean-700"
        >
          {LANGS.map((l) => (
            <option key={l.code} value={l.code} lang={l.code}>{l.label}</option>
          ))}
        </select>
        <div role="group" aria-label={langLabel} className="hidden sm:flex items-center rounded-full bg-white border border-[#e3ebe5] p-1">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              lang={l.code}
              onClick={() => setLang(l.code)}
              aria-pressed={lang === l.code}
              className={`min-h-0 h-8 px-3 rounded-full text-sm font-bold transition-colors duration-300 ${lang === l.code ? 'bg-ocean-700 text-white' : 'text-ocean-700 hover:bg-ocean-50'}`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <Link
          href="/crisis"
          aria-label={tr({ ps: 'بیړنۍ مرسته', ur: 'فوری مدد', en: 'Urgent help' })}
          className="h-10 min-h-0 inline-flex items-center gap-1.5 rounded-full bg-red-500 hover:bg-red-600 px-3.5 text-white text-sm font-bold transition-colors"
        >
          <Icon name="phone" className="w-4 h-4" />
          <span>{tr({ ps: 'مرسته', ur: 'مدد', en: 'Help' })}</span>
        </Link>
      </div>
    </header>
  );
}
