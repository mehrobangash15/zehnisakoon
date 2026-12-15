'use client';

import Link from 'next/link';

import { useLanguage, L } from '@/lib/LanguageContext';
import { APP_VERSION_LABEL, RELEASE_DATE } from '@/lib/app-config';
import { REVIEW, REVIEW_LABEL } from '@/data/review-status';
import PageHeader from '@/components/PageHeader';
import Prose, { ProseSection } from '@/components/Prose';

const AREA_NAMES: Record<keyof typeof REVIEW, L> = {
  screening: { ps: 'د ځان ارزونه', ur: 'خود جائزہ', en: 'Self-check' },
  articles: { ps: 'تعلیمي مطالب', ur: 'تعلیمی مضامین', en: 'Articles' },
  exercises: { ps: 'تمرینونه', ur: 'مشقیں', en: 'Exercises' },
  translations: { ps: 'ژباړې', ur: 'ترجمے', en: 'Translations' },
  crisis: { ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Crisis support' },
};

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
  {
    heading: { ps: 'څېړنه او زموږ ایپ', ur: 'تحقیق اور ہماری ایپ', en: 'Research and this app' },
    body: {
      ps: 'زموږ ځینې برخې د خپرو شویو څېړنو (لکه د روغ فکر پروګرام او PM+) له لارو چارو الهام اخلي. خو ذهني سکون په خپله لا تر اوسه په کومه څېړنه کې نه دی ازمویل شوی، نو موږ نه شو ویلای چې دا به ستاسو لپاره همغه پایلې ولري.',
      ur: 'ہمارے کچھ حصے شائع شدہ تحقیق (جیسے سوچ صحت مند پروگرام اور PM+) کے طریقوں سے متاثر ہیں۔ لیکن ذہنی سکون کو خود ابھی کسی تحقیق میں نہیں آزمایا گیا، اس لیے ہم یہ نہیں کہہ سکتے کہ آپ کے لیے بھی وہی نتائج ہوں گے۔',
      en: 'Some parts of the app draw on approaches from published research (such as the Thinking Healthy Programme and PM+). But ZehniSakoon itself has not yet been tested in a study, so we cannot say it will give the same results for you.',
    },
  },
];

export default function AboutPage() {
  const { dir, tr } = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'زموږ په اړه', ur: 'ہمارے بارے میں', en: 'About ZehniSakoon' }} />
      <Prose sections={SECTIONS} />
      <section className="glass-card rounded-2xl p-5 mt-4" data-testid="about-version">
        <h2 className="text-lg font-bold text-ocean-700 mb-2">{tr({ ps: 'نسخه او د کتنې حالت', ur: 'ورژن اور جائزے کی حالت', en: 'Version and review status' })}</h2>
        <p className="text-gray-700"><span dir="ltr">{APP_VERSION_LABEL}</span> · {tr({ ps: 'خپور شو', ur: 'جاری', en: 'released' })} <span dir="ltr">{RELEASE_DATE}</span></p>
        <ul className="mt-2 text-sm text-gray-700 space-y-1">
          {(Object.keys(REVIEW) as (keyof typeof REVIEW)[]).map((k) => (
            <li key={k}><strong>{tr(AREA_NAMES[k])}:</strong> {tr(REVIEW_LABEL[REVIEW[k].status])}. {tr(REVIEW[k].needs)}</li>
          ))}
        </ul>
      </section>
      <Link href="/partners" className="inline-block mt-6 rounded-full bg-white border border-[#e4e6dd] px-4 py-2 font-bold text-ocean-700">
        {tr({ ps: 'ملګرتیا', ur: 'شراکت داری', en: 'Partnerships' })}
      </Link>
    </div>
  );
}
