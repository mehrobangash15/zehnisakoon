'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLanguage, L } from '@/lib/LanguageContext';
import MoodCheckIn, { MOOD_LABELS } from '@/components/MoodCheckIn';
import MoodFace from '@/components/MoodFace';
import GuidedHelper from '@/components/GuidedHelper';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import SectionTile, { TileItem } from '@/components/SectionTile';
import ArticleArt from '@/components/ArticleArt';
import { SECTIONS, HUBS } from '@/data/sections';
import { dailyFor, DAILY } from '@/data/daily';
import { articleById, CATEGORY_NAMES } from '@/data/articles';
import { loadMoods } from '@/lib/mood';
import { todayKey } from '@/lib/storage';

// More places to go, so every option the home page had before is still one tap away
const MORE: TileItem[] = [
  { href: '/screening', icon: 'clipboard', title: { ps: 'خپل حال وګورئ', ur: 'اپنا حال جانیں', en: 'Self-reflection check' }, desc: { ps: 'لنډې پوښتنې. تشخیص نه دی.', ur: 'چند سوالات۔ تشخیص نہیں۔', en: 'A few questions. Not a diagnosis.' } },
  { href: '/women', icon: 'flower', title: { ps: 'د ښځو ښه والی', ur: 'خواتین کی فلاح', en: 'Women’s wellbeing' }, desc: { ps: 'باوري مرسته، د ژر وتلو تڼۍ', ur: 'قابلِ اعتماد مدد، فوری باہر نکلنے کا بٹن', en: 'Trusted help, with a quick-exit button' } },
  { href: '/youth', icon: 'sparkle', title: { ps: 'د ځوانانو ښه والی', ur: 'نوجوانوں کی فلاح', en: 'Youth wellbeing' }, desc: { ps: 'ازموینې، مسلک، ټولنیزې رسنۍ', ur: 'امتحانات، کیریئر، سوشل میڈیا', en: 'Exams, careers, social media' } },
  { href: '/kp', icon: 'mountain', title: { ps: 'د خیبر پښتونخوا ملاتړ', ur: 'خیبر پختونخوا کے لیے مدد', en: 'Support for KP' }, desc: { ps: 'کلی، سېلاب، بې ځایه کېدل، غم', ur: 'دیہات، سیلاب، نقل مکانی، غم', en: 'Rural life, floods, displacement, loss' } },
  { href: '/directory', icon: 'map', title: { ps: 'د ولسوالۍ خدمتونه', ur: 'ضلعی سروسز', en: 'Local KP services' }, desc: { ps: 'یوازې تصدیق شوي روغتونونه', ur: 'صرف تصدیق شدہ ہسپتال', en: 'Verified hospitals only' } },
  { href: '/healing', icon: 'path', title: { ps: 'غم او رغېدل', ur: 'غم اور شفا', en: 'Grief and healing' }, desc: { ps: 'غم، شخصي ډایري او نه لېږل شوي لیکونه', ur: 'غم، ذاتی جرنل اور نہ بھیجے گئے خط', en: 'Grief support, a private journal, unsent letters' } },
  { href: '/prepare', icon: 'clipboard', title: { ps: 'ډاکټر ته د تګ چمتووالی', ur: 'ڈاکٹر کے پاس جانے کی تیاری', en: 'Prepare for a doctor’s visit' }, desc: { ps: 'خپل یادښتونه ولیکئ او چاپ یې کړئ', ur: 'اپنے نوٹس لکھیں اور پرنٹ کریں', en: 'Write your notes and print them' } },
  { href: '/professional', icon: 'user', title: { ps: 'مسلکي مرسته', ur: 'پیشہ ورانہ مدد', en: 'Professional help' }, desc: { ps: 'ژر راځي. تر هغه وخته نورې لارې دلته دي.', ur: 'جلد آ رہا ہے۔ تب تک دیگر راستے یہاں۔', en: 'Coming soon. Other routes here meanwhile.' }, badge: { ps: 'ژر راځي', ur: 'جلد آ رہا ہے', en: 'Coming soon' } },
];

const READS = ['everyday-stress', 'healthy-sleep', 'understanding-grief'];

