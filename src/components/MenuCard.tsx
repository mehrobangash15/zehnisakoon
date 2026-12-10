'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

interface MenuCardProps {
  href: string;
  icon: string;
  titleKey: string;
  descKey: string;
  color: string;
  emergency?: boolean;
}

export default function MenuCard({ href, icon, titleKey, descKey, color, emergency }: MenuCardProps) {
  const { t, dir } = useLanguage();

  return (
    <Link
      href={href}
      dir={dir}
      className={`block p-5 rounded-2xl border-2 transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] ${
        emergency
          ? 'bg-red-50 border-red-300 hover:border-red-500'
          : 'bg-white border-emerald-100 hover:border-emerald-400'
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`text-4xl flex-shrink-0 w-16 h-16 flex items-center justify-center rounded-xl ${color}`}
        >
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3
            className={`text-xl font-bold mb-1 ${
              emergency ? 'text-red-800' : 'text-emerald-900'
            }`}
          >
            {t(titleKey as any)}
          </h3>
          <p className={`text-base leading-relaxed ${
            emergency ? 'text-red-700' : 'text-gray-600'
          }`}>
            {t(descKey as any)}
          </p>
        </div>
      </div>
    </Link>
  );
}
