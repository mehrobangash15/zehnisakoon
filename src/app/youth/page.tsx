'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import ArticleList from '@/components/ArticleList';
import HelplineCard from '@/components/HelplineCard';
import Icon from '@/components/Icon';
import { articlesIn } from '@/data/articles';
import { HELPLINES } from '@/data/helplines';

export default function YouthPage() {
  const { tr, dir } = useLanguage();
  const child = HELPLINES.find((h) => h.id === 'child')!;
  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'د ځوانانو ښه والی', ur: 'نوجوانوں کی فلاح', en: 'Youth Wellbeing' }} backHref="/support" />
      <p className="text-gray-600 leading-relaxed mb-5">
        {tr({
          ps: 'ازموینې، د مسلک اندېښنې، ټولنیزې رسنۍ او د کورنۍ هیلې. دلته ساده لارښوونې او یو تمرین شته چې خپل فکرونه منظم کړئ.',
          ur: 'امتحانات، کیریئر کی فکر، سوشل میڈیا اور گھر والوں کی توقعات۔ یہاں آسان رہنمائی اور خیالات ترتیب دینے کی ایک مشق ہے۔',
          en: 'Exams, career worries, social media and family expectations. Here you will find simple guidance and an exercise to sort out your thoughts.',
        })}
      </p>

      <Link href="/youth/control" className="block rounded-3xl bg-ocean-700 text-white p-5 mb-6 hover:bg-ocean-800">
        <span className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center"><Icon name="clipboard" className="w-6 h-6" /></span>
          <span className="flex-1">
            <span className="block text-lg font-bold">{tr({ ps: 'نن زه په څه واک لرم؟', ur: 'آج میرے اختیار میں کیا ہے؟', en: 'What Can I Control Today?' })}</span>
            <span className="block text-sm opacity-90">{tr({ ps: 'خپلې اندېښنې وویشئ او یو کوچنی پلان جوړ کړئ', ur: 'اپنی پریشانیاں بانٹیں اور ایک چھوٹا پلان بنائیں', en: 'Sort your worries and make a small plan' })}</span>
          </span>
        </span>
      </Link>

      <h2 className="text-lg font-bold text-ocean-700 mb-3">{tr({ ps: 'موضوعات', ur: 'موضوعات', en: 'Topics' })}</h2>
      <ArticleList items={articlesIn('youth')} />

      <div className="rounded-2xl bg-sunset-100/60 border border-sunset-200 p-4 mt-8 text-sm text-gray-700 leading-relaxed">
        <p className="font-bold mb-1">{tr({ ps: 'که له ۱۸ کالو کم یاست', ur: 'اگر آپ کی عمر ۱۸ سال سے کم ہے', en: 'If you are under 18' })}</p>
        <p className="mb-3">{tr({
          ps: 'له یوه باوري لوی سره خبرې وکړئ: مور، پلار، ښوونکی یا خپلوان. که څوک تاسو ته زیان رسوي، یا خوندي نه یاست، دا ستاسو ګناه نه ده. د ماشومانو ساتنې لاین ته زنګ ووهئ. په دې ایپ کې هېڅ پرانیستې چټ نشته.',
          ur: 'کسی قابلِ اعتماد بڑے سے بات کریں: امی، ابو، استاد یا رشتہ دار۔ اگر کوئی آپ کو نقصان پہنچا رہا ہے یا آپ محفوظ نہیں تو یہ آپ کی غلطی نہیں۔ چائلڈ پروٹیکشن ہیلپ لائن پر کال کریں۔ اس ایپ میں کوئی کھلی چیٹ نہیں ہے۔',
          en: 'Talk to an adult you trust: a parent, teacher or relative. If someone is hurting you or you do not feel safe, it is not your fault. Call the Child Protection Helpline. This app has no open chat with strangers.',
        })}</p>
        <HelplineCard h={child} />
      </div>
    </div>
  );
}
