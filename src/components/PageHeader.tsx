'use client';

import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';

interface PageHeaderProps {
  /** Key in translations.ts (older pages) */
  titleKey?: string;
  /** Inline trilingual title (newer pages) */
  title?: L;
  /** Where the back arrow goes; defaults to home */
  backHref?: string;
}

export default function PageHeader({ titleKey, title, backHref = '/' }: PageHeaderProps) {
  const { t, tr, dir } = useLanguage();
  const text = title ? tr(title) : t(titleKey ?? '');

  return (
    <div dir={dir} className="flex items-center gap-3 mb-6 pb-4 border-b border-[#e3ebe5]">
      <Link
        href={backHref}
        aria-label={tr({ ps: 'شاته', ur: 'واپس', en: 'Back' })}
        className="w-11 h-11 flex-shrink-0 rounded-full bg-white border border-[#e3ebe5] shadow-[var(--zs-shadow-sm)] flex items-center justify-center text-ocean-700 hover:bg-ocean-50 transition-all duration-300 active:scale-95"
      >
        <svg className={`w-5 h-5 ${dir === 'rtl' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </Link>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-ocean-700">{text}</h1>
    </div>
  );
}
