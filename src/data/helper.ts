import type { L } from '@/lib/LanguageContext';

// The guided helper on the home page ("How are you feeling right now?").
// It is a fixed set of rules, not an AI model: it runs on the phone, works
// offline and sends nothing anywhere. The person taps a feeling (or types a
// line), says how strong it is, and is sent to ONE remedy plus two others.
//
// SAFETY RULES (keep them when editing this file)
// - Crisis words are checked before anything else. Any match goes to the
//   crisis screen (Rescue 1122 + /crisis). When unsure, add the word: a
//   false alarm only shows helpline numbers, a miss can cost a life.
// - The safety question is asked for every feeling in SAFETY_FEELINGS and for
//   every "very strong" answer.
// - "Very strong" always also suggests talking to a person.
// - Remedies only point at pages that already exist in the app.
//
// Urdu and Pashto here are drafted and still need native-speaker review.

export type FeelingId =
  | 'anxious' | 'stressed' | 'sad' | 'angry' | 'sleep'
  | 'lonely' | 'grief' | 'exams' | 'overthinking' | 'family';

export type Level = 'mild' | 'strong' | 'very';

export type Remedy = {
  href: string;
  icon: string;
  kind: L;
  title: L;
  why: L;
  /** Rough time needed, shown as a small label */
  time?: L;
};

export type Feeling = {
  id: FeelingId;
  icon: string;
  label: L;
  /** For "a little" */
  mild: Remedy;
  /** For "quite strong" and "very strong" */
  strong: Remedy;
  /** Two other choices shown under the main one */
  alts: [Remedy, Remedy];
  /** Words (any of the three languages, plus Roman Urdu) that point to this feeling */
  words: string[];
};

const K = {
  exercise: { ps: 'تمرین', ur: 'مشق', en: 'Exercise' },
  game: { ps: 'لوبه', ur: 'کھیل', en: 'Game' },
  article: { ps: 'لیکنه', ur: 'مضمون', en: 'Article' },
  listen: { ps: 'اورېدل', ur: 'سنیں', en: 'Listen' },
  daily: { ps: 'ورځنی ګام', ur: 'روزانہ قدم', en: 'Daily step' },
  journal: { ps: 'ډایري', ur: 'جرنل', en: 'Journal' },
  talk: { ps: 'خبرې', ur: 'بات چیت', en: 'Talk' },
  healing: { ps: 'رغېدل', ur: 'شفا', en: 'Healing' },
  help: { ps: 'مرسته', ur: 'مدد', en: 'Help' },
} satisfies Record<string, L>;

const eastern = (n: number) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[+d]);
const min = (n: number): L => ({ ps: `${eastern(n)} دقیقې`, ur: `${eastern(n)} منٹ`, en: `${n} min` });

