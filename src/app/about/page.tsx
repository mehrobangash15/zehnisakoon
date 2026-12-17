'use client';

import Link from 'next/link';

import { useLanguage, L } from '@/lib/LanguageContext';
import { APP_VERSION_LABEL, RELEASE_DATE } from '@/lib/app-config';
import { REVIEW, REVIEW_LABEL, REVIEW_STAGES, STAGE_NAME } from '@/data/review-status';
import { STUDIES } from '@/data/research';
import PageHeader from '@/components/PageHeader';
import Icon from '@/components/Icon';

// The About page is also what partners (government, NGOs, universities,
// foundations) read first. Rules: only facts that are true today, sources for
// every number, and future plans clearly labelled as plans. No invented
// organisation, team, board, partner or endorsement.

const AREA_NAMES: Record<keyof typeof REVIEW, L> = {
  screening: { ps: 'د ځان ارزونه', ur: 'خود جائزہ', en: 'Self-check' },
  articles: { ps: 'تعلیمي مطالب', ur: 'تعلیمی مضامین', en: 'Articles' },
  exercises: { ps: 'تمرینونه', ur: 'مشقیں', en: 'Exercises' },
  translations: { ps: 'ژباړې', ur: 'ترجمے', en: 'Translations' },
  crisis: { ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Crisis support' },
};

const PROBLEM = STUDIES.find((s) => s.title.en.startsWith('Too few specialists'))!;
const WHO_REPORT = STUDIES.find((s) => s.title.en.startsWith('WHO World Mental Health'))!;

const WHO_FOR: { icon: string; t: L }[] = [
  { icon: 'user', t: { ps: 'هر هغه څوک چې فشار، اندېښنه، غم یا خفګان احساسوي', ur: 'ہر وہ شخص جو دباؤ، پریشانی، غم یا اداسی محسوس کرے', en: 'Anyone feeling stress, worry, grief or low mood' } },
  { icon: 'flower', t: { ps: 'ښځې، د ژر وتلو تڼۍ او باوري شمېرو سره', ur: 'خواتین، فوری باہر نکلنے کے بٹن اور قابلِ اعتماد نمبروں کے ساتھ', en: 'Women, with a quick-exit button and trusted numbers' } },
  { icon: 'sparkle', t: { ps: 'ځوانان او زده کوونکي', ur: 'نوجوان اور طلبہ', en: 'Young people and students' } },
  { icon: 'mountain', t: { ps: 'په کلیو او لرې سیمو کې خلک، چې ماهر ته لاسرسی نه لري', ur: 'دیہات اور دور دراز علاقوں کے لوگ جن کی ماہر تک رسائی نہیں', en: 'People in rural and remote areas with little access to specialists' } },
  { icon: 'heart', t: { ps: 'کورنۍ او پالونکي', ur: 'خاندان اور دیکھ بھال کرنے والے', en: 'Families and carers' } },
];

const CAPABILITIES: { href: string; icon: string; t: L; d: L }[] = [
  { href: '/mood', icon: 'smile', t: { ps: 'د مزاج تعقیب', ur: 'موڈ ٹریکنگ', en: 'Mood tracking' }, d: { ps: 'ورځنی حال، خوب، اونیز او میاشتنی انځور', ur: 'روزانہ حال، نیند، ہفتہ وار اور ماہانہ جائزہ', en: 'Daily check-in, sleep, weekly and monthly view' } },
  { href: '/exercises', icon: 'wind', t: { ps: 'د آرامۍ تمرینونه', ur: 'سکون کی مشقیں', en: 'Calming exercises' }, d: { ps: 'ساه، ګراونډینګ، د بدن آرامول', ur: 'سانس، گراؤنڈنگ، جسم کو پرسکون کرنا', en: 'Breathing, grounding, body relaxation' } },
  { href: '/games', icon: 'puzzle', t: { ps: 'پنځه آرامې لوبې', ur: 'پانچ پرسکون کھیل', en: 'Five calm mind games' }, d: { ps: 'پرته له ساعت، سکور یا فشار', ur: 'بغیر گھڑی، مقابلے یا دباؤ کے', en: 'No timers, rankings or pressure' } },
  { href: '/learn', icon: 'book', t: { ps: '۴۲ تعلیمي لیکنې', ur: '۴۲ تعلیمی مضامین', en: '42 educational articles' }, d: { ps: 'په ساده ژبه، د اورېدلو امکان سره', ur: 'آسان زبان میں، سننے کی سہولت کے ساتھ', en: 'Plain language, with listen-aloud' } },
  { href: '/healing', icon: 'pen', t: { ps: 'شخصي ډایري او غم', ur: 'ذاتی جرنل اور غم', en: 'Private journal and grief support' }, d: { ps: 'اختیاري PIN کوډ کول', ur: 'اختیاری PIN انکرپشن', en: 'Optional PIN encryption' } },
  { href: '/directory', icon: 'map', t: { ps: 'د KP خدمتونو لارښود', ur: 'کے پی سروسز ڈائریکٹری', en: 'KP services directory' }, d: { ps: 'یوازې د سرچینې لرونکي خدمتونه', ur: 'صرف ذرائع کے ساتھ تصدیق شدہ سروسز', en: 'Only services with a public source' } },
  { href: '/crisis', icon: 'phone', t: { ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Emergency help' }, d: { ps: 'پرته له نوم لیکنې، د سرچینې سره شمېرې', ur: 'بغیر رجسٹریشن، ذرائع کے ساتھ نمبر', en: 'No sign-up; every number has a source' } },
  { href: '/women', icon: 'flower', t: { ps: 'د ښځو او ځوانانو برخې', ur: 'خواتین اور نوجوانوں کے حصے', en: 'Women’s and youth sections' }, d: { ps: 'د دوی د ژوند لپاره جوړې شوې', ur: 'ان کی زندگی کے مطابق', en: 'Made for their daily lives' } },
];

type Row = { t: L; state: 'now' | 'review' | 'plan' };
const STATUS_ROWS: Row[] = [
  { state: 'now', t: { ps: 'ټولې پورته برخې په پښتو، اردو او انګرېزي کار کوي، او له لومړي لیدنې وروسته آفلاین هم.', ur: 'اوپر دیے گئے تمام حصے پشتو، اردو اور انگریزی میں کام کرتے ہیں، اور پہلی بار کھولنے کے بعد آف لائن بھی۔', en: 'Everything above works in Pashto, Urdu and English, and offline after the first visit.' } },
  { state: 'now', t: { ps: 'خودکاره ازموینې: هره پاڼه، تڼۍ، لوبه او فورم په درې ژبو کې ازمویل کیږي.', ur: 'خودکار ٹیسٹ: ہر صفحہ، بٹن، کھیل اور فارم تینوں زبانوں میں جانچا جاتا ہے۔', en: 'Automated tests check every page, button, game and form in all three languages.' } },
  { state: 'review', t: { ps: 'د رواني ماهر له خوا د مطالبو، تمرینونو او د ځان ارزونې کلینیکي کتنه.', ur: 'ماہرِ نفسیات سے مضامین، مشقوں اور خود جائزے کا کلینیکل جائزہ۔', en: 'Clinical review of articles, exercises and the self-check by a qualified professional.' } },
  { state: 'review', t: { ps: 'د پښتو او اردو اصلي ویونکو له خوا د ژباړې کتنه.', ur: 'اردو اور پشتو کے مقامی ماہرین سے ترجمے کا جائزہ۔', en: 'Review of the Pashto and Urdu text by native speakers.' } },
  { state: 'review', t: { ps: 'د هرې مرستې شمېرې او روغتون تصدیق په مستقیم زنګ.', ur: 'ہر ہیلپ لائن اور ہسپتال کی براہِ راست کال سے تصدیق۔', en: 'Confirming every helpline and hospital by phone.' } },
  { state: 'review', t: { ps: 'خپلواکه امنیتي ازموینه.', ur: 'آزادانہ سیکیورٹی جانچ۔', en: 'Independent security testing.' } },
  { state: 'plan', t: { ps: 'د یوه ملګري سره محدوده ازمایښتي پروګرام، د رضایت او لږ تر لږه معلوماتو سره.', ur: 'کسی شراکت دار کے ساتھ محدود آزمائشی پروگرام، رضامندی اور کم سے کم معلومات کے ساتھ۔', en: 'A small, controlled pilot with a partner, with consent and minimal data.' } },
  { state: 'plan', t: { ps: 'د تصدیق شویو مسلکي کسانو سره خبرې او د رجوع لارې (لا جوړې شوې نه دي).', ur: 'تصدیق شدہ ماہرین سے رابطہ اور ریفرل کے راستے (ابھی نہیں بنے)۔', en: 'Talking to verified professionals and referral pathways (not built yet).' } },
];

const STATE_LABEL: Record<Row['state'], { l: L; cls: string }> = {
  now: { l: { ps: 'اوس کار کوي', ur: 'ابھی کام کر رہا ہے', en: 'Works today' }, cls: 'bg-calm-50 text-calm-800 border-calm-200' },
  review: { l: { ps: 'بهرنۍ کتنې ته اړتیا', ur: 'بیرونی جائزہ درکار', en: 'Needs external review' }, cls: 'bg-sunset-50 text-[#7a5a1e] border-sunset-200' },
  plan: { l: { ps: 'راتلونکی پلان', ur: 'آئندہ منصوبہ', en: 'Future plan' }, cls: 'bg-lavender-100 text-ocean-700 border-[#d9e2dc]' },
};

// Founder's note, approved by Faiza Mahreen Bangash on 17 Dec 2026 (English is
// her approved text). Urdu and Pashto are DRAFT translations by Claude and need
// a native speaker's review.
const FOUNDER_NOTE: L[] = [
  {
    ps: 'زه فائزه مهرین بنګښ یم، له خیبر پښتونخوا څخه. ما ذهني سکون ځکه جوړ کړ چې زما د ولایت خلک د درد داسې بار وړي چې په اړه یې ډېر کم خبرې کېږي.',
    ur: 'میں فائزہ مہرین بنگش ہوں، خیبر پختونخوا سے۔ میں نے ذہنی سکون اس لیے بنایا کیونکہ میرے صوبے کے لوگ دکھ کا ایسا بوجھ اٹھائے ہوئے ہیں جس کے بارے میں بہت کم بات ہوتی ہے۔',
    en: 'I’m Faiza Mahreen Bangash, from Khyber Pakhtunkhwa. I built ZehniSakoon because the people of my province are carrying a weight of pain that is rarely spoken about.',
  },
  {
    ps: 'د کلونو راهیسې د خیبر پښتونخوا کورنۍ له ترهګرۍ، چاودنو، هدفي وژنو، تاوتریخوالي او شکنجې سره ژوند کوي. ډېرو خپل عزیزان له لاسه ورکړي دي. ډېر له خپلو کورونو د وتلو ته اړ شوي او د بې ځایه کېدو درد یې ګاللی، او ځینو په سېلابونو کې خپل ټول شیان له لاسه ورکړي. سربېره پر دې، ځوانان له بې روزګارۍ او لوړو بیو سره مخ دي، پلرونه او وروڼه له کوره لرې کار کوي، ښځې دروند بار وړي او د خبرو لپاره لږ ځای لري، او زده کوونکي تل تر فشار لاندې دي.',
    ur: 'برسوں سے خیبر پختونخوا کے خاندان دہشت گردی، بم دھماکوں، ٹارگٹ کلنگ، تشدد اور ظلم کے ساتھ جی رہے ہیں۔ بہت سوں نے اپنے پیاروں کو کھویا۔ بہت سے گھر چھوڑنے پر مجبور ہوئے اور نقل مکانی کا دکھ سہا، اور کچھ نے سیلاب میں سب کچھ کھو دیا۔ اس کے ساتھ نوجوان بے روزگاری اور بڑھتی مہنگائی کا سامنا کر رہے ہیں، باپ اور بھائی گھر سے دور کام کرتے ہیں، خواتین بھاری بوجھ اٹھاتی ہیں اور انہیں بات کرنے کی کم ہی جگہ ملتی ہے، اور طلبہ مسلسل دباؤ میں رہتے ہیں۔',
    en: 'For years, families in KP have lived with terrorism, bomb blasts, target killings, violence and torture. Many have lost loved ones. Many have been forced from their homes and lived through displacement, and others lost everything in floods. On top of this, young people face unemployment and rising prices, fathers and brothers work far from home, women carry heavy burdens with little space to speak, and students live under constant pressure.',
  },
  {
    ps: 'دا ټول په ذهن ژورې نښې پرېږدي: وېره، غم، غوسه، بې خوبه شپې او دوامداره اندېښنه. خو بیا هم مرستې ته رسېدل ګران دي. په ډېرو ولسوالیو کې رواني پوهان ډېر لږ دي، سفر اوږد او ګران دی، او د «خلک به څه وايي» وېره زموږ ډېر چوپ ساتي. ډېرې روغتیايي ایپونه حتی په پښتو یا اردو کې هم نشته.',
    ur: 'یہ سب ذہن پر گہرے نشان چھوڑتا ہے: خوف، غم، غصہ، بے خواب راتیں اور مسلسل فکر۔ پھر بھی مدد تک پہنچنا مشکل ہے۔ کئی اضلاع میں ماہرینِ نفسیات بہت کم ہیں، سفر لمبا اور مہنگا ہے، اور «لوگ کیا کہیں گے» کا ڈر ہم میں سے بہت سوں کو خاموش رکھتا ہے۔ ذہنی صحت کی زیادہ تر ایپس پشتو یا اردو میں بھی نہیں ہیں۔',
    en: 'All of this leaves deep marks on the mind: fear, grief, anger, sleepless nights and constant worry. Yet help is hard to reach. Many districts have very few psychologists, travel is long and costly, and the fear of “what will people say” keeps many of us silent. Most wellbeing apps are not even in Pashto or Urdu.',
  },
  {
    ps: 'زما باور دی چې موږ ټولو ته، په ځانګړې توګه ځوانانو ته، داسې یو څوک پکار دی چې دا خبرې ورسره شریکې کړو. له همدې امله ما ذهني سکون جوړ کړ. دا په پښتو، اردو او انګرېزي کې یو وړیا او شخصي ځای دی. دلته تاسو کولی شئ ذهن آرام کړئ، خپل احساسات وپېژنئ، له غم څخه تېر شئ، او نږدې رښتینې مرسته ومومئ، حتی بې انټرنېټه او پرته له دې چې بل څوک خبر شي.',
    ur: 'میرا یقین ہے کہ ہم سب کو، خاص طور پر نوجوانوں کو، کوئی ایسا چاہیے جس سے یہ سب کہہ سکیں۔ اسی لیے میں نے ذہنی سکون بنایا۔ یہ پشتو، اردو اور انگریزی میں ایک مفت اور نجی جگہ ہے۔ یہاں آپ ذہن کو پرسکون کر سکتے ہیں، اپنے احساسات کو سمجھ سکتے ہیں، غم سے گزر سکتے ہیں، اور قریب ہی حقیقی مدد تلاش کر سکتے ہیں، انٹرنیٹ کے بغیر بھی اور کسی کو بتائے بغیر بھی۔',
    en: 'I believe every one of us, especially the young, needs someone to share this with. That is why I created ZehniSakoon (ذہنی سکون, “peace of mind”). It is a free and private space in Pashto, Urdu and English. You can calm your mind, understand what you’re feeling, work through grief, and find real help nearby, even without internet and without anyone else knowing.',
  },
  {
    ps: 'ذهني سکون د ډاکټر یا مشاور ځای نه نیسي. دا لومړی ګام دی، د مرستې لاس. هیله لرم چې د ماهرانو او ملګرو سره یې پراخ کړم، ترڅو زموږ د خلکو له نورو ستونزو سره هم مرسته وکړي.',
    ur: 'ذہنی سکون ڈاکٹر یا کاؤنسلر کی جگہ نہیں لیتا۔ یہ پہلا قدم ہے، ایک سہارا۔ ماہرین اور شراکت داروں کے ساتھ مل کر میں امید رکھتی ہوں کہ اسے بڑھا کر اپنے لوگوں کے اور بھی مسائل میں مدد کر سکوں۔',
    en: 'ZehniSakoon does not replace a doctor or counsellor. It is a first step, a helping hand. With professionals and partners, I hope to grow it to help with more of the problems our people face.',
  },
  {
    ps: 'که یوازې یو کس هم لږ سپک احساس کړي، نو ارزي.',
    ur: 'اگر یہ ایک شخص کو بھی تھوڑا ہلکا محسوس کرا دے، تو یہ اس کے قابل ہے۔',
    en: 'If it helps even one person feel a little lighter, it is worth it.',
  },
];

function Card({ title, icon, children, id }: { title: L; icon: string; children: React.ReactNode; id?: string }) {
  const { tr } = useLanguage();
  return (
    <section className="glass-card rounded-3xl p-5 sm:p-7" aria-labelledby={id} data-testid={id}>
      <h2 id={id} className="text-xl sm:text-2xl font-bold text-ocean-700 flex items-center gap-2.5">
        <span className="chip accent-teal w-10 h-10 flex-shrink-0"><Icon name={icon} className="w-5 h-5" /></span>{tr(title)}
      </h2>
      <div className="mt-4 text-gray-700 leading-relaxed">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  const { dir, tr } = useLanguage();
  return (
    <div className="max-w-4xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader
        title={{ ps: 'د ذهني سکون په اړه', ur: 'ذہنی سکون کے بارے میں', en: 'About ZehniSakoon' }}
        icon="heart"
        intro={{
          ps: 'ذهني سکون د خیبر پښتونخوا خلکو لپاره یو وړیا، خصوصي او درې ژبی ډیجیټل ښه والي وسیله ده: د ټولنیز اغېز یو ټکنالوژیکي نوښت.',
          ur: 'ذہنی سکون خیبر پختونخوا کے لوگوں کے لیے ایک مفت، نجی اور سہ لسانی ڈیجیٹل تندرستی پلیٹ فارم ہے: سماجی اثر کا ایک ٹیکنالوجی منصوبہ۔',
          en: 'ZehniSakoon is a free, private, trilingual digital wellbeing platform for the people of Khyber Pakhtunkhwa: a social-impact technology initiative.',
        }}
      />

      <div className="space-y-4 sm:space-y-5">
        <Card id="about-founder" icon="heart" title={{ ps: 'ما ذهني سکون ولې جوړ کړ', ur: 'میں نے ذہنی سکون کیوں بنایا', en: 'Why I built ZehniSakoon' }}>
          <div className="space-y-3">
            {FOUNDER_NOTE.map((p, i) => <p key={i} className={i === FOUNDER_NOTE.length - 1 ? 'font-semibold text-ocean-700' : ''}>{tr(p)}</p>)}
          </div>
          <p className="mt-4 text-ocean-700 font-bold" data-testid="founder-sign">{tr({ ps: '— فائزه مهرین بنګښ، بنسټ اېښودونکې', ur: '— فائزہ مہرین بنگش، بانی', en: '— Faiza Mahreen Bangash, Founder' })}</p>
        </Card>

        <Card id="about-problem" icon="alert" title={{ ps: 'ستونزه', ur: 'مسئلہ', en: 'The problem' }}>
          <p>{tr({
            ps: 'ډېر خلک فشار، غم او اندېښنه له کورنۍ یا ډاکټر سره نه شریکوي، ځکه چې شرم، لګښت، واټن یا د ژبې ستونزه شته. ماهرین لږ دي او ډېری یې په لویو ښارونو کې دي.',
            ur: 'بہت سے لوگ دباؤ، غم اور پریشانی کسی سے نہیں کہتے: شرمندگی، خرچ، فاصلے یا زبان کی وجہ سے۔ ماہرین کم ہیں اور زیادہ تر بڑے شہروں میں ہیں۔',
            en: 'Many people never talk about stress, grief or worry, because of stigma, cost, distance or language. Specialists are few, and most work in large cities.',
          })}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[PROBLEM, WHO_REPORT].map((s) => (
              <li key={s.url} className="rounded-2xl bg-white/70 border border-[#e4e6dd] p-3">
                {tr(s.summary)} <a href={s.url} target="_blank" rel="noopener noreferrer" lang="en" dir="ltr" className="underline text-calm-700 break-words">{s.citation}</a>
              </li>
            ))}
          </ul>
        </Card>

        <Card id="about-mission" icon="heart" title={{ ps: 'زموږ موخه', ur: 'ہمارا مقصد', en: 'Our mission' }}>
          <p>{tr({
            ps: 'د خیبر پښتونخوا خلکو ته په خپله ژبه وړیا، خوندي او کلتوري لحاظ مناسب ذهني ملاتړ رسول، او هغوی ته د مسلکي مرستې لاره ښودل کله چې اړتیا وي. ذهني سکون د ډاکټر یا درملنې ځای نه نیسي.',
            ur: 'خیبر پختونخوا کے لوگوں تک ان کی اپنی زبان میں مفت، محفوظ اور ثقافتی لحاظ سے موزوں ذہنی سہارا پہنچانا، اور ضرورت پر پیشہ ورانہ مدد کا راستہ دکھانا۔ ذہنی سکون ڈاکٹر یا علاج کا متبادل نہیں ہے۔',
            en: 'To bring free, safe and culturally appropriate wellbeing support to the people of Khyber Pakhtunkhwa in their own language, and to point them to professional help when they need it. ZehniSakoon does not replace a doctor or treatment.',
          })}</p>
        </Card>

        <Card id="about-who" icon="support" title={{ ps: 'دا د چا لپاره دی', ur: 'یہ کس کے لیے ہے', en: 'Who it is for' }}>
          <ul className="grid sm:grid-cols-2 gap-2.5">
            {WHO_FOR.map((w) => (
              <li key={w.icon} className="flex items-start gap-2.5"><span className="chip accent-green w-8 h-8 flex-shrink-0"><Icon name={w.icon} className="w-4 h-4" /></span><span className="pt-1">{tr(w.t)}</span></li>
            ))}
          </ul>
          <p className="mt-4 text-sm">{tr({
            ps: 'جغرافیایي تمرکز: د خیبر پښتونخوا ټولې ولسوالۍ، د کلیو او هغو سیمو سره چې سېلاب او بې ځایه کېدل یې لیدلي. هر څوک یې په پاکستان یا بهر کارولی شي.',
            ur: 'جغرافیائی توجہ: خیبر پختونخوا کے تمام اضلاع، خاص طور پر دیہات اور سیلاب و نقل مکانی سے متاثرہ علاقے۔ پاکستان یا بیرونِ ملک کوئی بھی اسے استعمال کر سکتا ہے۔',
            en: 'Geographic focus: all districts of Khyber Pakhtunkhwa, including rural areas and communities affected by floods and displacement. Anyone in Pakistan or abroad can use it.',
          })}</p>
        </Card>

        <Card id="about-capabilities" icon="sparkle" title={{ ps: 'نن څه کولی شي', ur: 'آج یہ کیا کر سکتا ہے', en: 'What it does today' }}>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {CAPABILITIES.map((c) => (
              <Link key={c.href} href={c.href} className="flex items-start gap-3 rounded-2xl bg-white/80 border border-[#e4e6dd] p-3.5 hover:border-calm-300 hover:bg-white transition-colors">
                <span className="chip accent-teal w-9 h-9 flex-shrink-0"><Icon name={c.icon} className="w-4 h-4" /></span>
                <span><span className="block font-bold text-ocean-700">{tr(c.t)}</span><span className="block text-sm text-gray-600">{tr(c.d)}</span></span>
              </Link>
            ))}
          </div>
        </Card>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
          <Card id="about-privacy" icon="shield" title={{ ps: 'محرمیت لومړی', ur: 'رازداری پہلے', en: 'Privacy first' }}>
            <ul className="list-disc ps-5 space-y-1.5 text-sm">
              <li>{tr({ ps: 'نه حساب، نه نوم، نه ټیلیفون شمېره.', ur: 'نہ اکاؤنٹ، نہ نام، نہ فون نمبر۔', en: 'No account, no name, no phone number.' })}</li>
              <li>{tr({ ps: 'ټول شخصي معلومات یوازې په همدې ټیلیفون کې پاتې کیږي؛ هېڅ سرور، اعلان یا تعقیب نشته.', ur: 'تمام ذاتی معلومات صرف اسی فون پر رہتی ہیں؛ کوئی سرور، اشتہار یا ٹریکنگ نہیں۔', en: 'Personal entries stay on the phone only: no server, ads or tracking.' })}</li>
              <li>{tr({ ps: 'ډایري د PIN سره کوډ کېدای شي (AES-GCM). نور معلومات، لکه مزاج، نه کوډ کیږي.', ur: 'جرنل PIN سے انکرپٹ ہو سکتا ہے (AES-GCM)۔ دوسری معلومات جیسے موڈ انکرپٹ نہیں ہوتیں۔', en: 'The journal can be encrypted with a PIN (AES-GCM). Other entries, such as moods, are not encrypted.' })}</li>
              <li>{tr({ ps: 'یوه تڼۍ ټول شخصي معلومات پاکوي.', ur: 'ایک بٹن تمام ذاتی معلومات مٹا دیتا ہے۔', en: 'One button deletes all personal data.' })}</li>
            </ul>
            <Link href="/privacy" className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-calm-700">{tr({ ps: 'د محرمیت بشپړه پالیسي', ur: 'مکمل رازداری پالیسی', en: 'Full privacy policy' })}<Icon name="arrow" className="w-4 h-4 rtl:rotate-180" /></Link>
          </Card>
          <Card id="about-languages" icon="globe" title={{ ps: 'درې ژبې', ur: 'تین زبانیں', en: 'Three languages' }}>
            <p className="text-sm">{tr({
              ps: 'هره پاڼه په پښتو، اردو او انګرېزي ده، د ښي څخه کیڼ لور ته سم لیک سره. اورېدل د ټیلیفون د غږ په وسیله کیږي، د هغو کسانو لپاره چې لوستل ورته ګران دي.',
              ur: 'ہر صفحہ پشتو، اردو اور انگریزی میں ہے، دائیں سے بائیں درست ترتیب کے ساتھ۔ پڑھنے میں مشکل ہو تو فون کی آواز سے سنا جا سکتا ہے۔',
              en: 'Every page is in Pashto, Urdu and English, with correct right-to-left layout. Articles can be read aloud by the phone for people who find reading hard.',
            })}</p>
            <p className="text-sm mt-2 text-[#7a5a1e]">{tr({
              ps: 'پښتو او اردو متن لا د اصلي ویونکو له خوا نه دی کتل شوی.',
              ur: 'اردو اور پشتو متن کا ابھی مقامی ماہرین نے جائزہ نہیں لیا۔',
              en: 'The Pashto and Urdu text has not yet been reviewed by native-speaker experts.',
            })}</p>
          </Card>
        </div>

        <Card id="about-impact" icon="chart" title={{ ps: 'هیله شوی اغېز', ur: 'متوقع اثر', en: 'Intended community impact' }}>
          <p className="text-sm">{tr({
            ps: 'دا هیلې دي، نه پایلې. ذهني سکون لا په کومه څېړنه یا ازمایښت کې نه دی ازمویل شوی.',
            ur: 'یہ ارادے ہیں، نتائج نہیں۔ ذہنی سکون کو ابھی کسی تحقیق یا آزمائش میں نہیں پرکھا گیا۔',
            en: 'These are aims, not results. ZehniSakoon has not yet been tested in a study or pilot.',
          })}</p>
          <ul className="list-disc ps-5 space-y-1.5 text-sm mt-2">
            <li>{tr({ ps: 'خلک خپل احساسات ښه وپېژني او د مرستې غوښتلو کې لږ شرم احساس کړي.', ur: 'لوگ اپنے احساسات کو بہتر سمجھیں اور مدد مانگنے میں کم ہچکچائیں۔', en: 'Help people understand their feelings and feel less shame about asking for help.' })}</li>
            <li>{tr({ ps: 'په لرې سیمو کې خلکو ته د باوري مرستې شمېرې او روغتونونه ورسوي.', ur: 'دور دراز علاقوں میں لوگوں تک قابلِ اعتماد ہیلپ لائنز اور ہسپتالوں کی معلومات پہنچائیں۔', en: 'Bring trusted helpline and hospital information to people in remote areas.' })}</li>
            <li>{tr({ ps: 'روغتیايي کارکوونکو، ښوونځیو او غیر دولتي موسسو ته وړیا وسیله ورکړي.', ur: 'صحت کارکنوں، اسکولوں اور غیر سرکاری تنظیموں کو ایک مفت ذریعہ دیں۔', en: 'Give health workers, schools and NGOs a free tool they can share.' })}</li>
          </ul>
        </Card>

        <Card id="about-status" icon="clipboard" title={{ ps: 'اوسنی حالت او تصدیق', ur: 'موجودہ حالت اور تصدیق', en: 'Development and validation status' }}>
          <p className="text-sm">{tr({
            ps: 'دا ایپ د ښودنې او محدود ازمایښت لپاره جوړ دی، خو لا د عامه ذهني روغتیا خدمت په توګه د پیلولو لپاره چمتو نه دی.',
            ur: 'یہ ایپ مظاہرے اور محدود آزمائش کے لیے تیار کی جا رہی ہے، لیکن ابھی عوامی ذہنی صحت سروس کے طور پر شروع کرنے کے لیے تیار نہیں۔',
            en: 'The app is ready to demonstrate and is being prepared for a controlled pilot. It is not yet ready to launch as a public mental-health service.',
          })}</p>
          <ul className="mt-3 space-y-2" data-testid="status-rows">
            {STATUS_ROWS.map((r, i) => (
              <li key={i} className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-3 text-sm">
                <span className={`inline-block self-start whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-bold ${STATE_LABEL[r.state].cls}`}>{tr(STATE_LABEL[r.state].l)}</span>
                <span>{tr(r.t)}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card id="about-version" icon="tick" title={{ ps: 'نسخه او د کتنې حالت', ur: 'ورژن اور جائزے کی حالت', en: 'Version and review status' }}>
          <p><span dir="ltr" className="font-bold">{APP_VERSION_LABEL}</span> · {tr({ ps: 'خپور شو', ur: 'جاری', en: 'released' })} <span dir="ltr">{RELEASE_DATE}</span></p>
          <p className="text-xs text-gray-500 mt-1">{tr({ ps: 'د کتنې پړاوونه:', ur: 'جائزے کے مراحل:', en: 'Review stages:' })} {REVIEW_STAGES.map((s) => tr(STAGE_NAME[s])).join(' → ')}</p>
          <ul className="mt-3 text-sm space-y-2">
            {(Object.keys(REVIEW) as (keyof typeof REVIEW)[]).map((k) => (
              <li key={k}><strong>{tr(AREA_NAMES[k])}:</strong> <span data-testid={`review-${k}`} data-status={REVIEW[k].status}>{tr(REVIEW_LABEL[REVIEW[k].status])}</span>. {tr(REVIEW[k].needs)}</li>
            ))}
          </ul>
        </Card>

        <Card id="about-builder" icon="user" title={{ ps: 'څوک یې جوړوي', ur: 'کون بنا رہا ہے', en: 'Who is building it' }}>
          <p>{tr({
            ps: 'ذهني سکون د فائزه مهرین بنګښ له خوا جوړ شوی، چې په خیبر پښتونخوا کې اوسېږي، د KP ځوانانو د نوښت او سوداګرۍ سیالۍ ۲۰۲۶ لپاره. دا یو انفرادي پروژه ده: تر اوسه نه ثبت شوې اداره، نه کلینیکي بورډ، او نه رسمي ملګرتیا شته.',
            ur: 'ذہنی سکون خیبر پختونخوا کی فائزہ مہرین بنگش نے کے پی یوتھ انوویشن اینڈ انٹرپرینیورشپ مقابلہ ۲۰۲۶ کے لیے بنایا ہے۔ یہ ایک انفرادی منصوبہ ہے: ابھی کوئی رجسٹرڈ ادارہ، کلینیکل بورڈ یا باقاعدہ شراکت نہیں ہے۔',
            en: 'ZehniSakoon is built by Faiza Mahreen Bangash, from Khyber Pakhtunkhwa, for the KP Youth Innovation & Entrepreneurship Competition 2026. It is an individual project: there is no registered organisation, clinical board or formal partnership yet.',
          })}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/partners" className="btn btn-primary"><Icon name="support" className="w-4 h-4" />{tr({ ps: 'ملګرتیا', ur: 'شراکت داری', en: 'Partner with us' })}</Link>
            <Link href="/demo" className="btn btn-soft"><Icon name="play" className="w-4 h-4" />{tr({ ps: 'د ښودنې لارښود', ur: 'مظاہرے کی رہنمائی', en: 'Presenter demo guide' })}</Link>
            <Link href="/library/research" className="btn btn-ghost">{tr({ ps: 'څېړنه', ur: 'تحقیق', en: 'Research' })}</Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
