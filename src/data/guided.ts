import type { L } from '@/lib/LanguageContext';

// Short guided practices. Each step is shown for `secs` seconds (the user can also move on).
// `note` is shown during every step, for practices where people may think they must write something down.
export type Guided = { id: string; title: L; intro: L; note?: L; steps: { text: L; secs: number }[] };

export const NO_WRITING_NOTE: L = {
  ps: 'لیکلو ته اړتیا نشته. هر شی په زړه کې ونومئ، یا یې ورو په ژبه ووایاست.',
  ur: 'لکھنے کی ضرورت نہیں۔ ہر چیز کا نام دل میں لیں، یا آہستہ سے زبان سے کہیں۔',
  en: 'No writing needed. Name each thing silently in your mind, or say it softly out loud.',
};

export const GUIDED: Guided[] = [
  {
    id: 'relax',
    title: { ps: 'لنډ آرام', ur: 'مختصر آرام', en: 'Guided relaxation' },
    intro: { ps: 'په آرامۍ کېنئ یا څملئ. شاوخوا درې دقیقې.', ur: 'آرام سے بیٹھیں یا لیٹ جائیں۔ تقریباً تین منٹ۔', en: 'Sit or lie down comfortably. About three minutes.' },
    steps: [
      { secs: 30, text: { ps: 'سترګې پټې کړئ یا ښکته وګورئ. څو ځله ورو ساه واخلئ.', ur: 'آنکھیں بند کریں یا نیچے دیکھیں۔ چند بار آہستہ سانس لیں۔', en: 'Close your eyes or look down. Take a few slow breaths.' } },
      { secs: 30, text: { ps: 'خپل اوږې ښکته پرېږدئ. ژامه نرمه کړئ.', ur: 'کندھے ڈھیلے چھوڑ دیں۔ جبڑا نرم کریں۔', en: 'Let your shoulders drop. Soften your jaw.' } },
      { secs: 40, text: { ps: 'یو آرام ځای په ذهن کې راوړئ: یوه دره، سیند، یا خپل کور انګړ. رنګونه او غږونه یې تصور کړئ.', ur: 'کسی پرسکون جگہ کا تصور کریں: کوئی وادی، دریا، یا اپنے گھر کا صحن۔ اس کے رنگ اور آوازیں محسوس کریں۔', en: 'Picture a calm place: a valley, a river, or your own courtyard. Imagine its colours and sounds.' } },
      { secs: 40, text: { ps: 'هره ساه چې پرېږدئ، تصور وکړئ چې بدن مو لږ نور هم آرامیږي.', ur: 'ہر بار سانس چھوڑتے ہوئے تصور کریں کہ جسم تھوڑا اور ڈھیلا ہو رہا ہے۔', en: 'Each time you breathe out, imagine your body relaxing a little more.' } },
      { secs: 30, text: { ps: 'اوس ورو ورو خپل شاوخوا ته راستانه شئ. ګوتې وخوځوئ او سترګې پرانیزئ.', ur: 'اب آہستہ آہستہ اردگرد میں واپس آئیں۔ انگلیاں ہلائیں اور آنکھیں کھولیں۔', en: 'Now slowly come back. Move your fingers and open your eyes.' } },
    ],
  },
  {
    id: 'walk',
    title: { ps: 'په پام سره ګرځېدل', ur: 'دھیان سے چلنا', en: 'Mindful walking' },
    intro: { ps: 'په کور، انګړ یا لاره کې ورو ورو وګرځئ. شاوخوا درې دقیقې.', ur: 'گھر، صحن یا راستے میں آہستہ چلیں۔ تقریباً تین منٹ۔', en: 'Walk slowly indoors, in a courtyard or along a path. About three minutes.' },
    steps: [
      { secs: 30, text: { ps: 'ودرېږئ. د پښو لاندې ځمکه احساس کړئ.', ur: 'کھڑے ہو جائیں۔ پیروں کے نیچے زمین محسوس کریں۔', en: 'Stand still. Feel the ground under your feet.' } },
      { secs: 45, text: { ps: 'ورو ګام واخلئ. پام وکړئ چې پښه څنګه پورته کیږي، مخکې ځي او ښکته کیږي.', ur: 'آہستہ قدم اٹھائیں۔ دیکھیں کہ پاؤں کیسے اٹھتا، آگے جاتا اور زمین پر رکھا جاتا ہے۔', en: 'Take a slow step. Notice how your foot lifts, moves and lands.' } },
      { secs: 45, text: { ps: 'خپل شاوخوا ته پام وکړئ: رنګونه، غږونه، هوا.', ur: 'اردگرد پر دھیان دیں: رنگ، آوازیں، ہوا۔', en: 'Notice what is around you: colours, sounds, the air.' } },
      { secs: 40, text: { ps: 'که ذهن مو بل ځای ته لاړ، دا سمه ده. ورو یې بېرته ګامونو ته راوړئ.', ur: 'اگر ذہن بھٹک جائے تو ٹھیک ہے۔ آرام سے اسے قدموں کی طرف واپس لائیں۔', en: 'If your mind wanders, that is fine. Gently bring it back to your steps.' } },
      { secs: 20, text: { ps: 'ودرېږئ او یوه ورو ساه واخلئ. ښه مو وکړل.', ur: 'رک جائیں اور ایک آہستہ سانس لیں۔ بہت خوب۔', en: 'Stop and take one slow breath. Well done.' } },
    ],
  },
  {
    id: 'body',
    title: { ps: 'د بدن لنډ آرام', ur: 'جسم کا مختصر آرام', en: 'Short body relaxation' },
    intro: { ps: 'هره برخه لږ کلکه کړئ، بیا یې پرېږدئ. هېڅ درد پکې نه دی پکار.', ur: 'ہر حصے کو تھوڑا سخت کریں، پھر ڈھیلا چھوڑیں۔ درد نہیں ہونا چاہیے۔', en: 'Gently tense each part, then let it go. It should never hurt.' },
    steps: [
      { secs: 20, text: { ps: 'لاسونه موټې کړئ... او خلاص یې کړئ.', ur: 'ہاتھوں کی مٹھی بنائیں... اور کھول دیں۔', en: 'Make fists with your hands... and let them open.' } },
      { secs: 20, text: { ps: 'اوږې غوږونو ته پورته کړئ... او ښکته یې پرېږدئ.', ur: 'کندھے کانوں کی طرف اٹھائیں... اور نیچے چھوڑ دیں۔', en: 'Lift your shoulders towards your ears... and drop them.' } },
      { secs: 20, text: { ps: 'مخ لږ ټینګ کړئ... او نرم یې کړئ.', ur: 'چہرہ تھوڑا سخت کریں... اور نرم کریں۔', en: 'Scrunch your face a little... and soften it.' } },
      { secs: 20, text: { ps: 'د پښو ګوتې کږې کړئ... او خلاصې یې کړئ.', ur: 'پاؤں کی انگلیاں موڑیں... اور سیدھی کر دیں۔', en: 'Curl your toes... and release them.' } },
      { secs: 30, text: { ps: 'ټول بدن ته پام وکړئ. هر ځای چې لا کلک وي، ورو یې پرېږدئ.', ur: 'پورے جسم پر دھیان دیں۔ جہاں تناؤ باقی ہو، آہستہ ڈھیلا چھوڑیں۔', en: 'Notice your whole body. Wherever it still feels tight, let it soften.' } },
    ],
  },
  {
    id: 'ground',
    title: { ps: 'ځمکې ته ستنېدل (۵-۴-۳-۲-۱)', ur: 'حال میں واپسی (۵-۴-۳-۲-۱)', en: 'Grounding (5-4-3-2-1)' },
    intro: { ps: 'کله چې ذهن ډېر ګړندی وي، دا تمرین تاسو اوسنۍ شېبې ته راولي.', ur: 'جب ذہن بہت تیز چل رہا ہو، یہ مشق آپ کو موجودہ لمحے میں لاتی ہے۔', en: 'When your mind is racing, this brings you back to the present moment.' },
    note: NO_WRITING_NOTE,
    steps: [
      { secs: 30, text: { ps: 'پنځه شیان ونومئ چې یې وینئ.', ur: 'پانچ چیزوں کے نام لیں جو آپ دیکھ رہے ہیں۔', en: 'Name five things you can see.' } },
      { secs: 25, text: { ps: 'څلور شیان چې یې لمس کولی شئ.', ur: 'چار چیزیں جنہیں آپ چھو سکتے ہیں۔', en: 'Four things you can touch.' } },
      { secs: 25, text: { ps: 'درې غږونه چې اورئ.', ur: 'تین آوازیں جو آپ سن رہے ہیں۔', en: 'Three sounds you can hear.' } },
      { secs: 20, text: { ps: 'دوه بوی چې احساسوئ.', ur: 'دو خوشبوئیں جو محسوس کر رہے ہیں۔', en: 'Two things you can smell.' } },
      { secs: 20, text: { ps: 'یو خوند چې احساسوئ، یا یو ښه شی د ځان په اړه.', ur: 'ایک ذائقہ، یا اپنے بارے میں ایک اچھی بات۔', en: 'One thing you can taste, or one kind thing about yourself.' } },
    ],
  },
];
