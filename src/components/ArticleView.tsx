'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import { articleById, articlesIn, CATEGORY_HOME, CATEGORY_NAMES, GENERAL_HELP } from '@/data/articles';
import PageHeader from './PageHeader';
import ListenPlayer from './ListenPlayer';
import Icon from './Icon';
import ArticleArt from './ArticleArt';
import ReviewNotice from './ReviewNotice';

export default function ArticleView({ id }: { id: string }) {
  const { tr, dir, lang } = useLanguage();
  const a = articleById(id)!;
  const back = CATEGORY_HOME[a.cat] ?? '/learn/topics';
  const tips = tr(a.tips).split('\n').map((l) => l.replace(/^•\s*/, '')).filter(Boolean);
  const help = a.help ?? GENERAL_HELP;
  const spoken = [tr(a.title), tr(a.summary), ...tips, tr(help)].join('\n');
  const related = articlesIn(a.cat).filter((x) => x.id !== a.id).slice(0, 4);

  return (
    <article className="max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-8" dir={dir}>
      <PageHeader title={a.title} backHref={back} />
      <div className="art-tile !aspect-[5/2] mb-5 -mt-2 border border-[#e4e6dd]" aria-hidden="true"><ArticleArt cat={a.cat} className="w-full h-full" /></div>
      <p className="inline-flex rounded-full bg-lavender-100 px-3 py-1 text-xs font-bold text-calm-700 mb-4">{tr(CATEGORY_NAMES[a.cat])}</p>
      <ReviewNotice area="articles" reviewed={a.clinicallyReviewed} updated={a.updated ?? a.date} />

      <div className="mb-5"><ListenPlayer key={lang} text={spoken} audioUrl={a.audio?.[lang]} /></div>

      <p className="text-lg text-gray-700 leading-relaxed mb-5">{tr(a.summary)}</p>

      <h2 className="text-xl font-bold text-ocean-700 mb-3">{tr({ ps: 'څه کولی شئ', ur: 'آپ کیا کر سکتے ہیں', en: 'What you can do' })}</h2>
      <ul className="space-y-2 mb-6">
        {tips.map((t, i) => (
          <li key={i} className="glass-card rounded-2xl p-3 flex gap-2 text-gray-700 leading-relaxed">
            <Icon name="tick" className="w-5 h-5 flex-shrink-0 text-calm-600 mt-0.5" />
            <span>{t}</span>
          </li>
        ))}
      </ul>

      <div className="rounded-2xl bg-sunset-100/60 border border-sunset-200 p-4 mb-6">
        <h2 className="font-bold text-gray-800 mb-1">{tr({ ps: 'کله مسلکي مرسته وغواړو', ur: 'پیشہ ورانہ مدد کب لیں', en: 'When to seek professional support' })}</h2>
        <p className="text-gray-700 leading-relaxed">{tr(help)}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          <Link href="/crisis" className="rounded-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 text-sm font-bold">{tr({ ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Urgent help' })}</Link>
          <Link href="/directory" className="rounded-full bg-white border border-[#e4e6dd] px-4 py-2 text-sm font-bold text-ocean-700">{tr({ ps: 'نږدې خدمتونه', ur: 'قریبی سروسز', en: 'Services near you' })}</Link>
        </div>
      </div>

      {a.refs && a.refs.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-ocean-700 mb-3">{tr({ ps: 'سرچینې', ur: 'حوالہ جات', en: 'Sources' })}</h2>
          <ul className="text-sm space-y-1" dir="ltr" lang="en">
            {a.refs.map((r) => (
              <li key={r.url}><a className="underline text-ocean-700" href={r.url} target="_blank" rel="noopener noreferrer">{r.label}</a></li>
            ))}
          </ul>
        </div>
      )}

      <p className="text-xs text-gray-500 mb-6">
        {tr({ ps: 'لیکل شوی', ur: 'تحریر', en: 'Written' })} <span dir="ltr">{a.date}</span>
        {a.updated && <> · {tr({ ps: 'وروستی تازه کول', ur: 'آخری تجدید', en: 'Last updated' })} <span dir="ltr">{a.updated}</span></>} ·{' '}
        {a.clinicallyReviewed
          ? tr({ ps: 'د ماهر له خوا کتل شوی', ur: 'ماہر سے جانچا گیا', en: 'Clinically reviewed' })
          : tr({ ps: 'لا تر اوسه د ماهر له خوا نه دی کتل شوی', ur: 'ابھی ماہر سے جانچا نہیں گیا', en: 'Not yet clinically reviewed' })}
      </p>

      {related.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-ocean-700 mb-3">{tr({ ps: 'نور ولولئ', ur: 'مزید پڑھیں', en: 'Read more' })}</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {related.map((r) => (
              <Link key={r.id} href={`/learn/${r.id}`} className="glass-card rounded-2xl p-3 font-semibold text-gray-800 hover:border-calm-300">{tr(r.title)}</Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
