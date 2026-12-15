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
export const ACCENTS: Record<string, string> = {
  support: 'accent-teal', heart: 'accent-plum', puzzle: 'accent-green', sun: 'accent-sand', book: 'accent-sand',
  path: 'accent-plum', clipboard: 'accent-sky', flower: 'accent-plum', sparkle: 'accent-sky', mountain: 'accent-green',
  map: 'accent-stone', user: 'accent-stone', wind: 'accent-teal', eye: 'accent-sky', grid: 'accent-green',
  sprout: 'accent-green', music: 'accent-sky', chart: 'accent-teal', search: 'accent-stone', mail: 'accent-plum',
  pen: 'accent-sand', headphones: 'accent-sky', shield: 'accent-teal', users: 'accent-teal', check: 'accent-teal',
};
// Soft tint behind each card, matching its icon accent
const TINTS: Record<string, string> = {
  'accent-teal': '#e0ece8', 'accent-green': '#e3ede0', 'accent-sand': '#f4ecdb', 'accent-sky': '#e2ecef',
  'accent-plum': '#eee8ee', 'accent-stone': '#ebede7', 'accent-clay': '#f8e4dc',
};

/** One card style for every feature link in the app: icon, title, short description and a clear action. */
export default function SectionTile({ item, compact = false, action }: { item: TileItem; compact?: boolean; action?: L }) {
  const { tr } = useLanguage();
  const emergency = item.tone === 'emergency';
  const accent = emergency ? 'accent-clay' : ACCENTS[item.icon] ?? 'accent-teal';
  return (
    <Link
      href={item.href}
      className={`feature-card group ${emergency ? 'is-urgent' : ''} ${compact ? '!p-4' : ''}`}
      style={{ ['--card-tint' as string]: TINTS[accent] }}
    >
      <div className="flex items-start justify-between gap-3">
        <span className={`chip flex-shrink-0 ${compact ? 'w-11 h-11' : 'w-12 h-12 sm:w-14 sm:h-14'} ${emergency ? 'bg-white text-red-500 shadow-[var(--zs-shadow-xs)]' : accent}`}>
          <Icon name={item.icon} className={compact ? 'w-5 h-5' : 'w-6 h-6 sm:w-7 sm:h-7'} />
        </span>
        {item.badge && (
          <span className="inline-block rounded-full bg-sunset-100 border border-sunset-200 text-[11px] px-2.5 py-0.5 text-gray-700 font-bold">{tr(item.badge)}</span>
        )}
        {emergency && !item.badge && (
          <span className="inline-flex items-center gap-1 rounded-full bg-white border border-red-200 text-[11px] px-2.5 py-0.5 text-red-600 font-bold">
            <Icon name="alert" className="w-3 h-3" />{tr({ ps: 'بیړنی', ur: 'فوری', en: 'Urgent' })}
          </span>
        )}
      </div>
      <h3 className={`mt-4 font-bold ${compact ? 'text-base' : 'text-lg sm:text-xl'} ${emergency ? 'text-red-600' : 'text-ocean-700'}`}>
        {tr(item.title)}
      </h3>
      <p className={`mt-1 text-sm leading-relaxed flex-1 ${emergency ? 'text-red-700' : 'text-gray-600'}`}>{tr(item.desc)}</p>
      {!compact && (
        <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-bold ${emergency ? 'text-red-600' : 'text-calm-600'}`}>
          {tr(action ?? (emergency ? { ps: 'اوس مرسته ترلاسه کړئ', ur: 'ابھی مدد لیں', en: 'Get help now' } : { ps: 'پرانیزئ', ur: 'کھولیں', en: 'Open' }))}
          <Icon name="arrow" className="nudge w-4 h-4 rtl:rotate-180" />
        </span>
      )}
    </Link>
  );
}
