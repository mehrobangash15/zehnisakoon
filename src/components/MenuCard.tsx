'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

interface MenuCardProps {
  href: string;
  icon: React.ReactNode;
  titleKey: string;
  descKey: string;
  gradient: string;
  emergency?: boolean;
}

export default function MenuCard({ href, icon, titleKey, descKey, gradient, emergency }: MenuCardProps) {
  const { t, dir } = useLanguage();

  return (
    <Link
      href={href}
      dir={dir}
      className={`
        block p-5 rounded-3xl transition-all duration-300
        hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]
        ${emergency
          ? 'bg-gradient-to-br from-red-50 to-rose-50 border border-red-200/60 hover:border-red-300 shadow-lg shadow-red-500/10'
          : 'glass-card hover:shadow-lg'
        }
      `}
    >
      <div className="flex items-center gap-4">
        <div
          className={`
            flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-2xl
            ${emergency
              ? 'bg-gradient-to-br from-red-400 to-rose-500 shadow-lg shadow-red-400/30'
              : `bg-gradient-to-br ${gradient} shadow-lg`
            }
          `}
        >
          <div className="text-white w-7 h-7">
            {icon}
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-bold mb-0.5 ${
              emergency ? 'text-red-800' : 'text-gray-800'
            }`}
          >
            {t(titleKey as any)}
          </h3>
          <p className={`text-sm leading-relaxed ${
            emergency ? 'text-red-600/80' : 'text-gray-500'
          }`}>
            {t(descKey as any)}
          </p>
        </div>
        <div className={`flex-shrink-0 ${dir === 'rtl' ? 'rotate-180' : ''}`}>
          <svg className={`w-5 h-5 ${emergency ? 'text-red-400' : 'text-gray-300'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
