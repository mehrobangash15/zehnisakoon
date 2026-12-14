'use client';

import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import BrandMark from './BrandMark';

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
      { href: '/library/research', label: { ps: 'څېړنه', ur: 'تحقیق', en: 'Research' } },
    ],
  },
];

export default function SiteFooter() {
  const { tr, dir } = useLanguage();
  return (
    <footer dir={dir} className="mt-14 bg-ocean-800 text-ocean-50">
      <div className="max-w-5xl mx-auto px-5 pt-10 pb-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <BrandMark className="w-10 h-10" />
              <span className="flex flex-col leading-none">
                <span lang="ur" className="brand-urdu text-white text-lg">ذہنی سکون</span>
                <span lang="en" className="brand-latin text-calm-200 text-xs font-extrabold tracking-wide">ZehniSakoon</span>
              </span>
            </div>
            <p className="text-sm text-ocean-100/90 leading-relaxed">
              {tr({ ps: 'ستاسو ذهن مهم دی. تاسو یوازې نه یاست.', ur: 'آپ کا ذہن اہم ہے۔ آپ اکیلے نہیں ہیں۔', en: 'Your mind matters. You are not alone.' })}
            </p>
          </div>
          {COLS.map((c, i) => (
            <nav key={c.title.en} aria-label={tr(c.title)} className={i === 2 ? 'col-span-2 md:col-span-1' : ''}>
              <h2 className="text-sm font-extrabold text-white mb-2">{tr(c.title)}</h2>
              <ul className="space-y-0.5">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-ocean-100 hover:text-white underline-offset-4 hover:underline inline-flex items-center">
                      {tr(l.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-8 pt-6 border-t border-white/15 text-xs text-ocean-100/90 leading-relaxed space-y-1">
          <p>
            {tr({
              ps: 'ذهني سکون د ډاکټر یا رواني ماهر ځای نه نیسي. په بیړني حالت کې ۱۱۲۲ ته زنګ ووهئ.',
              ur: 'ذہنی سکون ڈاکٹر یا ماہرِ نفسیات کا متبادل نہیں ہے۔ ہنگامی حالت میں ۱۱۲۲ پر کال کریں۔',
              en: 'ZehniSakoon does not replace a doctor or psychologist. In an emergency, call 1122.',
            })}
          </p>
          <p>
            {tr({
              ps: 'ذهني سکون v2.0 · وړیا · د خیبر پښتونخوا لپاره جوړ شوی',
              ur: 'ذہنی سکون v2.0 · مفت · خیبر پختونخوا کے لیے بنایا گیا',
              en: 'ZehniSakoon v2.0 · Free · Made for Khyber Pakhtunkhwa',
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}
