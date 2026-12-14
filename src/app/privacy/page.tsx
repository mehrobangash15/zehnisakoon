'use client';

import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Prose, { ProseSection } from '@/components/Prose';
import DeleteDataButton from '@/components/DeleteDataButton';

const SECTIONS: ProseSection[] = [
  {
    heading: { ps: 'لنډیز', ur: 'خلاصہ', en: 'In short' },
    body: {
      ps: '• نوم لیکنې ته اړتیا نشته.\n• هر څه چې تاسو لیکئ (مزاج، ډایري، لیکونه) یوازې ستاسو په ټیلیفون کې پاتې کیږي.\n• موږ ستاسو معلومات نه پلورو، نه شریکوو، او هیڅ اعلاني تعقیبونکی نه کاروو.\n• هر وخت کولی شئ خپل ټول معلومات پاک کړئ.',
      ur: '• رجسٹریشن کی ضرورت نہیں۔\n• آپ جو کچھ لکھتے ہیں (موڈ، جرنل، خطوط) صرف آپ کے فون پر رہتا ہے۔\n• ہم آپ کا ڈیٹا نہ بیچتے ہیں، نہ شیئر کرتے ہیں، اور کوئی اشتہاری ٹریکر استعمال نہیں کرتے۔\n• آپ کسی بھی وقت اپنا تمام ڈیٹا حذف کر سکتے ہیں۔',
      en: '• No sign-up is needed.\n• Everything you write (moods, journal, letters) stays only on your phone.\n• We do not sell or share your data, and we use no advertising trackers.\n• You can delete all your data at any time.',
    },
  },
  {
    heading: { ps: 'موږ څه ساتو او ولې', ur: 'ہم کیا محفوظ کرتے ہیں اور کیوں', en: 'What is stored and why' },
    body: {
      ps: 'ستاسو د براوزر په محلي ذخیره (localStorage) کې: ستاسو ژبه، د مزاج یادښتونه، ډایري، لیکونه، د لوبو او باغ پرمختګ، او یادونې. دا یوازې د دې لپاره دي چې ایپ ستاسو لپاره کار وکړي. دا زموږ سرور ته نه لېږل کیږي.\nد آفلاین کار لپاره، ایپ خپلې پاڼې په ټیلیفون کې ساتي. په دې کې ستاسو شخصي لیکنې نه شاملې دي.',
      ur: 'آپ کے براؤزر کی مقامی اسٹوریج (localStorage) میں: آپ کی زبان، موڈ کے اندراجات، جرنل، خطوط، گیمز اور باغ کی پیش رفت، اور یاد دہانیاں۔ یہ صرف اس لیے ہیں کہ ایپ آپ کے لیے کام کرے۔ یہ ہمارے سرور پر نہیں بھیجے جاتے۔\nآف لائن کام کے لیے ایپ اپنے صفحات فون میں محفوظ کرتی ہے۔ اس میں آپ کی ذاتی تحریریں شامل نہیں ہوتیں۔',
      en: 'In your browser’s local storage: your language, mood entries, journal, letters, game and garden progress, and reminders. They exist only so the app works for you. They are not sent to our server.\nFor offline use the app saves its own pages on your phone. Your personal writing is not part of that.',
    },
  },
  {
    heading: { ps: 'شریک ټیلیفونونه', ur: 'مشترکہ فون', en: 'Shared phones' },
    body: {
      ps: 'که بل څوک هم ستاسو ټیلیفون کاروي، هغوی ښايي ستاسو یادښتونه ولیدلی شي. ښه به وي چې د ټیلیفون قلف وکاروئ، یا وروسته خپل معلومات پاک کړئ. یادونې هیڅکله شخصي معلومات نه ښيي.',
      ur: 'اگر کوئی اور بھی آپ کا فون استعمال کرتا ہے تو وہ آپ کے نوٹس دیکھ سکتا ہے۔ فون کا لاک استعمال کریں، یا بعد میں اپنا ڈیٹا حذف کر دیں۔ یاد دہانیوں میں کبھی ذاتی معلومات نہیں دکھائی جاتیں۔',
      en: 'If someone else uses your phone, they may be able to see your notes. Use a phone lock, or delete your data afterwards. Reminders never show personal details.',
    },
  },
  {
    heading: { ps: 'هغه څه چې موږ یې نه کوو', ur: 'ہم کیا نہیں کرتے', en: 'What we do not do' },
    body: {
      ps: '• ستاسو شخصي لیکنې مصنوعي ذهانت (AI) خدماتو ته نه لېږو.\n• ستاسو معلومات له کورنۍ، کارګمارونکي یا بل چا سره نه شریکوو.\n• اعلانونه یا تعقیبونکي نه کاروو.',
      ur: '• ہم آپ کی ذاتی تحریریں کسی مصنوعی ذہانت (AI) سروس کو نہیں بھیجتے۔\n• ہم آپ کا ڈیٹا گھر والوں، آجر یا کسی اور سے شیئر نہیں کرتے۔\n• ہم اشتہارات یا ٹریکرز استعمال نہیں کرتے۔',
      en: '• We do not send your personal writing to any AI service.\n• We do not share your data with family, employers or anyone else.\n• We do not use ads or trackers.',
    },
  },
  {
    heading: { ps: 'راتلونکي خدمتونه', ur: 'آئندہ سروسز', en: 'Future services' },
    body: {
      ps: 'که وروسته داسې خدمتونه راشي چې سرور ته اړتیا لري (لکه له ماهر سره ملاقات)، موږ به مخکې له مخکې په ښکاره ووایو چې کوم معلومات اخیستل کیږي، ولې، او ستاسو اجازه به واخلو.',
      ur: 'اگر بعد میں ایسی سروسز آئیں جنہیں سرور کی ضرورت ہو (جیسے ماہر سے ملاقات)، تو ہم پہلے واضح بتائیں گے کہ کون سا ڈیٹا لیا جائے گا، کیوں، اور آپ کی اجازت لیں گے۔',
      en: 'If services that need a server are added later (such as booking a professional), we will first explain clearly what data is collected and why, and ask for your consent.',
    },
  },
];

export default function PrivacyPage() {
  const { tr, dir } = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'محرمیت', ur: 'رازداری کی پالیسی', en: 'Privacy policy' }} />
      <Prose sections={SECTIONS} />
      <section className="glass-card rounded-2xl p-5 mt-4">
        <h2 className="text-lg font-bold text-ocean-700 mb-2">{tr({ ps: 'خپل معلومات پاک کړئ', ur: 'اپنا ڈیٹا حذف کریں', en: 'Delete your data' })}</h2>
        <p className="text-gray-600 mb-3">{tr({ ps: 'دا تڼۍ هر هغه څه پاکوي چې ذهني سکون په دې وسیله کې ساتلي.', ur: 'یہ بٹن وہ سب کچھ حذف کر دیتا ہے جو ذہنی سکون نے اس ڈیوائس پر محفوظ کیا ہے۔', en: 'This button removes everything ZehniSakoon has saved on this device.' })}</p>
        <DeleteDataButton />
      </section>
      <p className="text-xs text-gray-500 mt-4">{tr({ ps: 'وروستی تازه کول:', ur: 'آخری تجدید:', en: 'Last updated:' })} <span dir="ltr">2026-12-14</span></p>
    </div>
  );
}
