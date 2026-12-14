'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import type { Article } from '@/data/articles';

export default function ArticleList({ items }: { items: Article[] }) {
  const { tr, dir } = useLanguage();
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {items.map((a) => (
        <Link key={a.id} href={`/learn/${a.id}`} className="glass-card rounded-2xl p-4 hover:border-calm-300 transition-colors">
          <span className="flex items-center gap-2">
            <span className="font-bold text-ocean-700 flex-1">{tr(a.title)}</span>
            <svg className={`w-4 h-4 text-gray-400 ${dir === 'rtl' ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
          </span>
          <span className="block text-sm text-gray-500 mt-1 line-clamp-2">{tr(a.summary)}</span>
        </Link>
      ))}
    </div>
  );
}
