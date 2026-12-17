'use client';

import Link from 'next/link';
import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Icon from '@/components/Icon';
import DeleteDataButton from '@/components/DeleteDataButton';

// Presenter guide for meetings with partners. It adds NO demo data: anything
// typed during a demonstration is saved on this device like normal use, so
// the guide ends with a button to delete it. Never show invented users,
// testimonials or numbers in a demo.

type Step = { href: string; icon: string; t: L; show: L; say: L };

const STEPS: Step[] = [
  {
    href: '/', icon: 'home',
    t: { ps: 'کور پاڼه پرانیزئ', ur: 'ہوم پیج کھولیں', en: 'Open the homepage' },
    show: { ps: 'لوګو، اصلي پیغام، او لاندې ټولې برخې.', ur: 'لوگو، مرکزی پیغام، اور نیچے تمام حصے۔', en: 'The logo, the main message, and the sections below it.' },
    say: { ps: 'وړیا، پرته له حسابه، په درې ژبو.', ur: 'مفت، بغیر اکاؤنٹ، تین زبانوں میں۔', en: 'Free, no account, three languages.' },
  },
  {
    href: '/', icon: 'globe',
    t: { ps: 'ژبه بدله کړئ', ur: 'زبان بدلیں', en: 'Switch languages' },
    show: { ps: 'په سرلیک کې د ژبې ټاکونکی: پښتو، اردو، انګرېزي. پاڼه ښي څخه کیڼ ته بدلیږي.', ur: 'ہیڈر میں زبان کا انتخاب: پشتو، اردو، انگریزی۔ صفحہ دائیں سے بائیں بدلتا ہے۔', en: 'The language selector in the header: Pashto, Urdu, English. The layout flips between right-to-left and left-to-right.' },
    say: { ps: 'انتخاب په ټیلیفون کې یاد ساتل کیږي.', ur: 'انتخاب فون پر یاد رہتا ہے۔', en: 'The choice is remembered on the phone.' },
  },
  {
    href: '/#checkin', icon: 'smile',
    t: { ps: 'د مزاج ثبت', ur: 'موڈ چیک اِن', en: 'Mood check-in' },
    show: { ps: 'یو مزاج وټاکئ، بیا د مزاج ډشبورډ (/mood) پرانیزئ.', ur: 'ایک موڈ چنیں، پھر موڈ ڈیش بورڈ (/mood) کھولیں۔', en: 'Pick a mood, then open the mood dashboard (/mood).' },
    say: { ps: 'معلومات یوازې په همدې ټیلیفون کې دي.', ur: 'معلومات صرف اسی فون میں ہیں۔', en: 'The entry stays on this phone only.' },
  },
  {
    href: '/games/breathing', icon: 'wind',
    t: { ps: 'د ساه تمرین', ur: 'سانس کی مشق', en: 'Breathing exercise' },
    show: { ps: 'د ساه پوکاڼي، ۲ دقیقې.', ur: 'سانس کے بلبلے، ۲ منٹ۔', en: 'Breathing Bubbles, 2 minutes.' },
    say: { ps: 'ساه نه نیول کیږي؛ هر وخت درېدلی شئ.', ur: 'سانس روکی نہیں جاتی؛ کسی بھی وقت رک سکتے ہیں۔', en: 'No breath-holding; you can stop any time.' },
  },
  {
    href: '/games', icon: 'puzzle',
    t: { ps: 'یوه ذهني لوبه', ur: 'ایک ذہنی کھیل', en: 'Play a mind game' },
    show: { ps: 'د حافظې جوړې یا آرامه پزل (د KP منظرې).', ur: 'یادداشت کے جوڑے یا پرسکون پزل (کے پی کے مناظر)۔', en: 'Memory Match, or Peaceful Puzzle with KP landscapes.' },
    say: { ps: 'هېڅ ساعت یا سیالي نشته.', ur: 'نہ گھڑی، نہ مقابلہ۔', en: 'No timers and no competition.' },
  },
  {
    href: '/learn', icon: 'book',
    t: { ps: 'یوه تعلیمي لیکنه', ur: 'ایک تعلیمی مضمون', en: 'Open an article' },
    show: { ps: 'یوه لیکنه پرانیزئ او "واورئ" وښایاست. د کلینیکي کتنې خبرتیا هم وښایاست.', ur: 'ایک مضمون کھولیں اور "سنیں" دکھائیں۔ کلینیکل جائزے کا نوٹس بھی دکھائیں۔', en: 'Open one article and show listen-aloud. Point out the clinical-review notice.' },
    say: { ps: 'موږ په ښکاره وایو چې کلینیکي کتنه لا پاتې ده.', ur: 'ہم صاف بتاتے ہیں کہ کلینیکل جائزہ ابھی باقی ہے۔', en: 'We say openly that clinical review is still pending.' },
  },
  {
    href: '/women', icon: 'flower',
    t: { ps: 'د ښځو یا ځوانانو برخه', ur: 'خواتین یا نوجوانوں کا حصہ', en: 'Women’s or youth wellbeing' },
    show: { ps: 'د ژر وتلو تڼۍ او باوري شمېرې؛ یا /youth.', ur: 'فوری باہر نکلنے کا بٹن اور قابلِ اعتماد نمبر؛ یا /youth۔', en: 'The quick-exit button and trusted numbers; or /youth.' },
    say: { ps: 'د ژر وتلو تڼۍ سمدستي یوه بې ضرره پاڼه پرانیزي.', ur: 'فوری باہر نکلنے کا بٹن فوراً ایک عام صفحہ کھول دیتا ہے۔', en: 'Quick exit immediately opens a neutral page.' },
  },
  {
    href: '/directory', icon: 'map',
    t: { ps: 'ځایي مرسته ومومئ', ur: 'مقامی مدد تلاش کریں', en: 'Find local support' },
    show: { ps: 'یوه ولسوالۍ وټاکئ (لکه پېښور)، او یوه بله چې لا تصدیق شوی خدمت نه لري.', ur: 'ایک ضلع چنیں (جیسے پشاور)، اور ایک ایسا جس میں ابھی کوئی تصدیق شدہ سروس نہیں۔', en: 'Pick a district (e.g. Peshawar), then one with no verified listing yet.' },
    say: { ps: 'هر خدمت سرچینه او د تصدیق نېټه لري. موږ هېڅ نه جوړوو.', ur: 'ہر سروس کا ذریعہ اور تصدیق کی تاریخ ہے۔ ہم کچھ نہیں گھڑتے۔', en: 'Every listing has a source and a date. Nothing is made up.' },
  },
  {
    href: '/crisis', icon: 'phone',
    t: { ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Emergency information' },
    show: { ps: 'ریسکیو ۱۱۲۲، او د هرې شمېرې وختونه، سرچینه او حالت.', ur: 'ریسکیو ۱۱۲۲، اور ہر نمبر کے اوقات، ذریعہ اور حالت۔', en: 'Rescue 1122, and the hours, source and status of every number.' },
    say: { ps: 'پرته له نوم لیکنې، په یوه ټک.', ur: 'بغیر رجسٹریشن، ایک ٹیپ پر۔', en: 'No sign-up needed, one tap away.' },
  },
  {
    href: '/privacy', icon: 'shield',
    t: { ps: 'محرمیت تشریح کړئ', ur: 'رازداری کی وضاحت', en: 'Explain privacy' },
    show: { ps: 'څه چېرته ساتل کیږي، د ډایري PIN، او "ټول معلومات پاک کړئ".', ur: 'کیا کہاں محفوظ ہوتا ہے، جرنل کا PIN، اور "تمام ڈیٹا حذف کریں"۔', en: 'What is stored where, the journal PIN, and “Delete all my data”.' },
    say: { ps: 'یوازې ډایري کوډ کیږي؛ موږ دا په ښکاره وایو.', ur: 'صرف جرنل انکرپٹ ہوتا ہے؛ ہم یہ صاف بتاتے ہیں۔', en: 'Only the journal is encrypted, and we say so plainly.' },
  },
];

const BEFORE: L[] = [
  { ps: 'یو ځل له انټرنیټ سره ایپ پرانیزئ، چې آفلاین هم کار وکړي.', ur: 'ایک بار انٹرنیٹ کے ساتھ ایپ کھولیں تاکہ آف لائن بھی چلے۔', en: 'Open the app once online so it also works offline.' },
  { ps: 'د سرلیک تر څنګ نسخه وګورئ (لاندې فوټر کې).', ur: 'فوٹر میں ورژن چیک کریں۔', en: 'Check the version in the footer.' },
  { ps: 'خپل شخصي ټیلیفون مه کاروئ، یا وروسته معلومات پاک کړئ.', ur: 'اپنا ذاتی فون استعمال نہ کریں، یا بعد میں ڈیٹا حذف کریں۔', en: 'Use a demo phone, or delete the data afterwards.' },
];

export default function DemoPage() {
  const { tr, dir, lang } = useLanguage();
  // Urdu and Pashto use Eastern Arabic-Indic digits (۱، ۲، ۳)
  const num = (n: number) => (lang === 'en' ? String(n) : String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]));
  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader
        title={{ ps: 'د ښودنې لارښود', ur: 'مظاہرے کی رہنمائی', en: 'Presenter demo guide' }}
        backHref="/about"
        icon="play"
        intro={{
          ps: 'د ملګرو سره د ناستې لپاره لس لنډ ګامونه (۵ تر ۷ دقیقې). دا پاڼه هېڅ جعلي معلومات نه اضافه کوي.',
          ur: 'شراکت داروں سے ملاقات کے لیے دس مختصر قدم (۵ سے ۷ منٹ)۔ یہ صفحہ کوئی فرضی ڈیٹا شامل نہیں کرتا۔',
          en: 'Ten short steps for a meeting with a partner (5 to 7 minutes). This page adds no fake data.',
        }}
      />

      <div className="rounded-2xl bg-sunset-50 border border-sunset-200 p-4 text-sm text-gray-700 mb-5" data-testid="demo-note">
        <strong>{tr({ ps: 'یادونه:', ur: 'نوٹ:', en: 'Note:' })}</strong>{' '}
        {tr({
          ps: 'څه چې تاسو په ښودنه کې ثبتوئ (مزاج، ډایري) د عادي کارونې په څېر په همدې ټیلیفون کې ساتل کیږي. په پای کې یې پاک کړئ. هېڅکله جعلي کاروونکي، شهادتونه یا شمېرې مه ښایاست.',
          ur: 'مظاہرے میں جو کچھ درج کریں (موڈ، جرنل) وہ عام استعمال کی طرح اسی فون پر محفوظ ہوتا ہے۔ آخر میں حذف کر دیں۔ کبھی فرضی صارفین، تاثرات یا اعداد نہ دکھائیں۔',
          en: 'Anything you enter during the demo (moods, journal) is saved on this phone like normal use. Delete it at the end. Never show invented users, testimonials or numbers.',
        })}
      </div>

      <section className="glass-card rounded-2xl p-5 mb-5">
        <h2 className="text-lg font-bold text-ocean-700 mb-2">{tr({ ps: 'له ناستې مخکې', ur: 'ملاقات سے پہلے', en: 'Before the meeting' })}</h2>
        <ul className="list-disc ps-5 space-y-1 text-sm text-gray-700">{BEFORE.map((b, i) => <li key={i}>{tr(b)}</li>)}</ul>
      </section>

      <ol className="space-y-3" data-testid="demo-steps">
        {STEPS.map((s, i) => (
          <li key={i} className="glass-card rounded-2xl p-4 sm:p-5 flex gap-3 sm:gap-4">
            <span className="w-9 h-9 flex-shrink-0 rounded-full bg-ocean-700 text-white font-bold flex items-center justify-center" aria-hidden="true">{num(i + 1)}</span>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-ocean-700 flex items-center gap-2"><Icon name={s.icon} className="w-4 h-4 text-calm-600" />{tr(s.t)}</h3>
              <p className="text-sm text-gray-700 mt-1"><strong>{tr({ ps: 'وښایاست:', ur: 'دکھائیں:', en: 'Show:' })}</strong> {tr(s.show)}</p>
              <p className="text-sm text-gray-600 mt-1"><strong>{tr({ ps: 'ووایاست:', ur: 'کہیں:', en: 'Say:' })}</strong> {tr(s.say)}</p>
              <Link href={s.href} className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-calm-700">{tr({ ps: 'پرانیزئ', ur: 'کھولیں', en: 'Open' })}<Icon name="arrow" className="w-4 h-4 rtl:rotate-180" /></Link>
            </div>
          </li>
        ))}
      </ol>

      <section className="glass-card rounded-2xl p-5 mt-6" aria-labelledby="after-title">
        <h2 id="after-title" className="text-lg font-bold text-ocean-700 mb-2">{tr({ ps: 'له ښودنې وروسته', ur: 'مظاہرے کے بعد', en: 'After the demo' })}</h2>
        <p className="text-sm text-gray-700 mb-3">{tr({ ps: 'په ښودنه کې ثبت شوي ټول معلومات له دې ټیلیفون څخه پاک کړئ.', ur: 'مظاہرے میں درج تمام معلومات اس فون سے حذف کر دیں۔', en: 'Delete everything entered during the demo from this phone.' })}</p>
        <DeleteDataButton />
      </section>
    </div>
  );
}
