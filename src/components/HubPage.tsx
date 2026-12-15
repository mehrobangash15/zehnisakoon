'use client';

import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from './PageHeader';
import SectionTile, { TileItem } from './SectionTile';
import Reveal from './Reveal';

export default function HubPage({ title, intro, items, note, icon }: { title: L; intro: L; items: TileItem[]; note?: L; icon?: string }) {
  const { tr, dir } = useLanguage();
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8" dir={dir}>
      <PageHeader title={title} intro={intro} icon={icon} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <Reveal key={it.href} delay={(i % 3) * 60} className="h-full"><SectionTile item={it} /></Reveal>
        ))}
      </div>
      {note && <p className="text-sm text-gray-500 mt-8 leading-relaxed max-w-2xl">{tr(note)}</p>}
    </div>
  );
}
