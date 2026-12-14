'use client';

import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Icon from '@/components/Icon';
import ProfessionalList from '@/components/ProfessionalList';
import { PROFESSIONALS } from '@/data/professionals';

const PLANNED: { icon: string; title: L; desc: L }[] = [
  {
    icon: 'user',
    title: { ps: 'تصدیق شوي ماهران', ur: 'تصدیق شدہ ماہرین', en: 'Verified professionals' },
    desc: { ps: 'رواني ډاکټران او کلینیکي رواني پوهان، یوازې د اسنادو له کتنې وروسته', ur: 'سائیکاٹرسٹ اور کلینیکل سائیکالوجسٹ، صرف اسناد کی جانچ کے بعد', en: 'Psychiatrists and clinical psychologists, listed only after their credentials are checked' },
  },
  {
    icon: 'headphones',
    title: { ps: 'آنلاین یا مخامخ', ur: 'آن لائن یا آمنے سامنے', en: 'Online or in person' },
    desc: { ps: 'تاسو به وټاکئ چې څنګه خبرې کوئ', ur: 'آپ خود چنیں گے کہ کیسے بات کرنی ہے', en: 'You choose how you want to talk' },
  },
  {
    icon: 'users',
    title: { ps: 'ښځینه ماهرانې', ur: 'خواتین ماہرین', en: 'Female professionals' },
    desc: { ps: 'که له ښځې ماهرې سره خبرې غواړئ', ur: 'اگر آپ کسی خاتون ماہر سے بات کرنا چاہیں', en: 'If you prefer to speak with a woman' },
  },
  {
    icon: 'lock',
    title: { ps: 'محرمیت', ur: 'رازداری', en: 'Privacy' },
    desc: { ps: 'یوازې اړین معلومات، او د محرمیت حدود به په واضح ډول بیان شي', ur: 'صرف ضروری معلومات، اور رازداری کی حدود واضح طور پر بتائی جائیں گی', en: 'Only the information needed, with the limits of confidentiality explained clearly' },
  },
];

export default function ProfessionalPage() {
  const { tr, dir } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader titleKey="menuProfessional" backHref="/support" />

      <ProfessionalList />
      {PROFESSIONALS.length === 0 && (
      <div className="rounded-3xl bg-sunset-50 border border-sunset-200 p-5 mb-6">
        <h2 className="text-lg font-bold text-ocean-700 mb-1">
          {tr({ ps: 'دا خدمت لا جوړېږي', ur: 'یہ سروس ابھی تیار ہو رہی ہے', en: 'This service is still being developed' })}
        </h2>
        <p className="text-gray-700 leading-relaxed">
          {tr({
            ps: 'تر اوسه هیڅ ماهر نه دی لیست شوی او ملاقاتونه نه شي بوک کېدای. موږ به یوازې هغه ماهران اضافه کړو چې اسناد یې تصدیق شوي وي. فیسونه به یوازې هغه وخت وښودل شي چې تایید شي.',
            ur: 'ابھی کوئی ماہر درج نہیں ہے اور ملاقات بُک نہیں ہو سکتی۔ ہم صرف ان ماہرین کو شامل کریں گے جن کی اسناد کی تصدیق ہو چکی ہو۔ فیس صرف تصدیق کے بعد دکھائی جائے گی۔',
            en: 'No professionals are listed yet and appointments cannot be booked. We will only add professionals whose credentials have been verified. Fees will only be shown once they are confirmed.',
          })}
        </p>
      </div>
      )}

      <h2 className="text-lg font-bold text-ocean-700 mb-3">
        {tr({ ps: 'دا به څه وړاندې کړي', ur: 'یہ کیا پیش کرے گی', en: 'What it will offer' })}
      </h2>
      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        {PLANNED.map((f) => (
          <div key={f.icon} className="glass-card rounded-2xl p-4 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-lavender-100 text-ocean-700 flex items-center justify-center flex-shrink-0">
              <Icon name={f.icon} className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">{tr(f.title)}</h3>
              <p className="text-sm text-gray-500">{tr(f.desc)}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="glass-card rounded-3xl p-5 mb-6">
        <h2 className="text-lg font-bold text-ocean-700 mb-2">
          {tr({ ps: 'تر هغه وخته، مرسته چېرته ومومئ', ur: 'تب تک مدد کہاں سے لیں', en: 'Until then, where to get help' })}
        </h2>
        <ul className="list-disc ps-5 space-y-1 text-gray-700 leading-relaxed">
          <li>{tr({ ps: 'خپل ډاکټر یا نږدې روغتیايي مرکز ته لاړ شئ. هغوی کولی شي تاسو رواني ډاکټر ته ولېږي.', ur: 'اپنے ڈاکٹر یا قریبی مرکزِ صحت سے رجوع کریں۔ وہ آپ کو سائیکاٹرسٹ کے پاس بھیج سکتے ہیں۔', en: 'See your family doctor or nearest health centre. They can refer you to a psychiatrist.' })}</li>
          <li>{tr({ ps: 'لوی تدریسي روغتونونه د رواني ناروغیو څانګې لري (OPD).', ur: 'بڑے تدریسی ہسپتالوں میں نفسیات کا شعبہ (او پی ڈی) ہوتا ہے۔', en: 'Large teaching hospitals have psychiatry outpatient departments (OPD).' })}</li>
          <li>{tr({ ps: 'د روزن مشورې لاین ته زنګ ووهئ.', ur: 'روزن کاؤنسلنگ ہیلپ لائن پر کال کریں۔', en: 'Call the Rozan Counseling Helpline.' })}</li>
        </ul>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/directory" className="inline-flex items-center gap-2 text-calm-600 font-bold underline underline-offset-4">
            {tr({ ps: 'په خپله ولسوالۍ کې روغتونونه', ur: 'اپنے ضلع کے ہسپتال', en: 'Hospitals in your district' })}
          </Link>
          <Link href="/prepare" className="inline-flex items-center gap-2 text-calm-600 font-bold underline underline-offset-4">
            {tr({ ps: 'د ډاکټر لیدنې ته چمتووالی', ur: 'ڈاکٹر سے ملاقات کی تیاری', en: 'Prepare for a doctor’s visit' })}
          </Link>
          <Link href="/crisis" className="inline-flex items-center gap-2 text-calm-600 font-bold underline underline-offset-4">
            {tr({ ps: 'ټولې شمېرې وګورئ', ur: 'تمام نمبر دیکھیں', en: 'See all numbers' })}
          </Link>
        </div>
      </section>

      <section className="glass-card rounded-3xl p-5">
        <h2 className="font-bold text-ocean-700 mb-1">
          {tr({ ps: 'ماهرانو لپاره', ur: 'ماہرین کے لیے', en: 'For professionals' })}
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          {tr({
            ps: 'که تاسو رواني ډاکټر یا کلینیکي رواني پوه یاست او غواړئ یوځای شئ، نوم لیکنه لا نه ده پرانیستل شوې. د تصدیق پروسه (لکه د PMDC ثبت) به مخکې له مخکې اعلان شي.',
            ur: 'اگر آپ سائیکاٹرسٹ یا کلینیکل سائیکالوجسٹ ہیں اور شامل ہونا چاہتے ہیں تو رجسٹریشن ابھی شروع نہیں ہوئی۔ تصدیق کا طریقہ (جیسے PMDC رجسٹریشن) پہلے سے بتایا جائے گا۔',
            en: 'If you are a psychiatrist or clinical psychologist and would like to join, registration is not open yet. The verification process (such as PMDC registration) will be published first.',
          })}
        </p>
      </section>
    </div>
  );
}
