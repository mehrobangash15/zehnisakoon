'use client';

import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Prose, { ProseSection } from '@/components/Prose';

const SECTIONS: ProseSection[] = [
  {
    heading: { ps: 'دا ایپ څه دی', ur: 'یہ ایپ کیا ہے', en: 'What this app is' },
    body: {
      ps: 'ذهني سکون د ښه والي او پوهاوي وړیا وسیله ده. دا طبي خدمت نه دی، تشخیص نه کوي او درمل نه وړاندیز کوي.',
      ur: 'ذہنی سکون فلاح اور آگاہی کا ایک مفت ذریعہ ہے۔ یہ طبی سروس نہیں ہے، تشخیص نہیں کرتا اور دوا تجویز نہیں کرتا۔',
      en: 'ZehniSakoon is a free wellbeing and awareness tool. It is not a medical service. It does not diagnose and does not recommend medicines.',
    },
  },
  {
    heading: { ps: 'په بیړني حالت کې', ur: 'ہنگامی حالت میں', en: 'In an emergency' },
    body: {
      ps: 'دا ایپ د بیړنۍ مرستې ځای نه نیسي. که ستاسو یا د بل چا ژوند په خطر کې وي، ۱۱۲۲ ته زنګ ووهئ یا نږدې روغتون ته لاړ شئ.',
      ur: 'یہ ایپ ہنگامی مدد کا متبادل نہیں ہے۔ اگر آپ کی یا کسی اور کی جان خطرے میں ہو تو ۱۱۲۲ پر کال کریں یا قریبی ہسپتال جائیں۔',
      en: 'This app is not an emergency service. If your life or someone else’s is in danger, call 1122 or go to the nearest hospital.',
    },
  },
  {
    heading: { ps: 'لوبې او تمرینونه', ur: 'گیمز اور مشقیں', en: 'Games and exercises' },
    body: {
      ps: 'لوبې او تمرینونه د آرامۍ، پاملرنې او ورځنۍ عادتونو لپاره دي. دا درملنه نه ده.',
      ur: 'گیمز اور مشقیں سکون، توجہ اور روزمرہ عادتوں کے لیے ہیں۔ یہ علاج نہیں ہیں۔',
      en: 'Games and exercises are for relaxation, attention and healthy habits. They are not treatment.',
    },
  },
  {
    heading: { ps: 'معلومات', ur: 'معلومات', en: 'Information' },
    body: {
      ps: 'موږ هڅه کوو چې معلومات سم او تازه وي، او د مرستې شمېرې له عامه سرچینو سره چک کوو. بیا هم، شمېرې او وختونه بدلېدای شي. مهرباني وکړئ مهمې پرېکړې له ډاکټر سره وکړئ.',
      ur: 'ہم کوشش کرتے ہیں کہ معلومات درست اور تازہ ہوں، اور ہیلپ لائن نمبر عوامی ذرائع سے چیک کرتے ہیں۔ پھر بھی نمبر اور اوقات بدل سکتے ہیں۔ براہِ کرم اہم فیصلے ڈاکٹر سے مشورہ کر کے کریں۔',
      en: 'We try to keep information accurate and current, and we check helpline numbers against public sources. Numbers and hours can still change. Please make important health decisions with a doctor.',
    },
  },
  {
    heading: { ps: 'کارول', ur: 'استعمال', en: 'Use' },
    body: {
      ps: 'ایپ وړیا دی. مهرباني وکړئ په درناوي یې وکاروئ. ۱۸ کلن نه کم عمر کاروونکي باید د یو باوري لوی سره خبرې وکړي که ستونزه لري.',
      ur: 'ایپ مفت ہے۔ براہِ کرم احترام سے استعمال کریں۔ ۱۸ سال سے کم عمر صارفین مشکل ہو تو کسی قابلِ اعتماد بڑے سے بات کریں۔',
      en: 'The app is free. Please use it respectfully. Users under 18 are encouraged to talk to a trusted adult if they are struggling.',
    },
  },
];

export default function TermsPage() {
  const { dir, tr } = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'د کارونې شرطونه', ur: 'استعمال کی شرائط', en: 'Terms of use' }} />
      <Prose sections={SECTIONS} />
      <p className="text-xs text-gray-500 mt-4">{tr({ ps: 'وروستی تازه کول:', ur: 'آخری تجدید:', en: 'Last updated:' })} <span dir="ltr">2026-12-14</span></p>
    </div>
  );
}
