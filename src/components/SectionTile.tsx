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

// A consistent accent colour per kind of feature, so cards are easy to tell apart
const ACCENTS: Record<string, string> = {
  support: 'accent-teal', heart: 'accent-plum', puzzle: 'accent-green', sun: 'accent-sand', book: 'accent-sand',
  path: 'accent-plum', clipboard: 'accent-sky', flower: 'accent-plum', sparkle: 'accent-sky', mountain: 'accent-green',
  map: 'accent-stone', user: 'accent-stone', wind: 'accent-teal', eye: 'accent-sky', grid: 'accent-green',
  sprout: 'accent-green', music: 'accent-sky', chart: 'accent-teal', search: 'accent-stone', mail: 'accent-plum',
  pen: 'accent-sand', headphones: 'accent-sky', shield: 'accent-teal', users: 'accent-teal', check: 'accent-teal',
};

export default function SectionTile({ item, compact = false }: { item: TileItem; compact?: boolean }) {
  const { tr, dir } = useLanguage();
  const emergency = item.tone === 'emergency';
  return (
    <Link
      href={item.href}
      className={`group lift block h-full rounded-3xl border p-4 ${
        emergency
          ? 'bg-red-50 border-red-100 hover:border-red-200'
          : 'glass-card hover:border-calm-200'
      }`}
    >
      <div className={`flex ${compact ? 'flex-col items-start' : 'items-center'} gap-3`}>
        <div className={`chip flex-shrink-0 w-12 h-12 ${emergency ? 'bg-white text-red-500' : ACCENTS[item.icon] ?? 'accent-teal'}`}>
          <Icon name={item.icon} className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-extrabold ${compact ? 'text-base' : 'text-lg'} ${emergency ? 'text-red-500' : 'text-ocean-700'}`}>
            {tr(item.title)}
            {item.badge && (
              <span className="ms-2 align-middle inline-block rounded-full bg-sunset-100 text-[11px] px-2 py-0.5 text-gray-600 font-semibold">{tr(item.badge)}</span>
            )}
          </h3>
          <p className={`text-sm leading-relaxed ${emergency ? 'text-red-600' : 'text-gray-500'}`}>{tr(item.desc)}</p>
        </div>
        {!compact && (
          <svg className={`nudge w-5 h-5 flex-shrink-0 ${dir === 'rtl' ? 'rotate-180' : ''} ${emergency ? 'text-red-400' : 'text-calm-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        )}
      </div>
    </Link>
  );
}
