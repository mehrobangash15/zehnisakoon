'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import QuickExit from '@/components/QuickExit';
import ArticleList from '@/components/ArticleList';
import HelplineCard from '@/components/HelplineCard';
import { articlesIn } from '@/data/articles';
import { HELPLINES } from '@/data/helplines';

export default function WomenPage() {
  const { tr, dir } = useLanguage();
  const lines = HELPLINES.filter((h) => h.group === 'women' || h.id === 'rozan');

  return (
    <div className="max-w-3xl mx-auto px-5 py-6 pb-24" dir={dir}>
      <QuickExit />
      <PageHeader title={{ ps: 'د ښځو ښه والی', ur: 'خواتین کی فلاح', en: 'Women’s Wellbeing' }} backHref="/support" />

      <p className="text-gray-600 leading-relaxed mb-4">
        {tr({
          ps: 'دا ځای ستاسو لپاره دی. دلته د کورنۍ فشار، واده، امیدوارۍ، یوازېتوب او ځان باور په اړه ساده معلومات او باوري مرسته شته.',
          ur: 'یہ جگہ آپ کے لیے ہے۔ یہاں خاندانی دباؤ، شادی، حمل، تنہائی اور خود اعتمادی کے بارے میں آسان معلومات اور قابلِ اعتماد مدد موجود ہے۔',
          en: 'This space is for you. Here you will find simple information and trusted help about family pressure, marriage, pregnancy, loneliness and confidence.',
        })}
      </p>

      <div className="rounded-2xl bg-lavender-100 p-4 mb-6 text-sm text-gray-700 leading-relaxed">
        <p className="font-bold mb-1">{tr({ ps: 'ستاسو د خوندیتوب لپاره', ur: 'آپ کی حفاظت کے لیے', en: 'For your safety' })}</p>
        <ul className="list-disc ps-5 space-y-1">
          <li>{tr({ ps: '"ژر وتل" تڼۍ سمدستي یوې عادي پاڼې ته ځي. په کمپیوټر کې درې ځله Esc هم همداسې کوي.', ur: '"فوری باہر" بٹن فوراً ایک عام صفحے پر لے جاتا ہے۔ کمپیوٹر پر تین بار Esc دبانے سے بھی ایسا ہوتا ہے۔', en: 'The “Quick exit” button jumps straight to an ordinary page. On a computer, pressing Esc three times does the same.' })}</li>
          <li>{tr({ ps: 'ستاسو ډایري او مزاج یوازې په همدې ټیلیفون کې ساتل کیږي. که بل څوک ستاسو ټیلیفون کاروي، د ډایري PIN قلف وکاروئ.', ur: 'آپ کا جرنل اور موڈ صرف اسی فون پر محفوظ ہیں۔ اگر کوئی اور آپ کا فون استعمال کرتا ہے تو جرنل کا PIN لاک استعمال کریں۔', en: 'Your journal and mood stay only on this phone. If someone else uses your phone, turn on the journal PIN lock.' })}</li>
          <li>{tr({ ps: 'که په خطر کې یاست، ۱۵ (پولیس) یا ۱۱۲۲ ته زنګ ووهئ.', ur: 'اگر آپ خطرے میں ہیں تو ۱۵ (پولیس) یا ۱۱۲۲ پر کال کریں۔', en: 'If you are in danger, call 15 (police) or 1122.' })}</li>
        </ul>
      </div>

      <h2 className="text-lg font-bold text-ocean-700 mb-3">{tr({ ps: 'موضوعات', ur: 'موضوعات', en: 'Topics' })}</h2>
      <ArticleList items={articlesIn('women')} />

      <h2 className="text-lg font-bold text-ocean-700 mt-8 mb-3">{tr({ ps: 'تصدیق شوې مرسته', ur: 'تصدیق شدہ مدد', en: 'Checked support services' })}</h2>
      <div className="space-y-3">{lines.map((h) => <HelplineCard key={h.id} h={h} />)}</div>

      <div className="glass-card rounded-2xl p-4 mt-6 text-sm text-gray-700 leading-relaxed">
        <p className="font-bold mb-1">{tr({ ps: 'ښځینه ماهره غواړئ؟', ur: 'خاتون ماہر چاہیے؟', en: 'Prefer a female professional?' })}</p>
        <p>{tr({
          ps: 'دا حق لرئ چې له ښځینه ډاکټرې یا رواني ماهرې سره خبرې وکړئ. کله چې روغتون ته ځئ، دا وغواړئ. زموږ د ماهرانو لارښود کې به دا انتخاب وي کله چې تصدیق شوي ماهران اضافه شي.',
          ur: 'آپ کو خاتون ڈاکٹر یا ماہرِ نفسیات سے بات کرنے کا حق ہے۔ ہسپتال جاتے وقت یہ درخواست کریں۔ ہماری ماہرین کی فہرست میں تصدیق شدہ ماہرین شامل ہونے پر یہ انتخاب موجود ہوگا۔',
          en: 'You have the right to ask for a female doctor or psychologist. Ask for this when you visit a hospital. Our professional directory will offer this choice once verified professionals are added.',
        })}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          <Link href="/journal" className="rounded-full bg-ocean-700 text-white px-4 py-2 font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{tr({ ps: 'شخصي ډایري', ur: 'ذاتی جرنل', en: 'Private journal' })}</Link>
          <Link href="/directory" className="rounded-full bg-white border border-[#e4e6dd] px-4 py-2 font-bold text-ocean-700">{tr({ ps: 'د ولسوالۍ خدمتونه', ur: 'ضلعی سروسز', en: 'District services' })}</Link>
        </div>
      </div>
    </div>
  );
}