// ---- Remedies (each one is a page that already exists) ----
const R = {
  breathing: {
    href: '/exercises#breathing', icon: 'wind', kind: K.exercise, time: min(3),
    title: { ps: 'ورو ساه اخیستل', ur: 'آہستہ سانس', en: 'Slow breathing' },
    why: { ps: 'اوږده بهر ساه بدن ته وايي چې خوندي یې. ساه بندولو ته اړتیا نشته.', ur: 'لمبی سانس باہر نکالنا جسم کو بتاتا ہے کہ آپ محفوظ ہیں۔ سانس روکنے کی ضرورت نہیں۔', en: 'A longer out-breath tells your body it is safe. No breath-holding.' },
  },
  grounding: {
    href: '/exercises#grounding', icon: 'eye', kind: K.exercise, time: min(4),
    title: { ps: '۵-۴-۳-۲-۱ حاضرېدل', ur: '۵-۴-۳-۲-۱ حاضر ہونا', en: '5-4-3-2-1 grounding' },
    why: { ps: 'کله چې فکرونه منډې وهي، دا مو ذهن بېرته همدې شېبې ته راولي.', ur: 'جب خیالات دوڑ رہے ہوں تو یہ ذہن کو واپس اسی لمحے میں لاتا ہے۔', en: 'Brings your mind back to this moment when worries are racing.' },
  },
  muscle: {
    href: '/exercises#muscle', icon: 'user', kind: K.exercise, time: min(6),
    title: { ps: 'بدن ارامول', ur: 'جسم کو آرام دیں', en: 'Relax your body' },
    why: { ps: 'عضلات ټینګول او بیا خلاصول هغه فشار کموي چې په بدن کې ناست وي.', ur: 'پٹھوں کو سخت کر کے ڈھیلا چھوڑنا جسم میں رکا ہوا دباؤ کم کرتا ہے۔', en: 'Tensing and then letting go releases stress held in the body.' },
  },
  thinking: {
    href: '/exercises#thinking', icon: 'search', kind: K.exercise, time: min(5),
    title: { ps: 'خپل فکر بیا وګورئ', ur: 'اپنی سوچ کو دوبارہ دیکھیں', en: 'Look at the thought again' },
    why: { ps: 'دروند فکرونه د حقیقت په څېر ښکاري. دا تمرین یې د څېړلو کې مرسته کوي.', ur: 'بھاری خیالات حقیقت جیسے لگتے ہیں۔ یہ مشق انہیں جانچنے میں مدد کرتی ہے۔', en: 'Heavy thoughts feel like facts. This helps you check them.' },
  },
  bubbles: {
    href: '/games/breathing', icon: 'wind', kind: K.game, time: min(3),
    title: { ps: 'د ساه پوکڼۍ', ur: 'سانس کے بلبلے', en: 'Breathing Bubbles' },
    why: { ps: 'پرته له ساعت یوه آرامه لوبه چې ستاسو ساه ورو کوي.', ur: 'گھڑی کے بغیر ایک پرسکون کھیل جو سانس کو آہستہ کرتا ہے۔', en: 'A calm game with no timer that slows your breathing down.' },
  },
  focus: {
    href: '/games/focus', icon: 'sparkle', kind: K.game, time: min(3),
    title: { ps: 'د پاملرنې لوبه', ur: 'توجہ کا کھیل', en: 'Focus game' },
    why: { ps: 'ذهن ته یو آرام شی ورکوي چې پرې ودرېږي.', ur: 'ذہن کو تھامنے کے لیے ایک پرسکون چیز دیتا ہے۔', en: 'Gives your mind one calm thing to hold on to.' },
  },
  garden: {
    href: '/games/garden', icon: 'sprout', kind: K.game, time: min(3),
    title: { ps: 'د سکون باغ', ur: 'سکون کا باغ', en: 'Calm garden' },
    why: { ps: 'هر ښه ګام ستاسو باغ لوی کوي.', ur: 'ہر اچھا قدم آپ کا باغ بڑھاتا ہے۔', en: 'Every small good step helps your garden grow.' },
  },
  sounds: {
    href: '/peaceful', icon: 'music', kind: K.listen, time: min(10),
    title: { ps: 'د باران او سیند غږونه', ur: 'بارش اور دریا کی آوازیں', en: 'Rain and river sounds' },
    why: { ps: 'نرم او یو شان غږ بوخت ذهن د خوب لپاره آراموي.', ur: 'نرم، یکساں آواز مصروف ذہن کو نیند کے لیے پرسکون کرتی ہے۔', en: 'Soft, steady sound helps a busy mind settle.' },
  },
  threeGood: {
    href: '/daily', icon: 'star', kind: K.daily, time: min(5),
    title: { ps: 'درې ښې شېبې', ur: 'تین اچھے لمحے', en: 'Three good moments' },
    why: { ps: 'د کوچنیو ښو شیانو لیدل یوه درنه ورځ په نرمۍ سپکوي.', ur: 'چھوٹی اچھی چیزوں پر دھیان دینا بوجھل دن کو نرمی سے ہلکا کرتا ہے۔', en: 'Noticing small good things gently lifts a heavy day.' },
  },
  reachOut: {
    href: '/daily', icon: 'support', kind: K.daily, time: min(5),
    title: { ps: 'یو چا ته پیغام ولېږئ', ur: 'کسی ایک کو پیغام بھیجیں', en: 'Reach out to one person' },
    why: { ps: 'یو کوچنی پیغام د یوازېتوب احساس کمولی شي.', ur: 'ایک چھوٹا سا پیغام تنہائی کا احساس کم کر سکتا ہے۔', en: 'One small message can ease the feeling of being alone.' },
  },
  journal: {
    href: '/journal', icon: 'pen', kind: K.journal, time: min(5),
    title: { ps: 'په خپله شخصي ډایري کې یې ولیکئ', ur: 'اپنے ذاتی جرنل میں لکھیں', en: 'Write it in your private journal' },
    why: { ps: 'لیکل فکرونه له سر څخه کاغذ ته راوړي. یوازې ستاسو په ټیلیفون کې.', ur: 'لکھنا خیالات کو سر سے کاغذ پر لے آتا ہے۔ صرف آپ کے فون پر۔', en: 'Writing moves thoughts out of your head. It stays on your phone.' },
  },
  talk: {
    href: '/talk', icon: 'support', kind: K.talk,
    title: { ps: 'له یو چا سره خبرې وکړئ', ur: 'کسی سے بات کریں', en: 'Talk to someone' },
    why: { ps: 'هغه ځایونه او خلک چې نن ورسره خبرې کولی شئ.', ur: 'وہ جگہیں اور لوگ جن سے آپ آج بات کر سکتے ہیں۔', en: 'Places and people you can talk to today.' },
  },
  grief: {
    href: '/grief', icon: 'heart', kind: K.healing, time: min(10),
    title: { ps: 'د غم ملاتړ', ur: 'غم میں ساتھ', en: 'Grief support' },
    why: { ps: 'د یو چا له لاسه ورکولو وروسته نرمه لارښوونه.', ur: 'کسی کو کھونے کے بعد نرم رہنمائی۔', en: 'Gentle guidance for the weeks after a loss.' },
  },
  letters: {
    href: '/grief/letters', icon: 'mail', kind: K.healing, time: min(10),
    title: { ps: 'نه لېږل کېدونکی لیک ولیکئ', ur: 'ایک نہ بھیجا جانے والا خط لکھیں', en: 'Write a letter you never send' },
    why: { ps: 'هغه څه ووایاست چې ویلای مو نه شول. ستاسو په ټیلیفون کې پاتې کېږي.', ur: 'وہ کہیں جو کہہ نہ سکے۔ یہ آپ کے فون پر ہی رہتا ہے۔', en: 'Say what you never got to say. It stays on your phone.' },
  },
  letGo: {
    href: '/peaceful/let-go', icon: 'wind', kind: K.exercise, time: min(1),
    title: { ps: 'اندېښنه لرې ته پرېږدئ', ur: 'پریشانی کو دور جانے دیں', en: 'Let a worry drift away' },
    why: { ps: 'یوه دقیقه ځنډ د بوخت ذهن لپاره. هېڅ نه ساتل کېږي.', ur: 'مصروف ذہن کے لیے ایک منٹ کا وقفہ۔ کچھ محفوظ نہیں ہوتا۔', en: 'A one-minute pause for a busy mind. Nothing is saved.' },
  },
  women: {
    href: '/women', icon: 'flower', kind: K.help,
    title: { ps: 'د ښځو ښه والی', ur: 'خواتین کی فلاح', en: 'Women’s wellbeing' },
    why: { ps: 'باوري مرسته، د ژر وتلو تڼۍ سره.', ur: 'قابلِ اعتماد مدد، فوری باہر نکلنے کے بٹن کے ساتھ۔', en: 'Trusted help, with a quick-exit button.' },
  },
} satisfies Record<string, Remedy>;

