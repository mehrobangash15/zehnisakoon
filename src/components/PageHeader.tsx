'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

interface PageHeaderProps {
  titleKey: string;
}

export default function PageHeader({ titleKey }: PageHeaderProps) {
  const { t, dir } = useLanguage();

  return (
    <div dir={dir} className="flex items-center gap-3 mb-6">
      <Link
        href="/"
        className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 hover:bg-emerald-200 transition-colors text-xl"
      >
        {dir === 'rtl' ? '→' : '←'}
      </Link>
      <h1 className="text-2xl font-bold text-emerald-900">
        {t(titleKey as any)}
      </h1>
    </div>
  );
}
