'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

interface PageHeaderProps {
  titleKey: string;
}

export default function PageHeader({ titleKey }: PageHeaderProps) {
  const { t, dir } = useLanguage();

  return (
    <div dir={dir} className="flex items-center gap-3 mb-8 animate-fade-in">
      <Link
        href="/"
        className="w-11 h-11 rounded-2xl glass-card flex items-center justify-center text-calm-700 hover:shadow-md transition-all duration-300 hover:scale-105 active:scale-95"
      >
        <svg className={`w-5 h-5 ${dir === 'rtl' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </Link>
      <h1 className="text-2xl font-bold bg-gradient-to-r from-calm-700 to-ocean-600 bg-clip-text text-transparent">
        {t(titleKey as any)}
      </h1>
    </div>
  );
}
