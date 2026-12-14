'use client';

import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from './PageHeader';
import SectionTile, { TileItem } from './SectionTile';

export default function HubPage({ title, intro, items, note }: { title: L; intro: L; items: TileItem[]; note?: L }) {
  const { tr, dir } = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={title} />
      <p className="text-gray-600 leading-relaxed mb-6">{tr(intro)}</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {items.map((it) => <SectionTile key={it.href} item={it} />)}
      </div>
      {note && <p className="text-sm text-gray-500 mt-6 leading-relaxed">{tr(note)}</p>}
    </div>
  );
}
