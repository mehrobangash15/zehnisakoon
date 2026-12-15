'use client';

import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import Icon from './Icon';

interface PageHeaderProps {
  /** Key in translations.ts (older pages) */
  titleKey?: string;
  /** Inline trilingual title (newer pages) */
  title?: L;
  /** Where the back arrow goes; defaults to home */
  backHref?: string;
  /** Optional short introduction under the title */
  intro?: L;
  /** Optional line icon shown beside the title */
  icon?: string;
}

/** The header band at the top of every inner page: back button, title and an optional introduction. */
export default function PageHeader({ titleKey, title, backHref = '/', intro, icon }: PageHeaderProps) {
  const { t, tr, dir } = useLanguage();
  const text = title ? tr(title) : t(titleKey ?? '');

  return (
    <div dir={dir} className="page-hero mb-6 sm:mb-8">
      <div className="flex items-center gap-3 sm:gap-4">
        <Link
          href={backHref}
          aria-label={tr({ ps: 'شاته', ur: 'واپس', en: 'Back' })}
          className="w-11 h-11 flex-shrink-0 rounded-full bg-white border border-[#e4e6dd] shadow-[var(--zs-shadow-sm)] flex items-center justify-center text-ocean-700 hover:bg-lavender-100 hover:-translate-x-0.5 rtl:hover:translate-x-0.5 transition-all duration-300 active:scale-95"
        >
          <svg className={`w-5 h-5 ${dir === 'rtl' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        {icon && <span className="chip accent-teal w-11 h-11 flex-shrink-0 hidden sm:flex"><Icon name={icon} className="w-5 h-5" /></span>}
        <h1 className="text-[1.7rem] leading-tight sm:text-4xl font-bold text-ocean-700 min-w-0">{text}</h1>
      </div>
      {intro && <p className="mt-3 sm:mt-4 text-gray-600 leading-relaxed max-w-2xl">{tr(intro)}</p>}
    </div>
  );
}
