'use client';

import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import { CONTACT_EMAIL } from '@/lib/site-config';

// Community partnerships. No partner is listed until an agreement exists.
const WANTED: { title: L; desc: L }[] = [
  { title: { ps: 'روغتونونه او روغتیايي مرکزونه', ur: 'ہسپتال اور مراکزِ صحت', en: 'Hospitals and health centres' }, desc: { ps: 'د ولسوالۍ لارښود تصدیق او تازه ساتل', ur: 'ضلعی ڈائریکٹری کی تصدیق اور تازہ کاری', en: 'Confirming and updating the district directory' } },
  { title: { ps: 'پوهنتونونه', ur: 'جامعات', en: 'Universities' }, desc: { ps: 'د مطالبو کلینیکي کتنه او د پښتو/اردو ژباړې کتنه', ur: 'مواد کی طبی جانچ اور پشتو/اردو ترجمے کی جانچ', en: 'Clinical review of content and checking Pashto/Urdu translations' } },
  { title: { ps: 'غیر دولتي موسسې', ur: 'غیر سرکاری تنظیمیں', en: 'Non-profit organisations' }, desc: { ps: 'روزل شوي اورېدونکي، د ښځو او ځوانانو ملاتړ', ur: 'تربیت یافتہ سننے والے، خواتین اور نوجوانوں کی مدد', en: 'Trained listeners, support for women and youth' } },
  { title: { ps: 'ښوونځي او کالجونه', ur: 'اسکول اور کالج', en: 'Schools and colleges' }, desc: { ps: 'د زده کوونکو لپاره پوهاوی', ur: 'طلبہ کے لیے آگاہی', en: 'Awareness for students' } },
];

export default function PartnersPage() {
  const { tr, dir } = useLanguage();
  return (
    <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'ملګرتیا', ur: 'شراکت داری', en: 'Partnerships' }} backHref="/about" />
      <p className="text-gray-600 leading-relaxed mb-5">{tr({
        ps: 'ذهني سکون د ټولنې سره یوځای وده کوي. تر اوسه هېڅ رسمي ملګرتیا نشته؛ کله چې تړون وشي، دلته به لیست شي.',
        ur: 'ذہنی سکون کمیونٹی کے ساتھ مل کر بڑھتا ہے۔ ابھی کوئی باقاعدہ شراکت نہیں؛ معاہدہ ہونے پر یہاں درج کی جائے گی۔',
        en: 'ZehniSakoon grows with the community. There are no formal partnerships yet; partners will be listed here once an agreement exists.',
      })}</p>
      <h2 className="text-lg font-bold text-ocean-700 mb-3">{tr({ ps: 'موږ له چا سره کار کول غواړو', ur: 'ہم کن کے ساتھ کام کرنا چاہتے ہیں', en: 'Who we hope to work with' })}</h2>
      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        {WANTED.map((w, i) => (
          <div key={i} className="glass-card rounded-2xl p-4"><h3 className="font-bold text-gray-800">{tr(w.title)}</h3><p className="text-sm text-gray-500">{tr(w.desc)}</p></div>
        ))}
      </div>
      <div className="rounded-2xl bg-lavender-100 p-4 text-sm text-gray-700 leading-relaxed mb-5">
        <p className="font-bold mb-1">{tr({ ps: 'زموږ ژمنې', ur: 'ہمارے وعدے', en: 'Our promises' })}</p>
        <ul className="list-disc ps-5 space-y-1">
          <li>{tr({ ps: 'موږ هېڅکله د کاروونکو معلومات نه پلورو او نه یې شریکوو.', ur: 'ہم صارفین کا ڈیٹا کبھی نہیں بیچیں گے نہ شیئر کریں گے۔', en: 'We never sell or share users’ personal data.' })}</li>
          <li>{tr({ ps: 'هېڅ اعلانونه نشته.', ur: 'کوئی اشتہار نہیں۔', en: 'No advertising.' })}</li>
          <li>{tr({ ps: 'ملګري یوازې د دوی په اجازه لیست کیږي.', ur: 'شراکت دار صرف ان کی اجازت سے درج ہوں گے۔', en: 'Partners are only listed with their permission.' })}</li>
        </ul>
      </div>
      <p className="text-sm text-gray-700 mb-4">
        <Link href="/demo" className="underline font-bold text-ocean-700">{tr({ ps: 'د ښودنې لارښود', ur: 'مظاہرے کی رہنمائی', en: 'Presenter demo guide' })}</Link>
        {' · '}
        <Link href="/about" className="underline font-bold text-ocean-700">{tr({ ps: 'اوسنی حالت', ur: 'موجودہ حالت', en: 'Current status' })}</Link>
      </p>
      <p className="text-gray-700">
        {CONTACT_EMAIL
          ? <a className="underline font-bold text-ocean-700" href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
          : tr({ ps: 'د اړیکې معلومات ډېر ژر.', ur: 'رابطے کی تفصیلات جلد۔', en: 'Contact details coming soon.' })}
      </p>
    </div>
  );
}