/** An article from /learn as a remedy */
const art = (id: string, title: L, why: L): Remedy => ({ href: `/learn/${id}`, icon: 'book', kind: K.article, title, why });

export const FEELINGS: Feeling[] = [
  {
    id: 'anxious', icon: 'alert',
    label: { ps: 'اندېښمن یا وېرېدلی', ur: 'پریشان یا گھبراہٹ', en: 'Anxious or worried' },
    mild: R.breathing, strong: R.grounding,
    alts: [R.bubbles, art('naming-feelings', { ps: 'خپل احساسات نومول', ur: 'اپنے جذبات کو نام دینا', en: 'Naming your feelings' }, { ps: 'کله چې احساس نوم ولري، کمزوری کېږي.', ur: 'احساس کو نام دینے سے اس کی شدت کم ہوتی ہے۔', en: 'Naming a feeling makes it easier to handle.' })],
    words: ['anxi', 'worr', 'panic', 'nervous', 'scared', 'afraid', 'fear', 'ghabra', 'ghabrah', 'pareshan', 'preshan', 'dar lag', 'khauf', 'پریشان', 'گھبرا', 'ڈر لگ', 'خوف', 'بے چین', 'بےچین', 'اندېښن', 'وېره', 'ډار', 'ډېر ډار'],
  },
  {
    id: 'stressed', icon: 'clock',
    label: { ps: 'فشار، ډېر کارونه', ur: 'دباؤ، بہت کچھ کرنا ہے', en: 'Stressed, too much to do' },
    mild: R.bubbles, strong: R.muscle,
    alts: [R.sounds, art('everyday-stress', { ps: 'ورځنی فشار', ur: 'روزمرہ کا دباؤ', en: 'Everyday stress' }, { ps: 'فشار ولې راځي او څنګه یې کم کړو.', ur: 'دباؤ کیوں ہوتا ہے اور اسے کیسے کم کریں۔', en: 'Why stress builds up and how to ease it.' })],
    words: ['stress', 'tension', 'overwhelm', 'too much', 'tired', 'thak', 'dabao', 'dabaw', 'دباؤ', 'ٹینشن', 'تناؤ', 'تھک', 'فشار', 'ستړی', 'ستومان'],
  },
  {
    id: 'sad', icon: 'moon',
    label: { ps: 'خپه یا ستړی زړه', ur: 'اداس یا بجھا ہوا', en: 'Sad or low' },
    mild: R.threeGood, strong: R.thinking,
    alts: [R.journal, art('naming-feelings', { ps: 'خپل احساسات نومول', ur: 'اپنے جذبات کو نام دینا', en: 'Naming your feelings' }, { ps: 'کله چې احساس نوم ولري، کمزوری کېږي.', ur: 'احساس کو نام دینے سے اس کی شدت کم ہوتی ہے۔', en: 'Naming a feeling makes it easier to handle.' })],
    words: ['sad', 'low', 'down', 'depress', 'cry', 'hopeless', 'empty', 'udaas', 'udas', 'dukh', 'rona', 'ro raha', 'ro rahi', 'mayoos', 'mayus', 'اداس', 'دکھ', 'رونا', 'رو رہ', 'افسردہ', 'مایوس', 'خپه', 'خفه', 'ژاړ', 'ناهیلي'],
  },
  {
    id: 'angry', icon: 'sun',
    label: { ps: 'غوسه یا تنګ', ur: 'غصہ یا چڑچڑاپن', en: 'Angry or irritated' },
    mild: R.breathing, strong: R.muscle,
    alts: [art('emotional-regulation', { ps: 'د احساساتو کنټرول', ur: 'جذبات پر قابو', en: 'Handling strong emotions' }, { ps: 'د قوي احساساتو پر وخت ساده ګامونه.', ur: 'شدید جذبات کے وقت آسان قدم۔', en: 'Simple steps for moments of strong emotion.' }), R.focus],
    words: ['angry', 'anger', 'irritat', 'furious', 'mad at', 'ghussa', 'gussa', 'ghusa', 'chirchira', 'غصہ', 'غصّہ', 'چڑچڑ', 'غوسه', 'قهر', 'تنګ یم'],
  },
  {
    id: 'sleep', icon: 'moon',
    label: { ps: 'خوب نه راځي', ur: 'نیند نہیں آتی', en: 'Can’t sleep' },
    mild: R.sounds, strong: R.sounds,
    alts: [art('healthy-sleep', { ps: 'روغ خوب', ur: 'صحت مند نیند', en: 'Healthy sleep' }, { ps: 'د ښه خوب لپاره ساده عادتونه.', ur: 'اچھی نیند کے لیے آسان عادتیں۔', en: 'Simple habits for better sleep.' }), R.muscle],
    words: ['sleep', 'insomnia', 'awake', 'neend', 'nend', 'neind', 'so nahi', 'نیند', 'سو نہیں', 'خوب نه', 'خوب نشي', 'بې خوب'],
  },
  {
    id: 'lonely', icon: 'user',
    label: { ps: 'یوازې', ur: 'تنہا', en: 'Lonely' },
    mild: R.reachOut, strong: R.talk,
    alts: [R.journal, R.garden],
    words: ['lonely', 'alone', 'no one', 'nobody', 'akela', 'akeli', 'tanha', 'tanhai', 'koi nahi', 'اکیلا', 'اکیلی', 'تنہا', 'کوئی نہیں', 'یوازې', 'یواځې', 'تنها', 'هیڅوک'],
  },
  {
    id: 'grief', icon: 'heart',
    label: { ps: 'د یو چا له لاسه ورکول', ur: 'کسی کو کھونے کا غم', en: 'Grieving a loss' },
    mild: R.grief, strong: R.letters,
    alts: [art('understanding-grief', { ps: 'غم پېژندل', ur: 'غم کو سمجھنا', en: 'Understanding grief' }, { ps: 'غم هر چا ته بېل ښکاري. دا عادي دي.', ur: 'غم ہر کسی کے لیے الگ ہوتا ہے۔ یہ فطری ہے۔', en: 'Grief looks different for everyone. That is normal.' }), R.talk],
    words: ['grief', 'griev', 'died', 'passed away', 'death', 'funeral', 'lost my', 'wafat', 'intiqal', 'inteqal', 'maut', 'faut', 'وفات', 'انتقال', 'موت', 'فوت', 'مرگ', 'مړ شو', 'مړه شوه', 'جنازه', 'غم'],
  },
  {
    id: 'exams', icon: 'book',
    label: { ps: 'د ازموینې یا کار فشار', ur: 'امتحان یا کام کا دباؤ', en: 'Exam or work pressure' },
    mild: R.breathing, strong: R.thinking,
    alts: [art('exam-stress', { ps: 'د ازموینې فشار', ur: 'امتحان کا دباؤ', en: 'Exam stress' }, { ps: 'د ازموینو پر وخت د آرام پاتې کېدو لارې.', ur: 'امتحانات کے دوران پرسکون رہنے کے طریقے۔', en: 'Ways to stay calm through exams.' }), art('fear-of-failure', { ps: 'د ناکامۍ وېره', ur: 'ناکامی کا ڈر', en: 'Fear of failure' }, { ps: '"زه به ناکام شم" وېره ده، حقیقت نه.', ur: '"میں فیل ہو جاؤں گا" ایک ڈر ہے، حقیقت نہیں۔', en: '“I will fail” is a fear, not a fact.' })],
    words: ['exam', 'test', 'paper', 'result', 'study', 'job', 'work', 'boss', 'imtihan', 'imtehan', 'parcha', 'padhai', 'parhai', 'naukri', 'fail', 'امتحان', 'پرچہ', 'پرچے', 'پڑھائی', 'نوکری', 'فیل', 'ازموین', 'امتحانونه', 'دنده'],
  },
  {
    id: 'overthinking', icon: 'search',
    label: { ps: 'ډېر فکر کول', ur: 'حد سے زیادہ سوچنا', en: 'Overthinking' },
    mild: R.letGo, strong: R.grounding,
    alts: [R.focus, R.journal],
    words: ['overthink', 'thoughts', 'cant stop thinking', "can't stop thinking", 'mind racing', 'soch', 'sochta', 'sochti', 'khayal', 'khayalat', 'سوچ', 'سوچتا', 'سوچتی', 'خیالات', 'زیادہ سوچ', 'فکرونه', 'ډېر فکر'],
  },
  {
    id: 'family', icon: 'support',
    label: { ps: 'د کورنۍ ستونزې', ur: 'گھریلو مسائل', en: 'Family problems' },
    mild: art('family-communication', { ps: 'په کورنۍ کې خبرې', ur: 'گھر میں بات چیت', en: 'Talking within the family' }, { ps: 'پرته له جګړې د خپلې خبرې د اورولو ساده لارې.', ur: 'بغیر جھگڑے اپنی بات سنانے کے آسان طریقے۔', en: 'Simple ways to be heard without a fight.' }),
    strong: R.talk,
    alts: [R.women, R.breathing],
    words: ['family', 'parents', 'father', 'mother', 'husband', 'wife', 'in-laws', 'in laws', 'marriage', 'fight at home', 'ghar', 'gharwal', 'shohar', 'biwi', 'shadi', 'susral', 'sasural', 'ammi', 'abbu', 'گھر', 'گھر والے', 'شوہر', 'بیوی', 'شادی', 'سسرال', 'امی', 'ابو', 'کورنۍ', 'مېړه', 'ښځه', 'واده', 'خسر'],
  },
];

