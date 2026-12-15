'use client';

import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import { STUDIES } from '@/data/research';

export default function ResearchPage() {
  const { tr, dir } = useLanguage();
  const groups = [
    { id: 'pk' as const, title: { ps: 'له پاکستان څخه', ur: 'پاکستان سے', en: 'From Pakistan' } },
    { id: 'world' as const, title: { ps: 'له نړۍ څخه', ur: 'دنیا بھر سے', en: 'From around the world' } },
  ];

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader titleKey="menuResearch" backHref="/learn" />
      <p className="text-gray-600 mb-6 leading-relaxed">
        {tr({
          ps: 'هغه خپرې شوې څېړنې چې د ذهني سکون په ډیزاین کې ترې الهام اخیستل شوی. هر یو له اصلي سرچینې سره تړلی دی.',
          ur: 'وہ شائع شدہ تحقیق جس سے ذہنی سکون کے ڈیزائن میں رہنمائی لی گئی۔ ہر ایک کے ساتھ اصل ذریعے کا لنک ہے۔',
          en: 'Published research that informed the design of ZehniSakoon. Each one links to its original source.',
        })}
      </p>

      <div className="rounded-2xl bg-sunset-50 border border-sunset-200 px-4 py-3 mb-6 text-sm text-gray-700 leading-relaxed" data-testid="research-disclaimer">
        {tr({
          ps: 'مهم: دا پایلې د هغو پروګرامونو دي چې په څېړنو کې ازمویل شوي (اکثره د روزل شویو کسانو سره مخامخ ناستې)، نه د دې ایپ. ذهني سکون په خپله لا تر اوسه په کومه څېړنه کې نه دی ازمویل شوی. دا شمېرې د ډلو اوسط دي او د هر چا لپاره تضمین نه دي.',
          ur: 'اہم: یہ نتائج ان پروگراموں کے ہیں جنہیں تحقیق میں آزمایا گیا (زیادہ تر تربیت یافتہ افراد کے ساتھ آمنے سامنے نشستیں)، اس ایپ کے نہیں۔ ذہنی سکون کو خود ابھی کسی تحقیق میں نہیں آزمایا گیا۔ یہ اعداد گروپ کی اوسط ہیں اور کسی ایک فرد کے لیے ضمانت نہیں۔',
          en: 'Important: these results come from the programmes tested in each study (mostly face-to-face sessions with trained people), not from this app. ZehniSakoon itself has not yet been tested in a study. The figures are group averages, not a promise for any one person.',
        })}
      </div>

      {groups.map((g) => (
        <section key={g.id} className="mb-8">
          <h2 className="text-xl font-bold text-ocean-700 mb-3">{tr(g.title)}</h2>
          <div className="space-y-3">
            {STUDIES.filter((s) => s.region === g.id).map((s) => (
              <article key={s.url} className="glass-card rounded-2xl p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{tr(s.title)}</h3>
                <p className="text-gray-600 leading-relaxed mb-3">{tr(s.summary)}</p>
                <a href={s.url} target="_blank" rel="noopener noreferrer" dir="ltr" lang="en" className="text-sm text-calm-600 underline underline-offset-4 break-words">
                  {s.citation}
                </a>
              </article>
            ))}
          </div>
        </section>
      ))}

      <p className="text-sm text-gray-500 leading-relaxed">
        {tr({
          ps: 'سرچینې وروستی ځل ۲۰۲۶-۱۲-۱۵ وکتل شوې. موږ به د رغېدو کیسې یوازې هغه وخت خپرې کړو چې ریښتیني خلک یې په خپله خوښه شریکې کړي.',
          ur: 'ذرائع آخری بار ۲۰۲۶-۱۲-۱۵ کو چیک کیے گئے۔ ہم صحت یابی کی کہانیاں صرف تب شائع کریں گے جب حقیقی لوگ اپنی مرضی سے انہیں شیئر کریں۔',
          en: 'Sources last checked 2026-12-15. We will only publish recovery stories when real people choose to share them, with their consent.',
        })}
      </p>
    </div>
  );
}