const DESCS: Record<string, L> = {
  support: { ps: 'خپل حال وګورئ، د ښځو، ځوانانو او KP لپاره مرسته، او تصدیق شوي خدمتونه.', ur: 'اپنا حال جانیں، خواتین، نوجوانوں اور کے پی کے لیے مدد، اور تصدیق شدہ سروسز۔', en: 'Check in with yourself, find help for women, youth and KP, and verified services.' },
  games: { ps: 'آرامې لوبې پرته له ساعت یا فشار: ساه، پاملرنه، پزل، حافظه او باغ.', ur: 'گھڑی یا دباؤ کے بغیر پرسکون کھیل: سانس، توجہ، پزل، یادداشت اور باغ۔', en: 'Calm games with no timer or pressure: breathing, focus, puzzles, memory and a garden.' },
  wellness: { ps: 'هره ورځ پنځه دقیقې، د مزاج ډشبورډ، د آرامۍ تمرینونه او د طبیعت غږونه.', ur: 'روزانہ پانچ منٹ، موڈ ڈیش بورڈ، سکون کی مشقیں اور فطرت کی آوازیں۔', en: 'Five minutes a day, a mood dashboard, calming exercises and nature sounds.' },
  learn: { ps: 'په ساده ژبه ۴۲ لیکنې، چې اورېدل یې هم کېږي.', ur: 'آسان زبان میں ۴۲ مضامین، جنہیں سنا بھی جا سکتا ہے۔', en: '42 plain-language articles you can also listen to.' },
  healing: { ps: 'غم، شخصي ډایري، او هغه لیکونه چې هېڅکله نه لېږل کېږي.', ur: 'غم، ذاتی جرنل، اور وہ خط جو کبھی بھیجے نہیں جاتے۔', en: 'Grief support, a private journal, and letters you never have to send.' },
  crisis: { ps: 'اوس مرسته ته اړتیا ده؟ ریسکیو ۱۱۲۲ او تصدیق شوې شمېرې.', ur: 'ابھی مدد چاہیے؟ ریسکیو ۱۱۲۲ اور تصدیق شدہ نمبر۔', en: 'Need help now? Rescue 1122 and checked helpline numbers.' },
};

