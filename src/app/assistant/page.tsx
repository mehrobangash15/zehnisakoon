'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';


// The optional AI assistant is NOT active. This page tells people honestly
// what it would be, and the rules it must follow before it is ever switched on.
export default function AssistantPage() {
  const { tr, dir } = useLanguage();
  const rules = [
    { ps: 'دا به تل ووایي چې دا یو کمپیوټري پروګرام دی، نه انسان او نه ډاکټر.', ur: 'یہ ہمیشہ بتائے گا کہ یہ کمپیوٹر پروگرام ہے، انسان یا ڈاکٹر نہیں۔', en: 'It will always say it is a computer program, not a person or a doctor.' },
    { ps: 'دا به هېڅکله تشخیص یا درمل ونه ښیي.', ur: 'یہ کبھی تشخیص یا دوا تجویز نہیں کرے گا۔', en: 'It will never diagnose or suggest medicines.' },
    { ps: 'د بحران په نښو کې به سمدستي تصدیق شوې شمېرې (۱۱۲۲) وښیي. دا به هېڅکله د بحران یوازینۍ مرسته نه وي.', ur: 'بحران کی علامات پر فوراً تصدیق شدہ نمبر (۱۱۲۲) دکھائے گا۔ یہ کبھی بحران میں واحد مدد نہیں ہوگا۔', en: 'If there are signs of crisis it will show checked numbers (1122) at once. It will never be the only crisis support.' },
    { ps: 'ستاسو ډایري هېڅکله ورته نه لېږل کیږي.', ur: 'آپ کا جرنل کبھی اسے نہیں بھیجا جائے گا۔', en: 'Your journal will never be sent to it.' },
    { ps: 'تاسو به مخکې له کارولو څخه وپوهېږئ چې ستاسو پیغامونه چېرته ځي، او خپله رضایت به ورکوئ.', ur: 'استعمال سے پہلے آپ کو بتایا جائے گا کہ پیغامات کہاں جاتے ہیں، اور آپ کی رضامندی لی جائے گی۔', en: 'Before using it you will be told where your messages go, and asked for your consent.' },
    { ps: 'له ۱۸ کالو کم عمر کسانو لپاره به نه وي، تر هغه چې د ساتنې قواعد جوړ شي.', ur: '۱۸ سال سے کم عمر کے لیے نہیں ہوگا جب تک حفاظتی اصول نہ بنیں۔', en: 'It will not be offered to under-18s until safeguarding rules are in place.' },
  ];
  return (
    <div className="max-w-2xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'مرستندوی (فعال نه دی)', ur: 'معاون (فعال نہیں)', en: 'Assistant (not active)' }} backHref="/support" />
      <div className="rounded-3xl bg-sunset-50 border border-sunset-200 p-5 mb-6">
        <p className="text-gray-700 leading-relaxed">
          {tr({
            ps: 'یو اختیاري AI مرستندوی پلان شوی چې د ایپ په کارولو او د تمرینونو په موندلو کې مرسته وکړي. دا اوس فعال نه دی، ځکه چې د رواني روغتیا ماهر کتنه، د محرمیت قواعد او ازموینه لا پاتې دي.',
            ur: 'ایک اختیاری AI معاون منصوبے میں ہے جو ایپ استعمال کرنے اور مشقیں ڈھونڈنے میں مدد دے گا۔ یہ ابھی فعال نہیں، کیونکہ ماہرِ نفسیات کی جانچ، رازداری کے اصول اور ٹیسٹنگ ابھی باقی ہیں۔',
            en: 'An optional AI assistant is planned to help people use the app and find exercises. It is not active, because clinical review, privacy rules and safety testing are still to be done.',
          })}
        </p>
      </div>
      <h2 className="text-lg font-bold text-ocean-700 mb-3">{tr({ ps: 'هغه قواعد چې باید ومني', ur: 'وہ اصول جن کی پابندی لازمی ہوگی', en: 'Rules it must follow' })}</h2>
      <ul className="space-y-2 mb-6">
        {rules.map((r, i) => <li key={i} className="glass-card rounded-2xl p-3 text-gray-700 leading-relaxed">{tr(r)}</li>)}
      </ul>
      <div className="flex flex-wrap gap-2">
        <Link href="/crisis" className="rounded-full bg-red-500 text-white px-4 py-2 font-bold">{tr({ ps: 'اوس مرسته', ur: 'ابھی مدد', en: 'Help now' })}</Link>
        <Link href="/learn/topics" className="rounded-full bg-white border border-[#e4e6dd] px-4 py-2 font-bold text-ocean-700">{tr({ ps: 'موضوعات ولولئ', ur: 'موضوعات پڑھیں', en: 'Read topics' })}</Link>
      </div>
    </div>
  );
}
