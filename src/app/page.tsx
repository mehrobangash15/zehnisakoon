'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLanguage, L } from '@/lib/LanguageContext';
import MoodCheckIn from '@/components/MoodCheckIn';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { dailyFor, DAILY } from '@/data/daily';
import { articleById, CATEGORY_NAMES } from '@/data/articles';

type Feature = { href: string; icon: string; accent: string; title: L; desc: L; badge?: L };

const FEATURES: Feature[] = [
  { href: '/mood', icon: 'chart', accent: 'accent-teal', title: { ps: 'د مزاج تعقیب', ur: 'موڈ ٹریکر', en: 'Mood tracking' }, desc: { ps: 'ورځنی حال او ساده ګراف', ur: 'روزانہ حال اور آسان گراف', en: 'Daily check-ins and a simple chart' } },
  { href: '/screening', icon: 'clipboard', accent: 'accent-sky', title: { ps: 'خپل حال وګورئ', ur: 'اپنا حال جانیں', en: 'Self-reflection check' }, desc: { ps: 'لنډې پوښتنې. تشخیص نه دی.', ur: 'چند سوالات۔ تشخیص نہیں۔', en: 'A few questions. Not a diagnosis.' } },
  { href: '/games/breathing', icon: 'wind', accent: 'accent-teal', title: { ps: 'ساه ورکول', ur: 'سانس کی مشق', en: 'Breathing' }, desc: { ps: 'له پوکاڼي سره آرامه ساه', ur: 'بلبلے کے ساتھ آرام سے سانس', en: 'Breathe gently with the bubble' } },
  { href: '/games', icon: 'puzzle', accent: 'accent-green', title: { ps: 'ذهني لوبې', ur: 'ذہنی کھیل', en: 'Mind games' }, desc: { ps: 'آرامې لوبې، هېڅ فشار نشته', ur: 'پرسکون کھیل، کوئی دباؤ نہیں', en: 'Calm games, no pressure' } },
  { href: '/learn', icon: 'book', accent: 'accent-sand', title: { ps: 'د ذهني روغتیا کتابتون', ur: 'ذہنی صحت لائبریری', en: 'Mental health library' }, desc: { ps: '۴۲ ساده لیکنې، د اورېدو امکان', ur: '۴۲ آسان مضامین، سننے کی سہولت', en: '42 plain-language articles, listen aloud' } },
  { href: '/healing', icon: 'path', accent: 'accent-plum', title: { ps: 'د رغېدو سفر', ur: 'شفا کا سفر', en: 'Healing journey' }, desc: { ps: 'غم، ډایري او نالېږل شوي لیکونه', ur: 'غم، جرنل اور نہ بھیجے گئے خط', en: 'Grief, journal and unsent letters' } },
  { href: '/women', icon: 'flower', accent: 'accent-plum', title: { ps: 'د ښځو ښه والی', ur: 'خواتین کی فلاح', en: 'Women’s wellbeing' }, desc: { ps: 'باوري مرسته، د ژر وتلو تڼۍ', ur: 'قابلِ اعتماد مدد، فوری باہر نکلنے کا بٹن', en: 'Trusted help, with a quick-exit button' } },
  { href: '/youth', icon: 'sparkle', accent: 'accent-sky', title: { ps: 'د ځوانانو ښه والی', ur: 'نوجوانوں کی فلاح', en: 'Youth wellbeing' }, desc: { ps: 'ازموینې، مسلک، ټولنیزې رسنۍ', ur: 'امتحانات، کیریئر، سوشل میڈیا', en: 'Exams, careers, social media' } },
  { href: '/kp', icon: 'mountain', accent: 'accent-green', title: { ps: 'د خیبر پښتونخوا ملاتړ', ur: 'خیبر پختونخوا کے لیے مدد', en: 'Support for KP' }, desc: { ps: 'کلی، سېلاب، بې ځایه کېدل، غم', ur: 'دیہات، سیلاب، نقل مکانی، غم', en: 'Rural life, floods, displacement, loss' } },
  { href: '/directory', icon: 'map', accent: 'accent-stone', title: { ps: 'د ولسوالۍ خدمتونه', ur: 'ضلعی سروسز', en: 'Local KP services' }, desc: { ps: 'یوازې تصدیق شوي روغتونونه', ur: 'صرف تصدیق شدہ ہسپتال', en: 'Verified hospitals only' } },
  { href: '/professional', icon: 'user', accent: 'accent-stone', title: { ps: 'مسلکي مرسته', ur: 'پیشہ ورانہ مدد', en: 'Professional help' }, desc: { ps: 'لا جوړېږي. نور لارې دلته دي.', ur: 'ابھی زیرِ تیاری۔ دیگر راستے یہاں۔', en: 'Still in development. Other routes here.' }, badge: { ps: 'جوړېږي', ur: 'زیرِ تیاری', en: 'In development' } },
  { href: '/crisis', icon: 'phone', accent: 'accent-clay', title: { ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Emergency help' }, desc: { ps: 'تصدیق شوې شمېرې، همدا اوس', ur: 'تصدیق شدہ نمبر، ابھی', en: 'Checked numbers, right now' } },
];

const READS = ['everyday-stress', 'healthy-sleep', 'understanding-grief'];

export default function Home() {
  const { tr, dir } = useLanguage();
  const [todayAct, setTodayAct] = useState(DAILY[0]);
  useEffect(() => setTodayAct(dailyFor()), []);
  const reads = READS.map(articleById).filter(Boolean);

  return (
    <div dir={dir}>
      {/* ===== Hero: the original logo, centred on the soft mint background ===== */}
      <section className="relative max-w-3xl mx-auto px-4 sm:px-5 pt-6 sm:pt-10 text-center">
        <div className="logo-stage relative mx-auto w-[240px] sm:w-[300px]">
          <span className="logo-halo" aria-hidden="true" />
          <span className="logo-ring" aria-hidden="true" />
          <span className="logo-ring logo-ring-2" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-clear.png"
            alt="ZehniSakoon, ذہنی سکون, Mental Peace"
            width={600}
            height={501}
            fetchPriority="high"
            className="logo-float relative w-full h-auto"
          />
        </div>
        <div className="hero-rise mt-2">
          <p className="eyebrow justify-center"><Icon name="heart" className="w-4 h-4" />{tr({ ps: 'وړیا، خصوصي، ستاسو په ژبه', ur: 'مفت، نجی، آپ کی زبان میں', en: 'Free, private, in your language' })}</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-ocean-700 leading-tight text-shimmer">
            {tr({ ps: 'ستاسو سکون مهم دی. تاسو یوازې نه یاست.', ur: 'آپ کا سکون اہم ہے۔ آپ اکیلے نہیں ہیں۔', en: 'Your peace matters. You are not alone.' })}
          </h1>
          <p className="mt-3 text-gray-500 leading-relaxed max-w-xl mx-auto">
            {tr({
              ps: 'ذهني سکون د خیبر پښتونخوا د خلکو لپاره وړیا ځای دی: خپل احساسات وپېژنئ، ورځنۍ اندېښنه کمه کړئ او د اړتیا پر وخت مرسته ومومئ. نوم لیکنې ته اړتیا نشته.',
              ur: 'ذہنی سکون خیبر پختونخوا کے لوگوں کے لیے ایک مفت جگہ ہے: اپنے احساسات سمجھیں، روزمرہ کا دباؤ کم کریں اور ضرورت پڑنے پر مدد تلاش کریں۔ رجسٹریشن کی ضرورت نہیں۔',
              en: 'ZehniSakoon is a free space for the people of Khyber Pakhtunkhwa to understand their feelings, ease everyday stress and find help when it is needed. No sign-up needed.',
            })}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href="#checkin" className="btn btn-primary btn-glow"><Icon name="smile" className="w-5 h-5" />{tr({ ps: 'نن څنګه یاست؟', ur: 'آج کیسا محسوس ہو رہا ہے؟', en: 'How are you today?' })}</a>
            <Link href="/games/breathing" className="btn btn-soft"><Icon name="wind" className="w-5 h-5" />{tr({ ps: 'دوه دقیقې ساه', ur: 'دو منٹ سانس', en: 'Breathe for 2 minutes' })}</Link>
          </div>
          <ul className="mt-5 flex flex-wrap justify-center gap-2 text-xs font-bold text-ocean-700">
            {[
              { icon: 'heart', t: { ps: 'تل وړیا', ur: 'ہمیشہ مفت', en: 'Always free' } },
              { icon: 'lock', t: { ps: 'معلومات ستاسو په ټیلیفون کې', ur: 'معلومات آپ کے فون پر', en: 'Data stays on your phone' } },
              { icon: 'wifiOff', t: { ps: 'له لومړي ځل وروسته آفلاین', ur: 'پہلی بار کے بعد آف لائن', en: 'Works offline after first visit' } },
            ].map((c) => (
              <li key={c.icon} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#dcebe2] px-3 py-1.5"><Icon name={c.icon} className="w-3.5 h-3.5" />{tr(c.t)}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-5">
        {/* ===== Check-in + today ===== */}
        <div className="grid md:grid-cols-5 gap-4 mt-10">
          <Reveal className="md:col-span-3 scroll-mt-24" id="checkin"><MoodCheckIn /></Reveal>
          <Reveal className="md:col-span-2" delay={80}>
            <Link href="/daily" className="group lift block h-full rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-calm-50 to-[#f5ecd9] border border-calm-100">
              <span className="eyebrow"><Icon name="sun" className="w-4 h-4" />{tr({ ps: 'نن پنځه دقیقې د ځان لپاره', ur: 'آج کے پانچ منٹ اپنے لیے', en: 'Five minutes for yourself' })}</span>
              <p className="mt-2 font-extrabold text-ocean-700 text-xl">{tr(todayAct.title)}</p>
              <p className="mt-1 text-sm text-gray-600 line-clamp-3">{tr(todayAct.how)}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-calm-700">
                {tr({ ps: 'پیل کړئ', ur: 'شروع کریں', en: 'Start' })}
                <Arrow />
              </span>
            </Link>
          </Reveal>
        </div>

        {/* ===== Featured breathing ===== */}
        <Reveal className="mt-4">
          <Link href="/games/breathing" className="group lift flex items-center gap-5 rounded-3xl p-5 sm:p-6 bg-ocean-700 text-white overflow-hidden relative shine">
            <span className="relative flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-white/10" />
              <span className="mini-breathe absolute inset-2 rounded-full bg-gradient-to-br from-ocean-200 to-calm-300 opacity-90" />
            </span>
            <span className="flex-1 min-w-0">
              <span className="text-xs font-extrabold text-calm-200">{tr({ ps: 'اوس د آرامۍ لپاره', ur: 'ابھی سکون کے لیے', en: 'Calm down now' })}</span>
              <span className="block text-xl font-extrabold mt-0.5">{tr({ ps: 'له پوکاڼي سره ساه واخلئ', ur: 'بلبلے کے ساتھ سانس لیں', en: 'Breathe with the bubble' })}</span>
              <span className="block text-sm text-ocean-100 mt-1">{tr({ ps: 'ساه په زور مه نیسئ. هر وخت درېدلی شئ.', ur: 'سانس زبردستی نہ روکیں۔ جب چاہیں رک سکتے ہیں۔', en: 'Never force or hold your breath. Stop any time.' })}</span>
            </span>
            <Arrow className="text-white/80" />
          </Link>
        </Reveal>

        {/* ===== All features ===== */}
        <section className="mt-12" aria-labelledby="features-title">
          <Reveal>
            <p className="eyebrow"><Icon name="sparkle" className="w-4 h-4" />{tr({ ps: 'هر څه په یوه آرام ځای کې', ur: 'سب کچھ ایک پرسکون جگہ پر', en: 'Everything in one calm place' })}</p>
            <h2 id="features-title" className="text-2xl font-extrabold text-ocean-700 mt-1 mb-5">{tr({ ps: 'تاسو څه ته اړتیا لرئ؟', ur: 'آپ کو کیا چاہیے؟', en: 'What would help you today?' })}</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-3">
            {FEATURES.map((f, i) => {
              const urgent = f.accent === 'accent-clay';
              return (
                <Reveal key={f.href} delay={(i % 2) * 70 + Math.floor(i / 2) * 40}>
                  <Link href={f.href} className={`menu-card group block h-full p-4 rounded-3xl border ${urgent ? 'bg-red-50 border-red-100' : 'bg-white border-[#dcebe2]'}`}>
                    <div className="flex items-center gap-4">
                      <span className={`chip flex-shrink-0 w-14 h-14 ${urgent ? 'bg-white text-red-500' : 'bg-lavender-100 text-ocean-700'}`}><Icon name={f.icon} className="w-7 h-7" /></span>
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-lg font-bold ${urgent ? 'text-red-500' : 'text-ocean-700'}`}>{tr(f.title)}</h3>
                        <span className={`block text-sm leading-relaxed ${urgent ? 'text-red-600' : 'text-gray-500'}`}>{tr(f.desc)}</span>
                        {f.badge && <span className="mt-1 inline-block rounded-full bg-sunset-100 text-[11px] px-2 py-0.5 text-gray-600 font-bold">{tr(f.badge)}</span>}
                      </div>
                      <Arrow className={urgent ? 'text-red-400' : 'text-calm-400'} />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ===== Learning ===== */}
        <section className="mt-12" aria-labelledby="learn-title">
          <Reveal className="flex items-end justify-between gap-3 mb-5">
            <div>
              <p className="eyebrow"><Icon name="book" className="w-4 h-4" />{tr({ ps: 'زده کړه', ur: 'سیکھیں', en: 'Learn' })}</p>
              <h2 id="learn-title" className="text-2xl font-extrabold text-ocean-700 mt-1">{tr({ ps: 'په ساده ژبه ذهني روغتیا', ur: 'آسان زبان میں ذہنی صحت', en: 'Mental health, explained simply' })}</h2>
            </div>
            <Link href="/learn/topics" className="text-sm font-bold text-calm-700 underline underline-offset-4 inline-flex items-center flex-shrink-0">{tr({ ps: 'ټول موضوعات', ur: 'تمام موضوعات', en: 'All topics' })}</Link>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-3">
            {reads.map((a, i) => (
              <Reveal key={a!.id} delay={i * 80}>
                <Link href={`/learn/${a!.id}`} className="group lift glass-card block h-full rounded-3xl p-5">
                  <span className="text-xs font-extrabold text-calm-700">{tr(CATEGORY_NAMES[a!.cat])}</span>
                  <h3 className="mt-1 font-extrabold text-ocean-700 text-lg">{tr(a!.title)}</h3>
                  <p className="mt-1 text-sm text-gray-600 line-clamp-3">{tr(a!.summary)}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== Privacy + free ===== */}
        <section className="mt-12 grid md:grid-cols-2 gap-3">
          <Reveal>
            <div className="h-full rounded-3xl p-6 bg-white border border-[#e3ebe5]">
              <span className="chip w-11 h-11 accent-teal"><Icon name="shield" className="w-[22px] h-[22px]" /></span>
              <h2 className="mt-3 text-xl font-extrabold text-ocean-700">{tr({ ps: 'ستاسو معلومات ستاسو دي', ur: 'آپ کی معلومات آپ کی ہیں', en: 'Your information stays yours' })}</h2>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {tr({
                  ps: 'ستاسو مزاج، ډایري او لیکونه یوازې په همدې براوزر کې ساتل کیږي. هېڅ سرور، اعلان یا تعقیب نشته. ډایري د PIN سره کوډ کېدای شي. که ټیلیفون له نورو سره شریک وي، هغوی یې لیدلی شي.',
                  ur: 'آپ کا موڈ، جرنل اور خطوط صرف اسی براؤزر میں رہتے ہیں۔ کوئی سرور، اشتہار یا ٹریکنگ نہیں۔ جرنل PIN سے انکرپٹ ہو سکتا ہے۔ اگر فون دوسروں کے ساتھ شیئر ہے تو وہ اسے دیکھ سکتے ہیں۔',
                  en: 'Your mood, journal and letters stay in this browser only. No server, no ads, no tracking. The journal can be encrypted with a PIN. If others share this phone, they may be able to see it.',
                })}
              </p>
              <Link href="/privacy" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-calm-700 underline underline-offset-4">{tr({ ps: 'د محرمیت پالیسي', ur: 'رازداری کی پالیسی', en: 'Privacy policy' })}</Link>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="h-full rounded-3xl p-6 bg-white border border-[#e3ebe5]">
              <span className="chip w-11 h-11 accent-green"><Icon name="heart" className="w-[22px] h-[22px]" /></span>
              <h2 className="mt-3 text-xl font-extrabold text-ocean-700">{tr({ ps: 'د ټولو لپاره وړیا', ur: 'سب کے لیے مفت', en: 'Free for everyone' })}</h2>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {tr({
                  ps: 'هېڅ فیس، ګډون یا پټ لګښت نشته. په پښتو، اردو او انګرېزي. په ارزانه ټیلیفونونو او کمزوري انټرنیټ کې هم کار کوي.',
                  ur: 'کوئی فیس، سبسکرپشن یا چھپا خرچ نہیں۔ پشتو، اردو اور انگریزی میں۔ سستے فون اور کمزور انٹرنیٹ پر بھی چلتا ہے۔',
                  en: 'No fees, subscriptions or hidden costs. In Pashto, Urdu and English. Built for low-cost phones and slow internet.',
                })}
              </p>
              <Link href="/about" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-calm-700 underline underline-offset-4">{tr({ ps: 'زموږ په اړه', ur: 'ہمارے بارے میں', en: 'About ZehniSakoon' })}</Link>
            </div>
          </Reveal>
        </section>

        {/* ===== Emergency ===== */}
        <Reveal as="section" className="mt-12 rounded-3xl bg-red-50 border border-red-100 p-6 sm:p-7">
          <div className="flex items-start gap-4">
            <span className="chip w-12 h-12 bg-white text-red-500 flex-shrink-0"><Icon name="phone" className="w-6 h-6" /></span>
            <div className="flex-1">
              <h2 className="font-extrabold text-red-600 text-xl">{tr({ ps: 'که همدا اوس په خطر کې یاست', ur: 'اگر آپ ابھی خطرے میں ہیں', en: 'If you are in danger right now' })}</h2>
              <p className="text-red-700 text-sm leading-relaxed mt-1">
                {tr({
                  ps: 'ریسکیو ۱۱۲۲ ته زنګ ووهئ یا نږدې روغتون ته لاړ شئ. له یو باوري کس ته ووایاست چې له تاسو سره پاتې شي.',
                  ur: 'ریسکیو ۱۱۲۲ پر کال کریں یا قریبی ہسپتال جائیں۔ کسی قابلِ اعتماد شخص کو بتائیں کہ آپ کے ساتھ رہے۔',
                  en: 'Call Rescue 1122 or go to the nearest hospital. Ask someone you trust to stay with you.',
                })}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <a href="tel:1122" className="btn bg-red-500 hover:bg-red-600 text-white">
                  <Icon name="phone" className="w-5 h-5" /> <span dir="ltr">1122</span>
                </a>
                <Link href="/crisis" className="btn bg-white border border-red-200 text-red-600">
                  {tr({ ps: 'نورې شمېرې او لارښوونه', ur: 'مزید نمبر اور رہنمائی', en: 'More numbers and guidance' })}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg className={`nudge w-5 h-5 flex-shrink-0 rtl:rotate-180 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}
