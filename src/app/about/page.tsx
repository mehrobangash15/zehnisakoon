'use client';

import Link from 'next/link';

import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Prose, { ProseSection } from '@/components/Prose';

const SECTIONS: ProseSection[] = [
  {
    heading: { ps: 'زموږ موخه', ur: 'ہمارا مقصد', en: 'Our mission' },
    body: {
      ps: 'د خیبر پښتونخوا خلکو ته په خپله ژبه وړیا، خوندي او کلتوري لحاظ مناسب ذهني ملاتړ رسول.',
      ur: 'خیبر پختونخوا کے لوگوں تک ان کی اپنی زبان میں مفت، محفوظ اور ثقافتی لحاظ سے موزوں ذہنی سہارا پہنچانا۔',
      en: 'To bring free, safe and culturally appropriate mental wellbeing support to the people of Khyber Pakhtunkhwa, in their own language.',
    },
  },
  {
    heading: { ps: 'څوک یې جوړوي', ur: 'کون بنا رہا ہے', en: 'Who is building it' },
    body: {
      ps: 'ذهني سکون د فائزه مهرین بنګښ له خوا جوړ شوی، د KP ځوانانو د نوښت او سوداګرۍ سیالۍ ۲۰۲۶ لپاره.',
      ur: 'ذہنی سکون فائزہ مہرین بنگش نے بنایا ہے، کے پی یوتھ انوویشن اینڈ انٹرپرینیورشپ مقابلہ ۲۰۲۶ کے لیے۔',
      en: 'ZehniSakoon is built by Faiza Mahreen Bangash for the KP Youth Innovation & Entrepreneurship Competition 2026.',
    },
  },
  {
    heading: { ps: 'اوسنی حالت', ur: 'موجودہ حالت', en: 'Current status' },
    body: {
      ps: 'دا ایپ لا تر اوسه د عامه کارونې لپاره بشپړ چمتو نه دی. مخکې له پیل، کلینیکي کتنه، د مرستې شمېرو بیا تصدیق، امنیتي ازموینه او د پښتو اصلي ویونکو له خوا د ژباړې کتنه پکار ده.',
      ur: 'یہ ایپ ابھی عوامی استعمال کے لیے مکمل تیار نہیں ہے۔ باضابطہ آغاز سے پہلے کلینیکل جائزہ، ہیلپ لائن نمبروں کی دوبارہ تصدیق، سیکیورٹی ٹیسٹنگ اور مقامی پشتو بولنے والوں سے ترجمے کا جائزہ ضروری ہے۔',
      en: 'This app is not yet fully ready for public mental-health use. Before launch it needs clinical review, re-verification of helplines, security testing and review of translations by native Pashto speakers.',
    },
  },
];

export default function AboutPage() {
  const { dir, tr } = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'زموږ په اړه', ur: 'ہمارے بارے میں', en: 'About ZehniSakoon' }} />
      <Prose sections={SECTIONS} />
      <Link href="/partners" className="inline-block mt-6 rounded-full bg-white border border-[#e4e6dd] px-4 py-2 font-bold text-ocean-700">
        {tr({ ps: 'ملګرتیا', ur: 'شراکت داری', en: 'Partnerships' })}
      </Link>
    </div>
  );
}
