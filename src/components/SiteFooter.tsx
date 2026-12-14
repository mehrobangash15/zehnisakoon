'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

export default function SiteFooter() {
  const { tr, dir } = useLanguage();
  const links = [
    { href: '/privacy', label: { ps: 'محرمیت', ur: 'رازداری', en: 'Privacy' } },
    { href: '/terms', label: { ps: 'د کارونې شرطونه', ur: 'استعمال کی شرائط', en: 'Terms of use' } },
    { href: '/about', label: { ps: 'زموږ په اړه', ur: 'ہمارے بارے میں', en: 'About' } },
    { href: '/crisis', label: { ps: 'بیړنۍ مرسته', ur: 'فوری مدد', en: 'Urgent help' } },
  ];
  return (
    <footer dir={dir} className="max-w-3xl mx-auto px-5 pt-8 pb-24 mt-10 border-t border-[#dcebe2] text-center">
      <nav className="flex flex-wrap justify-center gap-x-5 gap-y-1 mb-4" aria-label={tr({ ps: 'لینکونه', ur: 'لنکس', en: 'Links' })}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="text-sm text-ocean-700 underline-offset-4 hover:underline inline-flex items-center">
            {tr(l.label)}
          </Link>
        ))}
      </nav>
      <p className="text-xs text-gray-500 leading-relaxed max-w-md mx-auto">
        {tr({
          ps: 'ذهني سکون د ډاکټر یا رواني ماهر ځای نه نیسي. په بیړني حالت کې ۱۱۲۲ ته زنګ ووهئ.',
          ur: 'ذہنی سکون ڈاکٹر یا ماہرِ نفسیات کا متبادل نہیں ہے۔ ہنگامی حالت میں ۱۱۲۲ پر کال کریں۔',
          en: 'ZehniSakoon does not replace a doctor or psychologist. In an emergency, call 1122.',
        })}
      </p>
      <p className="text-gray-500 text-xs mt-2 tracking-wide" dir="ltr">ZehniSakoon v2.0 · Free · Made for Khyber Pakhtunkhwa</p>
    </footer>
  );
}
