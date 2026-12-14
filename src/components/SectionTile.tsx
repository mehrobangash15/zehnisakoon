'use client';

import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import Icon from './Icon';

export type TileItem = {
  href: string;
  icon: string;
  title: L;
  desc: L;
  tone?: 'default' | 'emergency' | 'soon';
  badge?: L;
};

export default function SectionTile({ item, compact = false }: { item: TileItem; compact?: boolean }) {
  const { tr, dir } = useLanguage();
  const emergency = item.tone === 'emergency';
  return (
    <Link
      href={item.href}
      className={`block h-full rounded-3xl border p-4 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] ${
        emergency
          ? 'bg-red-50 border-red-100 hover:border-red-200'
          : 'glass-card hover:border-calm-300'
      }`}
    >
      <div className={`flex ${compact ? 'flex-col items-start' : 'items-center'} gap-3`}>
        <div className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center ${emergency ? 'bg-white text-red-500' : 'bg-lavender-100 text-ocean-700'}`}>
          <Icon name={item.icon} className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-bold ${compact ? 'text-base' : 'text-lg'} ${emergency ? 'text-red-500' : 'text-ocean-700'}`}>
            {tr(item.title)}
            {item.badge && (
              <span className="ms-2 align-middle inline-block rounded-full bg-sunset-100 text-[11px] px-2 py-0.5 text-gray-600 font-semibold">{tr(item.badge)}</span>
            )}
          </h3>
          <p className={`text-sm leading-relaxed ${emergency ? 'text-red-600' : 'text-gray-500'}`}>{tr(item.desc)}</p>
        </div>
        {!compact && (
          <svg className={`w-5 h-5 flex-shrink-0 ${dir === 'rtl' ? 'rotate-180' : ''} ${emergency ? 'text-red-400' : 'text-calm-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        )}
      </div>
    </Link>
  );
}
