'use client';

import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import BrandMark from './BrandMark';
import { APP_VERSION_LABEL } from '@/lib/app-config';

type FLink = { href: string; label: L };
const COLS: { title: L; links: FLink[] }[] = [
  {
    title: { ps: 'ورځنۍ پاملرنه', ur: 'روزمرہ دیکھ بھال', en: 'Everyday care' },
    links: [
      { href: '/daily', label: { ps: 'نن پنځه دقیقې', ur: 'آج کے پانچ منٹ', en: 'Five minutes today' } },
      { href: '/mood', label: { ps: 'د مزاج ډشبورډ', ur: 'موڈ ڈیش بورڈ', en: 'Mood dashboard' } },
      { href: '/games/breathing', label: { ps: 'ساه ورکول', ur: 'سانس کی مشق', en: 'Breathing' } },
      { href: '/peaceful', label: { ps: 'پرسکونه شېبې', ur: 'پرسکون لمحات', en: 'Peaceful moments' } },
      { href: '/journal', label: { ps: 'شخصي ډایري', ur: 'ذاتی جرنل', en: 'Private journal' } },
    ],
  },
  {
    title: { ps: 'مرسته او زده کړه', ur: 'مدد اور معلومات', en: 'Help and learning' },
    links: [
      { href: '/learn/topics', label: { ps: 'ټول موضوعات', ur: 'تمام موضوعات', en: 'All topics' } },
      { href: '/women', label: { ps: 'د ښځو ښه والی', ur: 'خواتین کی فلاح', en: 'Women’s wellbeing' } },
      { href: '/youth', label: { ps: 'د ځوانانو ښه والی', ur: 'نوجوانوں کی فلاح', en: 'Youth wellbeing' } },
      { href: '/directory', label: { ps: 'د ولسوالۍ خدمتونه', ur: 'ضلعی سروسز', en: 'Services by district' } },
      { href: '/crisis', label: { ps: 'بیړنۍ مرسته', ur: 'فوری مدد', en: 'Urgent help' } },
    ],
  },
  {
    title: { ps: 'زموږ په اړه', ur: 'ہمارے بارے میں', en: 'About' },
    links: [
      { href: '/about', label: { ps: 'زموږ په اړه', ur: 'ہمارے بارے میں', en: 'About ZehniSakoon' } },
      { href: '/privacy', label: { ps: 'محرمیت', ur: 'رازداری', en: 'Privacy' } },
      { href: '/terms', label: { ps: 'د کارونې شرطونه', ur: 'استعمال کی شرائط', en: 'Terms of use' } },
      { href: '/partners', label: { ps: 'ملګرتیا', ur: 'شراکت داری', en: 'Partnerships' } },
      { href: '/demo', label: { ps: 'د ښودنې لارښود', ur: 'مظاہرے کی رہنمائی', en: 'Presenter guide' } },
      { href: '/library/research', label: { ps: 'څېړنه', ur: 'تحقیق', en: 'Research' } },
    ],
  },
];

/** Footer: the original logo, a short promise, grouped links and the safety note. */
export default function SiteFooter() {
  const { t, tr, dir } = useLanguage();
  return (
    <footer dir={dir} className="mt-20 bg-[#f1f3ea] border-t border-[#e4e6dd]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-12 pb-8">
        <div className="grid gap-10 md:grid-cols-[1.3fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark className="w-14 h-14" still />
              <span className="flex flex-col leading-none" aria-hidden="true">
                <span lang="ur" className="brand-urdu text-ocean-700 text-lg">ذہنی سکون</span>
                <span lang="en" className="brand-latin text-calm-600 text-sm font-extrabold tracking-wide">ZehniSakoon</span>
              </span>
            </div>
            <p className="mt-4 font-bold text-ocean-700 text-lg">
              {tr({ ps: 'ستاسو سکون مهم دی. موږ ستاسو سره یو.', ur: 'آپ کا سکون اہم ہے۔ ہم آپ کے ساتھ ہیں۔', en: 'Your peace matters. We are with you.' })}
            </p>
            <p className="mt-1 text-gray-600 text-sm">{t('madeFor')}</p>
            <Link href="/crisis" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white border border-red-200 px-4 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors">
              <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true" />
              {tr({ ps: 'په بیړني حالت کې: ۱۱۲۲', ur: 'ہنگامی حالت میں: ۱۱۲۲', en: 'In an emergency: 1122' })}
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {COLS.map((c) => (
              <nav key={c.title.en} aria-label={tr(c.title)}>
                <h2 className="text-sm font-bold text-ocean-700 font-sans">{tr(c.title)}</h2>
                <ul className="mt-3 space-y-0.5">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-gray-600 hover:text-ocean-700 inline-flex items-center transition-colors min-h-[36px]">
                        {tr(l.label)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-[#e0e3da] flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-gray-500 leading-relaxed">
          <p>
            {tr({
              ps: 'ذهني سکون د ډاکټر یا رواني ماهر ځای نه نیسي. په بیړني حالت کې ۱۱۲۲ ته زنګ ووهئ.',
              ur: 'ذہنی سکون ڈاکٹر یا ماہرِ نفسیات کا متبادل نہیں ہے۔ ہنگامی حالت میں ۱۱۲۲ پر کال کریں۔',
              en: 'ZehniSakoon does not replace a doctor or psychologist. In an emergency, call 1122.',
            })}
          </p>
          <p className="flex-shrink-0" data-testid="app-version">
            {tr({
              ps: `ذهني سکون ${APP_VERSION_LABEL} · وړیا · د خیبر پښتونخوا لپاره`,
              ur: `ذہنی سکون ${APP_VERSION_LABEL} · مفت · خیبر پختونخوا کے لیے`,
              en: `ZehniSakoon ${APP_VERSION_LABEL} · Free · Made for Khyber Pakhtunkhwa`,
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}
