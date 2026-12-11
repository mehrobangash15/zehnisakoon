'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

interface MenuCardProps {
  href: string;
  icon: React.ReactNode;
  titleKey: string;
  descKey: string;
  /** Kept for older callers; the Fresh Leaf look uses one calm tile for every card */
  gradient?: string;
  emergency?: boolean;
}

export default function MenuCard({ href, icon, titleKey, descKey, emergency }: MenuCardProps) {
  const { t, dir } = useLanguage();

  return (
    <Link
      href={href}
      dir={dir}
      className={`
        block p-4 rounded-3xl border transition-all duration-300
        hover:-translate-y-0.5 active:scale-[0.99]
        ${emergency
          ? 'bg-red-50 border-red-100 hover:border-red-200'
          : 'bg-white border-[#dcebe2] shadow-[0_1px_2px_rgba(0,88,82,0.04),0_6px_20px_rgba(0,88,82,0.05)] hover:shadow-[0_2px_4px_rgba(0,88,82,0.05),0_10px_28px_rgba(0,88,82,0.08)]'
        }
      `}
    >
      <div className="flex items-center gap-4">
        <div
          className={`
            flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-2xl
            ${emergency ? 'bg-white text-red-500' : 'bg-lavender-100 text-ocean-700'}
          `}
        >
          <div className="w-7 h-7">{icon}</div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`text-lg font-bold mb-0.5 ${emergency ? 'text-red-500' : 'text-ocean-700'}`}>
            {t(titleKey as any)}
          </h3>
          <p className={`text-sm leading-relaxed ${emergency ? 'text-red-600' : 'text-gray-500'}`}>
            {t(descKey as any)}
          </p>
        </div>
        <div className={`flex-shrink-0 ${dir === 'rtl' ? 'rotate-180' : ''}`}>
          <svg className={`w-5 h-5 ${emergency ? 'text-red-400' : 'text-calm-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