export const feelingById = (id: string) => FEELINGS.find((f) => f.id === id);

/** Feelings that always get the safety question before the remedy */
export const SAFETY_FEELINGS: FeelingId[] = ['sad', 'lonely', 'grief', 'family'];

export const needsSafetyQuestion = (f: FeelingId, level: Level) => level === 'very' || SAFETY_FEELINGS.includes(f);

export const LEVELS: { id: Level; label: L }[] = [
  { id: 'mild', label: { ps: 'لږ', ur: 'تھوڑا سا', en: 'A little' } },
  { id: 'strong', label: { ps: 'کافي زیات', ur: 'کافی زیادہ', en: 'Quite strong' } },
  { id: 'very', label: { ps: 'ډېر زیات، زغمل یې ګران دي', ur: 'بہت زیادہ، سنبھالنا مشکل ہے', en: 'Very strong, hard to cope' } },
];

/** Same wording as the question in /screening */
export const SAFETY_Q: L = {
  ps: 'په تېرو دوو اونیو کې، ایا داسې فکرونه درته راغلي چې مړ شئ نو ښه به وي، یا ځان ته زیان ورسوئ؟',
  ur: 'پچھلے دو ہفتوں میں، کیا آپ کو ایسے خیالات آئے کہ مر جانا بہتر ہے، یا خود کو نقصان پہنچائیں؟',
  en: 'In the last two weeks, have you had thoughts that you would be better off dead, or of hurting yourself?',
};

