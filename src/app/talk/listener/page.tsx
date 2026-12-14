'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Prose, { ProseSection } from '@/components/Prose';

const SECTIONS: ProseSection[] = [
  {
    heading: { ps: 'دا به څه وي', ur: 'یہ کیا ہو گا', en: 'What it will be' },
    body: {
      ps: 'تاسو به وکولی شئ یو لیکلی پیغام ولېږئ او یو روزل شوی اورېدونکی به درته ځواب درکړي. تاسو کولی شئ پرته له نوم څخه وکاروئ، او که وغواړئ ښځینه اورېدونکې وټاکئ.',
      ur: 'آپ ایک تحریری پیغام بھیج سکیں گے اور ایک تربیت یافتہ سننے والا جواب دے گا۔ آپ نام کے بغیر استعمال کر سکیں گے، اور چاہیں تو خاتون سننے والی چن سکیں گے۔',
      en: 'You will be able to send a written message and a trained listener will reply. You can stay anonymous, and choose a female listener if you prefer.',
    },
  },
  {
    heading: { ps: 'اورېدونکي څوک دي', ur: 'سننے والے کون ہیں', en: 'Who listeners are' },
    body: {
      ps: 'اورېدونکي د احساساتي ملاتړ لپاره روزل شوي او د مسلکي ماهرانو تر څارنې لاندې کار کوي. دوی تشخیص نه کوي، درمل نه لیکي او ځان رواني پوه نه بولي.',
      ur: 'سننے والے جذباتی سہارے کے لیے تربیت یافتہ ہیں اور ماہرین کی نگرانی میں کام کرتے ہیں۔ وہ تشخیص نہیں کرتے، دوا تجویز نہیں کرتے اور خود کو ماہرِ نفسیات نہیں کہتے۔',
      en: 'Listeners are trained in emotional support and work under the supervision of qualified professionals. They do not diagnose, do not prescribe medicine and do not present themselves as psychologists.',
    },
  },
  {
    heading: { ps: 'خوندیتوب', ur: 'حفاظت', en: 'Safety' },
    body: {
      ps: '• د ځواب وخت به په ښکاره ویل کیږي. دا بیړنی خدمت نه دی.\n• ستاسو خبرې پټې ساتل کیږي، خو که ژوند په خطر کې وي، اورېدونکي به تاسو بیړنۍ مرستې ته ورولېږي.\n• له ۱۸ کالو کم عمر کسانو لپاره به ځانګړي خوندیتوب قواعد وي، او د لویانو او ماشومانو تر منځ ازاده پیغام رسونه به نه وي.',
      ur: '• جواب کا وقت واضح بتایا جائے گا۔ یہ ہنگامی سروس نہیں ہے۔\n• آپ کی بات راز میں رہے گی، لیکن جان کو خطرہ ہو تو سننے والے آپ کو فوری مدد کی طرف بھیجیں گے۔\n• ۱۸ سال سے کم عمر افراد کے لیے خاص حفاظتی اصول ہوں گے، اور بڑوں اور بچوں کے درمیان آزادانہ پیغام رسانی نہیں ہو گی۔',
      en: '• Response times will be stated clearly. This is not an emergency service.\n• What you share stays confidential, but if a life is in danger, listeners will refer you to urgent help.\n• There will be special safeguarding rules for under-18s, and no unrestricted messaging between adults and minors.',
    },
  },
  {
    heading: { ps: 'کله به پیل شي', ur: 'کب شروع ہو گا', en: 'When it will start' },
    body: {
      ps: 'یوازې هغه وخت چې روزل شوي اورېدونکي، د څارنې نظام او د خوندیتوب پالیسي چمتو وي. تر هغه وخته دا خدمت فعال نه دی.',
      ur: 'صرف تب جب تربیت یافتہ سننے والے، نگرانی کا نظام اور حفاظتی پالیسی تیار ہوں۔ تب تک یہ سروس فعال نہیں ہے۔',
      en: 'Only once trained listeners, supervision and safeguarding procedures are in place. Until then, this service is not active.',
    },
  },
];

export default function ListenerPage() {
  const { tr, dir } = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'روزل شوی اورېدونکی', ur: 'تربیت یافتہ سننے والا', en: 'Trained listener' }} backHref="/talk" />
      <div className="rounded-3xl bg-sunset-50 border border-sunset-200 p-5 mb-5">
        <p className="text-gray-800 font-semibold">{tr({ ps: 'دا خدمت لا فعال نه دی. پیغامونه نه شي لېږل کېدای.', ur: 'یہ سروس ابھی فعال نہیں۔ پیغام نہیں بھیجے جا سکتے۔', en: 'This service is not active yet. Messages cannot be sent.' })}</p>
        <p className="text-gray-700 mt-1">{tr({ ps: 'که همدا اوس له چا سره خبرو ته اړتیا لرئ:', ur: 'اگر ابھی کسی سے بات کرنی ہے:', en: 'If you need to talk to someone now:' })} <Link href="/crisis" className="underline font-bold text-red-600">{tr({ ps: 'مرستې شمېرې', ur: 'ہیلپ لائن نمبر', en: 'helpline numbers' })}</Link></p>
      </div>
      <Prose sections={SECTIONS} />
    </div>
  );
}
