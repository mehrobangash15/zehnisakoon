'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import ArticleList from '@/components/ArticleList';
import { articlesIn } from '@/data/articles';

export default function KpPage() {
  const { tr, dir } = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'د خیبر پښتونخوا ملاتړ', ur: 'خیبر پختونخوا کے لیے مدد', en: 'Support for KP' }} backHref="/support" />
      <p className="text-gray-600 leading-relaxed mb-5">
        {tr({
          ps: 'د کلي ژوند، اقتصادي فشار، سېلابونه، بې ځایه کېدل، جګړه او له لاسه ورکول. دا موضوعات زموږ د سیمې د خلکو د ورځني ژوند لپاره لیکل شوي.',
          ur: 'دیہی زندگی، معاشی دباؤ، سیلاب، نقل مکانی، تنازعہ اور نقصان۔ یہ موضوعات ہمارے علاقے کے لوگوں کی روزمرہ زندگی کو سامنے رکھ کر لکھے گئے ہیں۔',
          en: 'Rural life, money worries, floods, displacement, conflict and loss. These topics are written with everyday life in our region in mind.',
        })}
      </p>
      <ArticleList items={articlesIn('kp')} />
      <div className="grid sm:grid-cols-2 gap-3 mt-6">
        <Link href="/directory" className="glass-card rounded-2xl p-4 font-bold text-ocean-700">{tr({ ps: 'د ولسوالۍ له مخې خدمتونه', ur: 'ضلع وار سروسز', en: 'Services by district' })}</Link>
        <Link href="/crisis" className="rounded-2xl p-4 font-bold bg-red-50 border border-red-100 text-red-500">{tr({ ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Emergency help' })}</Link>
      </div>
    </div>
  );
}