export function remedyFor(f: Feeling, level: Level): Remedy {
  return level === 'mild' ? f.mild : f.strong;
}

// ---- Free text ----

/** Words that mean the person may be at risk. Checked FIRST, always wins. */
export const CRISIS_WORDS: string[] = [
  // English
  'suicide', 'suicidal', 'kill myself', 'killing myself', 'end my life', 'end it all', 'want to die', 'wanna die', 'wish i was dead', 'wish i were dead',
  'better off dead', 'to die', 'dying', 'hurt myself', 'harm myself', 'self harm', 'self-harm', 'cut myself', 'no reason to live', "don't want to live", 'dont want to live',
  // Roman Urdu
  'khudkushi', 'khud kushi', 'khudkashi', 'khud kashi', 'marna chahta', 'marna chahti', 'mar jana chahta', 'mar jana chahti', 'mar jana', 'marna hai', 'mar jaun', 'mar jaon', 'mar jaoon',
  'jeena nahi chahta', 'jeena nahi chahti', 'jina nahi chahta', 'jina nahi chahti', 'zindagi khatam', 'khud ko maar', 'khud ko nuqsan', 'apne aap ko nuqsan',
  // Urdu
  'خودکشی', 'خود کشی', 'مرنا چاہت', 'مر جانا چاہت', 'مرجانا چاہت', 'مر جاؤں', 'جینا نہیں چاہت', 'زندگی ختم کر', 'خود کو مار', 'خود کو نقصان', 'اپنے آپ کو نقصان', 'اپنے آپ کو مار',
  // Pashto
  'ځان وژن', 'ځان ووژن', 'ځان مړ', 'خودکشي', 'مړ شم', 'مړ کېدل غواړم', 'مړ کیدل غواړم', 'ژوند نه غواړم', 'ځان ته زیان', 'ځان ته تاوان',
];

