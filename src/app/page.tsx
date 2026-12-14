'use client';

import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import BrandMark from '@/components/BrandMark';
import MoodCheckIn from '@/components/MoodCheckIn';
import SectionTile from '@/components/SectionTile';
import Icon from '@/components/Icon';
import { SECTIONS } from '@/data/sections';
import { FEATURED_TOPICS } from '@/data/featured';
import { dailyFor, DAILY } from '@/data/daily';
import { useEffect, useState } from 'react';

const TAGLINES: L = {
  en: 'Your Mind Matters. You Are Not Alone.',
  ur: 'آپ اہم ہیں۔ آپ کے احساسات اہم ہیں۔',
  ps: 'ستاسو احساسات مهم دي. تاسو یوازې نه یاست.',
};

function dayOfYear() {
  const now = new Date();
  return Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
}

export default function Home() {
  const { tr, dir, lang } = useLanguage();
  // Pick the featured topic after mount so the static HTML and the phone agree
  const [day, setDay] = useState(0);
  useEffect(() => setDay(dayOfYear()), []);
  const featured = FEATURED_TOPICS[day % FEATURED_TOPICS.length];
  const [todayAct, setTodayAct] = useState(DAILY[0]);
  useEffect(() => setTodayAct(dailyFor()), []);

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      {/* Welcome */}
      <section className="rounded-3xl bg-white border border-[#dcebe2] p-6 mb-5 animate-fade-in">
        <div className="flex items-center gap-4 mb-4">
          <BrandMark className="w-16 h-16 flex-shrink-0" />
          <div>
            <p lang="ur" className="brand-urdu text-3xl text-ocean-700">ذہنی سکون</p>
            <p lang="en" className="brand-latin text-xl font-extrabold text-calm-600">ZehniSakoon</p>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-ocean-700 mb-2">{tr(TAGLINES)}</h1>
        {lang !== 'en' && <p lang="en" dir="ltr" className="text-sm text-gray-500 mb-2">{TAGLINES.en}</p>}
        <p className="text-gray-600 leading-relaxed">
          {tr({
            ps: 'ښه راغلاست. ذهني سکون د خیبر پښتونخوا د خلکو لپاره وړیا ځای دی، چې خپل احساسات وپېژنئ، ورځنۍ اندېښنې کمې کړئ او اړینه مرسته ومومئ. په پښتو، اردو او انګرېزي. نوم لیکنې ته اړتیا نشته.',
            ur: 'خوش آمدید۔ ذہنی سکون خیبر پختونخوا کے لوگوں کے لیے ایک مفت جگہ ہے جہاں آپ اپنے احساسات سمجھ سکتے ہیں، روزمرہ کا دباؤ کم کر سکتے ہیں اور ضرورت پڑنے پر مدد تلاش کر سکتے ہیں۔ پشتو، اردو اور انگریزی میں۔ رجسٹریشن کی ضرورت نہیں۔',
            en: 'Welcome. ZehniSakoon is a free space for the people of Khyber Pakhtunkhwa to understand their feelings, ease everyday stress and find help when it is needed. In Pashto, Urdu and English. No sign-up needed.',
          })}
        </p>
      </section>

      {/* Mood check-in */}
      <div className="mb-5"><MoodCheckIn /></div>

      {/* Today's activity */}
      <Link href="/daily" className="block rounded-3xl bg-calm-50 border border-calm-200 p-5 mb-5 hover:border-calm-300">
        <div className="flex items-center gap-2 text-calm-700 text-sm font-bold mb-1">
          <Icon name="sun" className="w-5 h-5" />
          {tr({ ps: 'نن پنځه دقیقې د ځان لپاره', ur: 'آج کے پانچ منٹ اپنے لیے', en: 'Five minutes for yourself today' })}
        </div>
        <p className="font-bold text-ocean-700 text-lg">{tr(todayAct.title)}</p>
        <p className="text-sm text-gray-600 line-clamp-2">{tr(todayAct.how)}</p>
      </Link>

      {/* Six sections */}
      <h2 className="text-lg font-bold text-ocean-700 mb-3">
        {tr({ ps: 'تاسو څه ته اړتیا لرئ؟', ur: 'آپ کو کیا چاہیے؟', en: 'What would help you today?' })}
      </h2>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {SECTIONS.map((s) => <SectionTile key={s.id} item={s} compact />)}
      </div>

      {/* Calming recommendation + featured learning */}
      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        <Link href="/games/breathing" className="glass-card rounded-3xl p-5 block hover:border-calm-300">
          <div className="flex items-center gap-2 text-calm-600 text-sm font-bold mb-1">
            <Icon name="wind" className="w-5 h-5" />
            {tr({ ps: 'اوس د آرامۍ لپاره', ur: 'ابھی سکون کے لیے', en: 'Calm down now' })}
          </div>
          <p className="font-bold text-ocean-700 mb-1">{tr({ ps: 'دوه دقیقې ارامه ساه', ur: 'دو منٹ آرام سے سانس', en: 'Two minutes of easy breathing' })}</p>
          <p className="text-sm text-gray-500">{tr({ ps: 'د پوکاڼي سره ساه واخلئ او پرېږدئ. هر وخت درېدلی شئ.', ur: 'بلبلے کے ساتھ سانس لیں اور چھوڑیں۔ جب چاہیں رک سکتے ہیں۔', en: 'Breathe with the bubble. Stop any time.' })}</p>
        </Link>
        <Link href={`/library#${featured.id}`} className="glass-card rounded-3xl p-5 block hover:border-calm-300">
          <div className="flex items-center gap-2 text-calm-600 text-sm font-bold mb-1">
            <Icon name="book" className="w-5 h-5" />
            {tr({ ps: 'د نن ورځې لوست', ur: 'آج کا مضمون', en: 'Today’s read' })}
          </div>
          <p className="font-bold text-ocean-700 mb-1">{tr(featured.title)}</p>
          <p className="text-sm text-gray-500">{tr(featured.desc)}</p>
        </Link>
      </div>

      {/* Local support + emergency */}
      <section className="rounded-3xl bg-red-50 border border-red-100 p-5">
        <h2 className="font-bold text-red-500 text-lg mb-1">
          {tr({ ps: 'که همدا اوس په خطر کې یاست', ur: 'اگر آپ ابھی خطرے میں ہیں', en: 'If you are in danger right now' })}
        </h2>
        <p className="text-red-700 text-sm leading-relaxed mb-3">
          {tr({
            ps: 'ریسکیو ۱۱۲۲ ته زنګ ووهئ یا نږدې روغتون ته لاړ شئ. له یو باوري کس ته ووایاست چې له تاسو سره پاتې شي.',
            ur: 'ریسکیو ۱۱۲۲ پر کال کریں یا قریبی ہسپتال جائیں۔ کسی قابلِ اعتماد شخص کو بتائیں کہ آپ کے ساتھ رہے۔',
            en: 'Call Rescue 1122 or go to the nearest hospital. Ask someone you trust to stay with you.',
          })}
        </p>
        <div className="flex flex-wrap gap-2">
          <a href="tel:1122" className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white rounded-2xl px-5 py-2.5 font-bold">
            <Icon name="phone" className="w-5 h-5" /> <span dir="ltr">1122</span>
          </a>
          <Link href="/crisis" className="inline-flex items-center gap-2 bg-white border border-red-200 text-red-600 rounded-2xl px-5 py-2.5 font-bold">
            {tr({ ps: 'نور شمېرې او لارښوونه', ur: 'مزید نمبر اور رہنمائی', en: 'More numbers and guidance' })}
          </Link>
        </div>
      </section>
    </div>
  );
}
