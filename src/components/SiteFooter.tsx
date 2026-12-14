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

/** The original quiet footer: logo, a short note and plain links, on the same soft background. */
export default function SiteFooter() {
  const { t, tr, dir } = useLanguage();
  const links = COLS.flatMap((c) => c.links);
  return (
    <footer dir={dir} className="mt-14 border-t border-[#dcebe2]">
      <div className="max-w-lg mx-auto px-5 pt-8 pb-8 text-center">
        <BrandMark className="w-14 h-14 mx-auto" />
        <p className="mt-2 text-gray-500 text-sm">{t('madeFor')}</p>
        <p className="mt-1 text-gray-500 text-sm">
          {tr({ ps: 'ستاسو سکون مهم دی. تاسو یوازې نه یاست.', ur: 'آپ کا سکون اہم ہے۔ آپ اکیلے نہیں ہیں۔', en: 'Your peace matters. You are not alone.' })}
        </p>
        <nav aria-label={tr({ ps: 'نورې پاڼې', ur: 'مزید صفحات', en: 'More pages' })} className="mt-5">
          <ul className="flex flex-wrap justify-center gap-x-1 gap-y-0">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="px-2 text-sm text-ocean-700 hover:text-calm-600 underline-offset-4 hover:underline inline-flex items-center">
                  {tr(l.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-5 text-xs text-gray-500 leading-relaxed">
          {tr({
            ps: 'ذهني سکون د ډاکټر یا رواني ماهر ځای نه نیسي. په بیړني حالت کې ۱۱۲۲ ته زنګ ووهئ.',
            ur: 'ذہنی سکون ڈاکٹر یا ماہرِ نفسیات کا متبادل نہیں ہے۔ ہنگامی حالت میں ۱۱۲۲ پر کال کریں۔',
            en: 'ZehniSakoon does not replace a doctor or psychologist. In an emergency, call 1122.',
          })}
        </p>
        <p className="text-gray-500 text-xs mt-2">
          {tr({
            ps: 'ذهني سکون v2.1 · وړیا · د خیبر پښتونخوا لپاره جوړ شوی',
            ur: 'ذہنی سکون v2.1 · مفت · خیبر پختونخوا کے لیے بنایا گیا',
            en: 'ZehniSakoon v2.1 · Free · Made for Khyber Pakhtunkhwa',
          })}
        </p>
      </div>
    </footer>
  );
}