/** Lower-case and drop Arabic-script vowel marks and extra spaces, so typing variations still match. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u200C\u200D]/g, '')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/** True when `word` appears in `text` at the start of a word (so "low" does not match "slowly"). */
function startsWord(text: string, word: string): boolean {
  let i = text.indexOf(word);
  while (i !== -1) {
    if (i === 0 || !/[a-z\u0600-\u06FF]/.test(text[i - 1])) return true;
    i = text.indexOf(word, i + 1);
  }
  return false;
}

export type TextMatch =
  | { type: 'crisis' }
  | { type: 'feelings'; ids: FeelingId[] }
  | { type: 'none' };

/**
 * Reads a line the person typed. Crisis words win over everything.
 * Otherwise returns the feelings it mentions, most mentioned first.
 */
export function matchText(raw: string): TextMatch {
  const text = normalize(raw);
  if (!text) return { type: 'none' };
  if (CRISIS_WORDS.some((w) => text.includes(normalize(w)))) return { type: 'crisis' };
  const scored = FEELINGS
    .map((f) => ({ id: f.id, n: f.words.filter((w) => startsWord(text, normalize(w))).length }))
    .filter((s) => s.n > 0)
    .sort((a, b) => b.n - a.n);
  if (!scored.length) return { type: 'none' };
  return { type: 'feelings', ids: scored.slice(0, 3).map((s) => s.id) };
}
