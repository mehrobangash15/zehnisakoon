'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import ArticleList from '@/components/ArticleList';
import { ARTICLES, CATEGORY_NAMES, ArticleCategory } from '@/data/articles';

// The original six library topics still live in /library; link to them too.
const LIBRARY_LINKS: { cat: ArticleCategory; hash: string }[] = [
  { cat: 'anxiety', hash: 'anxiety' }, { cat: 'depression', hash: 'depression' },
  { cat: 'sleep', hash: 'sleep' }, { cat: 'trauma', hash: 'ptsd' },
];

export default function TopicsPage() {
  const { tr, dir } = useLanguage();
  const cats = Array.from(new Set([...ARTICLES.map((a) => a.cat), ...LIBRARY_LINKS.map((l) => l.cat)]));
  const [cat, setCat] = useState<ArticleCategory | 'all'>('all');
  const items = cat === 'all' ? ARTICLES : ARTICLES.filter((a) => a.cat === cat);
  const lib = LIBRARY_LINKS.filter((l) => cat === 'all' || l.cat === cat);

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'ټول موضوعات', ur: 'تمام موضوعات', en: 'All topics' }} backHref="/learn" />
      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label={tr({ ps: 'ډلې', ur: 'زمرے', en: 'Categories' })}>
        {(['all', ...cats] as const).map((c) => (
          <button
            key={c}
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold border ${cat === c ? 'bg-ocean-700 text-white border-ocean-700' : 'bg-white border-[#e4e6dd] text-gray-700'} shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]`}
          >
            {c === 'all' ? tr({ ps: 'ټول', ur: 'سب', en: 'All' }) : tr(CATEGORY_NAMES[c])}
          </button>
        ))}
      </div>
      {lib.length > 0 && cat !== 'all' && (
        <div className="mb-3 flex flex-wrap gap-2">
          {lib.map((l) => (
            <Link key={l.hash} href={`/library#${l.hash}`} className="rounded-2xl bg-lavender-100 px-3 py-2 text-sm font-semibold text-ocean-700">
              {tr({ ps: 'کتابتون:', ur: 'لائبریری:', en: 'Library:' })} {tr(CATEGORY_NAMES[l.cat])}
            </Link>
          ))}
        </div>
      )}
      <ArticleList items={items} />
      <p className="text-xs text-gray-500 mt-6">{tr({ ps: 'دا مطالب لا تر اوسه د مسلکي ماهر له خوا نه دي کتل شوي.', ur: 'یہ مواد ابھی کسی ماہر سے جانچا نہیں گیا۔', en: 'This content has not yet been reviewed by a qualified clinician.' })}</p>
    </div>
  );
}