export default function Home() {
  const { tr, dir } = useLanguage();
  const [todayAct, setTodayAct] = useState(DAILY[0]);
  const [week, setWeek] = useState<(number | null)[]>([]);
  useEffect(() => {
    setTodayAct(dailyFor());
    // Last 7 days of mood check-ins, from this device only (latest entry of each day)
    const moods = loadMoods();
    const days: (number | null)[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = todayKey(d);
      const e = moods.find((m) => m.day === key);
      days.push(e ? e.mood : null);
    }
    setWeek(days);
  }, []);
  const reads = READS.map(articleById).filter(Boolean);
  const goodMoments = DAILY.find((d) => d.id === 'three-good')!;
  const checked = week.filter((m) => m !== null).length;

  return (
    <div dir={dir}>
      {/* ===== Hero ===== */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-12 lg:pt-16" aria-labelledby="hero-title">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-6 lg:gap-10 items-center">
          <div className="hero-rise order-2 lg:order-1 text-center lg:text-start">
            <p className="pill"><Icon name="heart" className="w-4 h-4" />{tr({ ps: 'وړیا، خصوصي، ستاسو په ژبه', ur: 'مفت، نجی، آپ کی زبان میں', en: 'Free, private, in your language' })}</p>
            <h1 id="hero-title" className="mt-5 text-[2.35rem] leading-[1.12] sm:text-5xl lg:text-[3.6rem] font-bold text-ocean-700">
              {tr({ ps: 'ستاسو سکون مهم دی.', ur: 'آپ کا سکون اہم ہے۔', en: 'Your peace matters.' })}{' '}
              <span className="hl relative z-0 inline-block">{tr({ ps: 'موږ ستاسو سره یو.', ur: 'ہم آپ کے ساتھ ہیں۔', en: 'We are with you.' })}</span>
            </h1>
            <p className="mt-5 text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              {tr({
                ps: 'ذهني سکون د خیبر پښتونخوا د خلکو لپاره وړیا ځای دی: خپل احساسات وپېژنئ، ورځنۍ اندېښنه کمه کړئ او د اړتیا پر وخت مرسته ومومئ. نوم لیکنې ته اړتیا نشته.',
                ur: 'ذہنی سکون خیبر پختونخوا کے لوگوں کے لیے ایک مفت جگہ ہے: اپنے احساسات سمجھیں، روزمرہ کا دباؤ کم کریں اور ضرورت پڑنے پر مدد تلاش کریں۔ رجسٹریشن کی ضرورت نہیں۔',
                en: 'ZehniSakoon is a free space for the people of Khyber Pakhtunkhwa to understand their feelings, ease everyday stress and find help when it is needed. No sign-up needed.',
              })}
            </p>
            <div className="mt-7 flex flex-wrap justify-center lg:justify-start gap-3">
              <a href="#helper" className="btn btn-primary btn-lg" data-testid="hero-helper">
                {tr({ ps: 'همدا اوس څه مرسته کوي؟', ur: 'ابھی کیا مدد کرے گا؟', en: 'What would help me now?' })}
                <Icon name="arrow" className="w-5 h-5 rotate-90" />
              </a>
              <Link href="/wellness" className="btn btn-soft btn-lg">
                {tr({ ps: 'خپل د ښه والي سفر پیل کړئ', ur: 'اپنا تندرستی کا سفر شروع کریں', en: 'Start your wellness journey' })}
                <Icon name="arrow" className="w-5 h-5 rtl:rotate-180" />
              </Link>
              <Link href="/learn" className="btn btn-soft btn-lg"><Icon name="book" className="w-5 h-5" />{tr({ ps: 'سرچینې وګورئ', ur: 'وسائل دیکھیں', en: 'Explore resources' })}</Link>
            </div>
            <ul className="mt-7 flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2 text-sm font-semibold text-gray-600">
              {[
                { icon: 'heart', t: { ps: 'تل وړیا', ur: 'ہمیشہ مفت', en: 'Always free' } },
                { icon: 'lock', t: { ps: 'معلومات ستاسو په ټیلیفون کې', ur: 'معلومات آپ کے فون پر', en: 'Data stays on your phone' } },
                { icon: 'wifiOff', t: { ps: 'له لومړي ځل وروسته آفلاین', ur: 'پہلی بار کے بعد آف لائن', en: 'Works offline after first visit' } },
              ].map((c) => (
                <li key={c.icon} className="inline-flex items-center gap-2"><span className="w-7 h-7 rounded-full bg-lavender-100 text-ocean-700 flex items-center justify-center"><Icon name={c.icon} className="w-3.5 h-3.5" /></span>{tr(c.t)}</li>
              ))}
            </ul>
          </div>

          {/* Artwork: the original logo, unchanged, held by soft abstract shapes */}
          <div className="order-1 lg:order-2 w-[250px] sm:w-[340px] lg:w-full mx-auto">
            <div className="hero-art">
              <span className="orb orb-1" aria-hidden="true" />
              <span className="breath-ring" aria-hidden="true" />
              <span className="breath-ring r2" aria-hidden="true" />
              <svg className="rings" viewBox="0 0 400 400" aria-hidden="true">
                <circle cx="200" cy="200" r="192" fill="none" stroke="#a8bea5" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="2 9" strokeLinecap="round" />
                <path d="M60 120 A165 165 0 0 1 200 35" fill="none" stroke="#6c9c91" strokeOpacity=".55" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M340 280 A165 165 0 0 1 230 362" fill="none" stroke="#a8bea5" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="200" cy="8" r="5" fill="#6c9c91" />
                <circle cx="392" cy="200" r="3.5" fill="#c29a55" fillOpacity=".7" />
              </svg>
              <span className="orb orb-2" aria-hidden="true" />
              <span className="orb orb-3" aria-hidden="true" />
              <span className="orb orb-4" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-clear.png" alt="ZehniSakoon, ذہنی سکون, Mental Peace" width={600} height={501} fetchPriority="high" className="logo h-auto" />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* ===== Guided helper: how you feel -> one remedy, in two taps ===== */}
        <section className="mt-10 sm:mt-14 scroll-mt-24" id="helper" aria-labelledby="helper-title">
          <p className="eyebrow"><Icon name="sparkle" className="w-4 h-4" />{tr({ ps: 'ګړندۍ لارښوونه', ur: 'فوری رہنمائی', en: 'Quick guide' })}</p>
          <h2 id="helper-title" className="sr-only">{tr({ ps: 'ګړندۍ لارښوونه', ur: 'فوری رہنمائی', en: 'Quick guide' })}</h2>
          <div className="mt-3"><GuidedHelper /></div>
        </section>

        {/* ===== Mood check-in ===== */}
        <section className="band mt-14 sm:mt-20 p-5 sm:p-8 lg:p-10 scroll-mt-24" id="checkin" aria-label={tr({ ps: 'د مزاج ثبت', ur: 'موڈ چیک اِن', en: 'Mood check-in' })}>
          <div className="grid lg:grid-cols-[0.8fr_1.4fr] gap-6 lg:gap-10 items-center">
            <Reveal>
              <p className="eyebrow"><Icon name="smile" className="w-4 h-4" />{tr({ ps: 'ورځنی حال', ur: 'روزانہ حال', en: 'Daily check-in' })}</p>
              <h2 className="section-title mt-2">{tr({ ps: 'یوه شېبه د ځان لپاره', ur: 'ایک لمحہ اپنے لیے', en: 'A moment for yourself' })}</h2>
              <p className="section-lead mt-3">
                {tr({
                  ps: 'خپل حال وټاکئ او خوندي یې کړئ. دا یوازې ستاسو په وسیله کې پاتې کېږي، هېچا ته نه لېږل کېږي.',
                  ur: 'اپنا حال چنیں اور محفوظ کریں۔ یہ صرف آپ کے آلے پر رہتا ہے، کسی کو نہیں بھیجا جاتا۔',
                  en: 'Pick how you feel and save it. It stays on your device only and is never sent to anyone.',
                })}
              </p>
            </Reveal>
            <Reveal delay={80}><MoodCheckIn /></Reveal>
          </div>
        </section>

        {/* ===== Main features ===== */}
        <section className="mt-20 sm:mt-24" aria-labelledby="features-title">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="eyebrow justify-center"><Icon name="sparkle" className="w-4 h-4" />{tr({ ps: 'هر څه په یوه آرام ځای کې', ur: 'سب کچھ ایک پرسکون جگہ پر', en: 'Everything in one calm place' })}</p>
            <h2 id="features-title" className="section-title mt-2">{tr({ ps: 'نن څه شی مرسته کولی شي؟', ur: 'آج آپ کی کس چیز سے مدد ہو سکتی ہے؟', en: 'What would help you today?' })}</h2>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {SECTIONS.map((s, i) => (
              <Reveal key={s.href} delay={(i % 3) * 70} className="h-full">
                <SectionTile item={{ ...s, desc: DESCS[s.id] ?? s.desc }} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== Daily wellness dashboard ===== */}
        <section className="mt-20 sm:mt-24" aria-labelledby="daily-title">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow"><Icon name="sun" className="w-4 h-4" />{tr({ ps: 'ورځنۍ ښه والی', ur: 'روزانہ تندرستی', en: 'Daily wellness' })}</p>
              <h2 id="daily-title" className="section-title mt-2">{tr({ ps: 'کوچني ګامونه، هره ورځ', ur: 'چھوٹے قدم، ہر روز', en: 'Small steps, every day' })}</h2>
            </div>
            <Link href="/wellness" className="btn btn-ghost !px-3 text-sm">{tr({ ps: 'ټول وګورئ', ur: 'سب دیکھیں', en: 'See all' })}<Icon name="arrow" className="w-4 h-4 rtl:rotate-180" /></Link>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:gap-5 lg:grid-cols-3 lg:grid-rows-2">
            {/* Today's five minutes */}
            <Reveal className="lg:row-span-2">
              <Link href="/daily" className="group feature-card band-sand !border-[#ece3cf] !p-6 sm:!p-8" style={{ ['--card-tint' as string]: '#efe2c4' }}>
                <span className="eyebrow !text-sunset-500"><Icon name="clock" className="w-4 h-4" />{tr({ ps: 'نن پنځه دقیقې', ur: 'آج کے پانچ منٹ', en: 'Today’s five minutes' })}</span>
                <span className="chip accent-sand w-16 h-16 mt-6 !bg-white"><Icon name={todayAct.icon} className="w-8 h-8" /></span>
                <h3 className="mt-5 text-2xl sm:text-[1.7rem] font-bold text-ocean-700">{tr(todayAct.title)}</h3>
                <p className="mt-3 text-gray-700 leading-relaxed flex-1">{tr(todayAct.how)}</p>
                <span className="btn btn-primary mt-6 self-start">{tr({ ps: 'پیل کړئ', ur: 'شروع کریں', en: 'Start' })}<Icon name="arrow" className="nudge w-4 h-4 rtl:rotate-180" /></span>
              </Link>
            </Reveal>

            {/* Mood tracking: last 7 days from this device */}
            <Reveal delay={60}>
              <Link href="/mood" className="group feature-card !p-6" style={{ ['--card-tint' as string]: '#e0ece8' }}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-ocean-700 inline-flex items-center gap-2"><Icon name="chart" className="w-5 h-5 text-calm-600" />{tr({ ps: 'د مزاج تعقیب', ur: 'موڈ ٹریکنگ', en: 'Mood tracking' })}</h3>
                  <Icon name="arrow" className="nudge w-4 h-4 text-calm-600 rtl:rotate-180" />
                </div>
                <div className="mt-4 flex items-end justify-between gap-1" aria-hidden="true">
                  {(week.length ? week : Array(7).fill(null)).map((m, i) => (
                    <span key={i} className="flex flex-col items-center gap-1 flex-1">
                      {m ? <MoodFace score={m} className="w-7 h-7" /> : <span className="w-7 h-7 rounded-full border-2 border-dashed border-[#d2d9cd]" />}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm text-gray-600">
                  {checked === 0
                    ? tr({ ps: 'دې اونۍ مو لا حال نه دی ثبت کړی.', ur: 'اس ہفتے ابھی کوئی حال درج نہیں۔', en: 'No check-ins this week yet.' })
                    : tr({ ps: `په تېرو ۷ ورځو کې ${checked} ورځې ثبت شوې`, ur: `پچھلے ۷ دنوں میں ${checked} دن درج`, en: `${checked} of the last 7 days checked in` })}
                  {week[6] ? <> · {tr(MOOD_LABELS[week[6]])}</> : null}
                </p>
              </Link>
            </Reveal>

            {/* Three good moments */}
            <Reveal delay={120}>
              <Link href="/daily" className="group feature-card !p-6" style={{ ['--card-tint' as string]: '#e3ede0' }}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-ocean-700 inline-flex items-center gap-2"><Icon name="star" className="w-5 h-5 text-lavender-500" />{tr(goodMoments.title)}</h3>
                  <Icon name="arrow" className="nudge w-4 h-4 text-calm-600 rtl:rotate-180" />
                </div>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed line-clamp-3">{tr(goodMoments.how)}</p>
              </Link>
            </Reveal>

            {/* Daily reflection */}
            <Reveal delay={60}>
              <Link href="/journal" className="group feature-card !p-6" style={{ ['--card-tint' as string]: '#eee8ee' }}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-ocean-700 inline-flex items-center gap-2"><Icon name="pen" className="w-5 h-5 text-[#7b5f80]" />{tr({ ps: 'ورځنۍ لیکنه', ur: 'روزانہ کی سوچ', en: 'Daily reflection' })}</h3>
                  <Icon name="arrow" className="nudge w-4 h-4 text-calm-600 rtl:rotate-180" />
                </div>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{tr({ ps: 'په خپله شخصي ډایري کې څو کرښې ولیکئ. د PIN سره خوندي کېدای شي.', ur: 'اپنے ذاتی جرنل میں چند سطریں لکھیں۔ PIN سے محفوظ کیا جا سکتا ہے۔', en: 'Write a few lines in your private journal. It can be locked with a PIN.' })}</p>
              </Link>
            </Reveal>

            {/* Wellness activities */}
            <Reveal delay={120}>
              <div className="feature-card !p-6" style={{ ['--card-tint' as string]: '#e2ecef' }}>
                <h3 className="text-lg font-bold text-ocean-700 inline-flex items-center gap-2"><Icon name="sparkle" className="w-5 h-5 text-[#2c5866]" />{tr({ ps: 'د ښه والي فعالیتونه', ur: 'تندرستی کی سرگرمیاں', en: 'Wellness activities' })}</h3>
                <ul className="mt-3 grid grid-cols-2 gap-2">
                  {[
                    { href: '/exercises', icon: 'wind', t: { ps: 'د سکون تمرینونه', ur: 'سکون کی مشقیں', en: 'Calming exercises' } },
                    { href: '/peaceful', icon: 'music', t: { ps: 'پرسکونه شېبې', ur: 'پرسکون لمحات', en: 'Peaceful moments' } },
                  ].map((x) => (
                    <li key={x.href}>
                      <Link href={x.href} className="flex items-center gap-2 h-full rounded-2xl bg-[#f6f8f3] border border-[#e4e6dd] px-3 py-2 text-sm font-semibold text-ocean-700 hover:bg-lavender-100 transition-colors">
                        <Icon name={x.icon} className="w-4 h-4 flex-shrink-0 text-calm-600" />{tr(x.t)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== Breathing ===== */}
        <Reveal as="section" className="mt-20 sm:mt-24" aria-labelledby="breathe-title">
          <div className="band-forest shine relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-12">
            <span className="grain" aria-hidden="true" />
            <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <p className="eyebrow !text-[#c3dad3]"><Icon name="wind" className="w-4 h-4" />{tr({ ps: 'اوس د آرامۍ لپاره', ur: 'ابھی سکون کے لیے', en: 'Calm down now' })}</p>
                <h2 id="breathe-title" className="mt-2 text-3xl sm:text-4xl font-bold text-white">{tr({ ps: 'له پوکاڼي سره ساه واخلئ', ur: 'بلبلے کے ساتھ سانس لیں', en: 'Breathe with the bubble' })}</h2>
                <p className="mt-3 text-[#dde9e1] leading-relaxed max-w-lg">{tr({ ps: 'کله چې پوکاڼی لوی کېږي، ساه واخلئ. کله چې کوچنی کېږي، ساه پرېږدئ. ۲، ۳ یا ۵ دقیقې. ساه په زور مه نیسئ، هر وخت درېدلی شئ.', ur: 'بلبلہ بڑا ہو تو سانس لیں، چھوٹا ہو تو چھوڑیں۔ ۲، ۳ یا ۵ منٹ۔ سانس زبردستی نہ روکیں، جب چاہیں رک سکتے ہیں۔', en: 'Breathe in as the bubble grows, out as it shrinks. 2, 3 or 5 minutes. Never force or hold your breath, and stop any time.' })}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/games/breathing" className="btn btn-light"><Icon name="play" className="w-4 h-4" />{tr({ ps: 'ساه پیل کړئ', ur: 'سانس کی مشق شروع کریں', en: 'Start breathing' })}</Link>
                  <Link href="/exercises" className="btn border border-white/30 text-white hover:bg-white/10">{tr({ ps: 'نور تمرینونه', ur: 'مزید مشقیں', en: 'More exercises' })}</Link>
                </div>
              </div>
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 mx-auto flex items-center justify-center" aria-hidden="true">
                <span className="absolute inset-0 rounded-full border border-white/15" />
                <span className="absolute inset-5 rounded-full border border-white/10" />
                <span className="mini-breathe breath-orb absolute inset-8" />
              </div>
            </div>
          </div>
        </Reveal>

        {/* ===== Learning ===== */}
        <section className="mt-20 sm:mt-24" aria-labelledby="learn-title">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow"><Icon name="book" className="w-4 h-4" />{tr({ ps: 'زده کړه', ur: 'سیکھیں', en: 'Learn' })}</p>
              <h2 id="learn-title" className="section-title mt-2">{tr({ ps: 'په ساده ژبه ذهني روغتیا', ur: 'آسان زبان میں ذہنی صحت', en: 'Mental health, explained simply' })}</h2>
            </div>
            <Link href="/learn/topics" className="btn btn-ghost !px-3 text-sm">{tr({ ps: 'ټول موضوعات', ur: 'تمام موضوعات', en: 'All topics' })}<Icon name="arrow" className="w-4 h-4 rtl:rotate-180" /></Link>
          </Reveal>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {reads.map((a, i) => (
              <Reveal key={a!.id} delay={i * 80} className="h-full">
                <Link href={`/learn/${a!.id}`} className="group feature-card !p-3">
                  <span className="art-tile block"><ArticleArt cat={a!.cat} className="w-full h-full transition-transform duration-700 group-hover:scale-105" /></span>
                  <span className="flex flex-col flex-1 p-3 pt-4">
                    <span className="text-xs font-bold text-calm-600">{tr(CATEGORY_NAMES[a!.cat])}</span>
                    <h3 className="mt-1 font-bold text-ocean-700 text-lg">{tr(a!.title)}</h3>
                    <p className="mt-1.5 text-sm text-gray-600 leading-relaxed line-clamp-3 flex-1">{tr(a!.summary)}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-calm-600">{tr({ ps: 'نور ولولئ', ur: 'مزید پڑھیں', en: 'Read more' })}<Icon name="arrow" className="nudge w-4 h-4 rtl:rotate-180" /></span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== Mind games ===== */}
        <section className="mt-20 sm:mt-24" aria-labelledby="games-title" data-testid="home-games">
          <Reveal className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <p className="eyebrow"><Icon name="puzzle" className="w-4 h-4" />{tr({ ps: 'ذهني لوبې', ur: 'ذہنی کھیل', en: 'Mind games' })}</p>
              <h2 id="games-title" className="section-title mt-2">{tr({ ps: 'آرامې لوبې، پرته له فشاره', ur: 'پرسکون کھیل، بغیر دباؤ کے', en: 'Calm games, no pressure' })}</h2>
              <p className="section-lead mt-3">{tr({ ps: 'هېڅ ساعت، درجه بندي یا سیالي نشته. یوازې څو آرامې دقیقې.', ur: 'نہ کوئی گھڑی، نہ درجہ بندی، نہ مقابلہ۔ بس چند پرسکون منٹ۔', en: 'No timers, rankings or competition. Just a few calm minutes.' })}</p>
            </div>
            <Link href="/games" className="btn btn-ghost !px-3 text-sm">{tr({ ps: 'ټولې لوبې', ur: 'تمام کھیل', en: 'All games' })}<Icon name="arrow" className="w-4 h-4 rtl:rotate-180" /></Link>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {HUBS.games.map((g, i) => (
              <Reveal key={g.href} delay={(i % 5) * 50} className={`h-full ${i === 4 ? 'col-span-2 lg:col-span-1' : ''}`}><SectionTile item={g} compact /></Reveal>
            ))}
          </div>
        </section>

        {/* ===== More support ===== */}
        <section className="mt-20 sm:mt-24" aria-labelledby="more-title">
          <Reveal>
            <p className="eyebrow"><Icon name="support" className="w-4 h-4" />{tr({ ps: 'ستاسو لپاره نوره مرسته', ur: 'آپ کے لیے مزید مدد', en: 'More support for you' })}</p>
            <h2 id="more-title" className="section-title mt-2">{tr({ ps: 'ستاسو د ژوند لپاره جوړ شوی', ur: 'آپ کی زندگی کے مطابق', en: 'Made for your life' })}</h2>
          </Reveal>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {MORE.map((f, i) => (
              <Reveal key={f.href} delay={(i % 4) * 60} className="h-full"><SectionTile item={f} compact /></Reveal>
            ))}
          </div>
        </section>

        {/* ===== Privacy + free ===== */}
        <section className="mt-20 sm:mt-24 grid md:grid-cols-2 gap-4 sm:gap-5">
          <Reveal className="h-full">
            <div className="feature-card !p-7" style={{ ['--card-tint' as string]: '#e0ece8' }}>
              <span className="chip w-12 h-12 accent-teal"><Icon name="shield" className="w-6 h-6" /></span>
              <h2 className="mt-4 text-2xl font-bold text-ocean-700">{tr({ ps: 'ستاسو معلومات ستاسو دي', ur: 'آپ کی معلومات آپ کی ہیں', en: 'Your information stays yours' })}</h2>
              <p className="mt-2 text-gray-600 leading-relaxed flex-1">
                {tr({
                  ps: 'ستاسو مزاج، ډایري او لیکونه یوازې په همدې براوزر کې ساتل کیږي. هېڅ سرور، اعلان یا تعقیب نشته. ډایري د PIN سره کوډ کېدای شي. که ټیلیفون له نورو سره شریک وي، هغوی یې لیدلی شي.',
                  ur: 'آپ کا موڈ، جرنل اور خطوط صرف اسی براؤزر میں رہتے ہیں۔ کوئی سرور، اشتہار یا ٹریکنگ نہیں۔ جرنل PIN سے انکرپٹ ہو سکتا ہے۔ اگر فون دوسروں کے ساتھ شیئر ہے تو وہ اسے دیکھ سکتے ہیں۔',
                  en: 'Your mood, journal and letters stay in this browser only. No server, no ads, no tracking. The journal can be encrypted with a PIN. If others share this phone, they may be able to see it.',
                })}
              </p>
              <Link href="/privacy" className="mt-4 self-start inline-flex items-center gap-1.5 text-sm font-bold text-calm-600 hover:text-ocean-700">{tr({ ps: 'د محرمیت پالیسي', ur: 'رازداری کی پالیسی', en: 'Privacy policy' })}<Icon name="arrow" className="w-4 h-4 rtl:rotate-180" /></Link>
            </div>
          </Reveal>
          <Reveal delay={80} className="h-full">
            <div className="feature-card !p-7" style={{ ['--card-tint' as string]: '#e3ede0' }}>
              <span className="chip w-12 h-12 accent-green"><Icon name="heart" className="w-6 h-6" /></span>
              <h2 className="mt-4 text-2xl font-bold text-ocean-700">{tr({ ps: 'د ټولو لپاره وړیا', ur: 'سب کے لیے مفت', en: 'Free for everyone' })}</h2>
              <p className="mt-2 text-gray-600 leading-relaxed flex-1">
                {tr({
                  ps: 'هېڅ فیس، ګډون یا پټ لګښت نشته. په پښتو، اردو او انګرېزي. په ارزانه ټیلیفونونو او کمزوري انټرنیټ کې هم کار کوي.',
                  ur: 'کوئی فیس، سبسکرپشن یا چھپا خرچ نہیں۔ پشتو، اردو اور انگریزی میں۔ سستے فون اور کمزور انٹرنیٹ پر بھی چلتا ہے۔',
                  en: 'No fees, subscriptions or hidden costs. In Pashto, Urdu and English. Built for low-cost phones and slow internet.',
                })}
              </p>
              <Link href="/about" className="mt-4 self-start inline-flex items-center gap-1.5 text-sm font-bold text-calm-600 hover:text-ocean-700">{tr({ ps: 'زموږ په اړه', ur: 'ہمارے بارے میں', en: 'About ZehniSakoon' })}<Icon name="arrow" className="w-4 h-4 rtl:rotate-180" /></Link>
            </div>
          </Reveal>
        </section>

        {/* ===== About the initiative ===== */}
        <Reveal as="section" className="mt-20 sm:mt-24 band p-6 sm:p-10" aria-labelledby="initiative-title" data-testid="home-initiative">
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6 lg:gap-10 items-center">
            <div>
              <p className="eyebrow"><Icon name="mountain" className="w-4 h-4" />{tr({ ps: 'د نوښت په اړه', ur: 'منصوبے کے بارے میں', en: 'About the initiative' })}</p>
              <h2 id="initiative-title" className="section-title mt-2">{tr({ ps: 'د خیبر پښتونخوا لپاره، په خیبر پښتونخوا کې جوړ', ur: 'خیبر پختونخوا کے لیے، خیبر پختونخوا میں بنایا گیا', en: 'Made in Khyber Pakhtunkhwa, for Khyber Pakhtunkhwa' })}</h2>
              <p className="section-lead mt-3">{tr({
                ps: 'ذهني سکون د ټولنیز اغېز یو وړیا ټکنالوژیکي نوښت دی. د ښودنې لپاره چمتو دی، او موږ د کلینیکي کتنې، د ژباړې کتنې او د محدود ازمایښت لپاره ملګري لټوو.',
                ur: 'ذہنی سکون سماجی اثر کا ایک مفت ٹیکنالوجی منصوبہ ہے۔ یہ مظاہرے کے لیے تیار ہے، اور ہم کلینیکل جائزے، ترجمے کے جائزے اور محدود آزمائش کے لیے شراکت دار تلاش کر رہے ہیں۔',
                en: 'ZehniSakoon is a free social-impact technology initiative. It is ready to demonstrate, and we are looking for partners for clinical review, language review and a controlled pilot.',
              })}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
              <Link href="/about" className="btn btn-primary"><Icon name="heart" className="w-4 h-4" />{tr({ ps: 'زموږ په اړه', ur: 'ہمارے بارے میں', en: 'About ZehniSakoon' })}</Link>
              <Link href="/partners" className="btn btn-soft"><Icon name="support" className="w-4 h-4" />{tr({ ps: 'ملګرتیا', ur: 'شراکت داری', en: 'Partner with us' })}</Link>
            </div>
          </div>
        </Reveal>

        {/* ===== Emergency ===== */}
        <Reveal as="section" className="mt-20 sm:mt-24 rounded-[2rem] bg-red-50 border-2 border-red-200 p-6 sm:p-10" aria-labelledby="emergency-title">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <span className="chip w-16 h-16 bg-white text-red-500 flex-shrink-0 shadow-[var(--zs-shadow-sm)]"><Icon name="phone" className="w-8 h-8" /></span>
            <div className="flex-1">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-red-600"><Icon name="alert" className="w-4 h-4" />{tr({ ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Emergency help' })}</p>
              <h2 id="emergency-title" className="mt-1 font-bold text-red-700 text-2xl sm:text-3xl">{tr({ ps: 'که همدا اوس په خطر کې یاست', ur: 'اگر آپ ابھی خطرے میں ہیں', en: 'If you are in danger right now' })}</h2>
              <p className="text-red-800 leading-relaxed mt-2 max-w-2xl">
                {tr({
                  ps: 'ریسکیو ۱۱۲۲ ته زنګ ووهئ یا نږدې روغتون ته لاړ شئ. له یو باوري کس ته ووایاست چې له تاسو سره پاتې شي.',
                  ur: 'ریسکیو ۱۱۲۲ پر کال کریں یا قریبی ہسپتال جائیں۔ کسی قابلِ اعتماد شخص کو بتائیں کہ آپ کے ساتھ رہے۔',
                  en: 'Call Rescue 1122 or go to the nearest hospital. Ask someone you trust to stay with you.',
                })}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:flex-col md:items-stretch">
              <a href="tel:1122" className="btn btn-danger btn-lg">
                <Icon name="phone" className="w-5 h-5" /> {tr({ ps: 'ریسکیو', ur: 'ریسکیو', en: 'Call Rescue' })} <span dir="ltr">1122</span>
              </a>
              <Link href="/crisis" className="btn bg-white border border-red-200 text-red-600 hover:bg-red-100">
                {tr({ ps: 'نورې شمېرې او لارښوونه', ur: 'مزید نمبر اور رہنمائی', en: 'More numbers and guidance' })}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
