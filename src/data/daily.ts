import type { L } from '@/lib/LanguageContext';

// "Five Minutes for Yourself": one small activity a day. These are everyday
// wellbeing habits, not treatment, and the text never promises a cure.
export type DailyActivity = { id: string; icon: string; title: L; how: L; why: L };

export const DAILY: DailyActivity[] = [
  {
    id: 'three-good', icon: 'sparkle',
    title: { ps: 'درې ښې شېبې', ur: 'تین اچھے لمحے', en: 'Three good moments' },
    how: { ps: 'د نن ورځې درې کوچنۍ ښې شېبې په یاد راوړئ یا یې ولیکئ. لکه یوه پیاله چای، د چا موسکا، یا یو کار چې بشپړ شو.', ur: 'آج کے تین چھوٹے اچھے لمحے یاد کریں یا لکھیں۔ جیسے ایک کپ چائے، کسی کی مسکراہٹ، یا کوئی کام جو مکمل ہوا۔', en: 'Recall or write down three small good moments from today, like a cup of tea, someone’s smile, or a task you finished.' },
    why: { ps: 'دا عادت ذهن ته وښيي چې په سختو ورځو کې هم کوچني ښه شیان شته. دا ستونزې نه لرې کوي، خو کولی شي یو څه آرامي راوړي.', ur: 'یہ عادت ذہن کو یاد دلاتی ہے کہ مشکل دنوں میں بھی چھوٹی اچھی چیزیں ہوتی ہیں۔ یہ مسائل ختم نہیں کرتی، لیکن کچھ سکون دے سکتی ہے۔', en: 'This habit helps the mind notice small good things, even on hard days. It does not remove problems, but it can bring some calm.' },
  },
  {
    id: 'walk', icon: 'path',
    title: { ps: 'لنډ ګرځېدل', ur: 'تھوڑی سی چہل قدمی', en: 'A short walk' },
    how: { ps: 'پنځه دقیقې ورو ورو وګرځئ: په کور کې، انګړ کې یا بهر. خپلو پښو او شاوخوا ته پام وکړئ.', ur: 'پانچ منٹ آہستہ چلیں: گھر میں، صحن میں یا باہر۔ اپنے قدموں اور اردگرد پر دھیان دیں۔', en: 'Walk slowly for five minutes: indoors, in the courtyard or outside. Notice your steps and your surroundings.' },
    why: { ps: 'حرکت بدن او ذهن ته یو څه تازه ساه ورکوي.', ur: 'حرکت جسم اور ذہن کو تازگی دیتی ہے۔', en: 'Gentle movement can refresh both body and mind.' },
  },
  {
    id: 'breathe', icon: 'wind',
    title: { ps: 'آرامه ساه', ur: 'آرام سے سانس', en: 'Comfortable breathing' },
    how: { ps: 'ورو ساه واخلئ، او تر اخیستلو یو څه اوږده یې پرېږدئ. هېڅکله ساه په زور مه ساتئ. دوه درې دقیقې.', ur: 'آہستہ سانس لیں، اور لینے سے تھوڑا لمبا چھوڑیں۔ کبھی زبردستی سانس نہ روکیں۔ دو تین منٹ۔', en: 'Breathe in slowly and breathe out a little longer than you breathed in. Never force a hold. Two or three minutes.' },
    why: { ps: 'ورو ساه اخیستل کولی شي بدن آرام کړي.', ur: 'آہستہ سانس لینا جسم کو پرسکون کر سکتا ہے۔', en: 'Slow breathing can help the body settle.' },
  },
  {
    id: 'worry', icon: 'pen',
    title: { ps: 'خپله اندېښنه ولیکئ', ur: 'اپنی فکر لکھ دیں', en: 'Write down a worry' },
    how: { ps: 'هغه څه چې تاسو یې اندېښمن کوي په څو کرښو کې ولیکئ. بیا ولیکئ: آیا نن پرې څه کولی شم؟', ur: 'جو بات آپ کو پریشان کر رہی ہے، چند سطروں میں لکھیں۔ پھر لکھیں: کیا میں آج اس کے بارے میں کچھ کر سکتا/سکتی ہوں؟', en: 'Write a few lines about what is worrying you. Then write: is there anything I can do about it today?' },
    why: { ps: 'لیکل کله کله فکرونه روښانه کوي او ذهن سپک کوي.', ur: 'لکھنے سے کبھی کبھی سوچ صاف ہو جاتی ہے اور ذہن ہلکا ہوتا ہے۔', en: 'Writing can sometimes make thoughts clearer and the mind lighter.' },
  },
  {
    id: 'reach-out', icon: 'support',
    title: { ps: 'له یو باوري کس سره اړیکه', ur: 'کسی قابلِ اعتماد سے رابطہ', en: 'Contact someone you trust' },
    how: { ps: 'یو ملګري، خپلوان یا ګاونډي ته زنګ ووهئ یا پیغام ولېږئ. یوازې روغبړ هم کافي دی.', ur: 'کسی دوست، رشتہ دار یا پڑوسی کو فون یا پیغام کریں۔ صرف حال احوال پوچھنا بھی کافی ہے۔', en: 'Call or message a friend, relative or neighbour. Just saying hello is enough.' },
    why: { ps: 'اړیکې موږ ته د یووالي احساس راکوي.', ur: 'رشتے ہمیں اکیلے پن سے بچاتے ہیں۔', en: 'Connection helps us feel less alone.' },
  },
  {
    id: 'outdoors', icon: 'mountain',
    title: { ps: 'لږ وخت بهر', ur: 'کچھ وقت باہر', en: 'Time outdoors' },
    how: { ps: 'پنځه دقیقې بهر یا کړکۍ ته نږدې کېنئ. اسمان، ونې یا مرغان وګورئ.', ur: 'پانچ منٹ باہر یا کھڑکی کے پاس بیٹھیں۔ آسمان، درخت یا پرندے دیکھیں۔', en: 'Sit outside or by a window for five minutes. Look at the sky, trees or birds.' },
    why: { ps: 'طبیعت ته کتل ډېری خلکو ته آرامي ورکوي.', ur: 'فطرت کو دیکھنا بہت سے لوگوں کو سکون دیتا ہے۔', en: 'Many people find that looking at nature is calming.' },
  },
  {
    id: 'screen-break', icon: 'eye',
    title: { ps: 'له ټولنیزو رسنیو وقفه', ur: 'سوشل میڈیا سے وقفہ', en: 'A social media break' },
    how: { ps: 'نن یو ساعت ټولنیزې رسنۍ مه ګورئ. د دې پر ځای یو بل کار وکړئ.', ur: 'آج ایک گھنٹہ سوشل میڈیا نہ دیکھیں۔ اس کی جگہ کوئی اور کام کریں۔', en: 'Stay off social media for one hour today. Do something else instead.' },
    why: { ps: 'وقفه ذهن ته د آرام وخت ورکوي.', ur: 'وقفہ ذہن کو آرام کا وقت دیتا ہے۔', en: 'A break gives your mind some rest.' },
  },
  {
    id: 'small-task', icon: 'clipboard',
    title: { ps: 'یو کوچنی کار', ur: 'ایک چھوٹا کام', en: 'One small task' },
    how: { ps: 'یو کوچنی کار وټاکئ چې پنځه دقیقې وخت نیسي او بشپړ یې کړئ. لکه میز پاکول یا یو پیغام ته ځواب.', ur: 'ایک چھوٹا کام چنیں جو پانچ منٹ لے اور اسے مکمل کریں۔ جیسے میز صاف کرنا یا کسی پیغام کا جواب۔', en: 'Pick one small task that takes five minutes and finish it, like tidying a shelf or answering a message.' },
    why: { ps: 'کوچنۍ بریا د پرمختګ احساس راکوي.', ur: 'چھوٹی کامیابی آگے بڑھنے کا احساس دیتی ہے۔', en: 'A small win can give a sense of progress.' },
  },
  {
    id: 'nature-sound', icon: 'music',
    title: { ps: 'د طبیعت غږ', ur: 'فطرت کی آواز', en: 'Listen to a nature sound' },
    how: { ps: 'په پرسکونه شېبو کې د باران یا سیند غږ پیل کړئ او پنځه دقیقې یې واورئ.', ur: 'پرسکون لمحات میں بارش یا دریا کی آواز چلائیں اور پانچ منٹ سنیں۔', en: 'Open Peaceful Moments, play rain or river sounds and listen for five minutes.' },
    why: { ps: 'آرام غږونه کولی شي د ارام لپاره یو چاپېریال جوړ کړي.', ur: 'پرسکون آوازیں آرام کا ماحول بنا سکتی ہیں۔', en: 'Calm sounds can create a restful moment.' },
  },
  {
    id: 'goal', icon: 'flower',
    title: { ps: 'یوه هیله ولیکئ', ur: 'ایک خواہش لکھیں', en: 'Write one thing you want to do' },
    how: { ps: 'یو شی ولیکئ چې غواړئ په دې اونۍ کې یې وکړئ. یو کوچنی لومړی ګام هم ولیکئ.', ur: 'ایک چیز لکھیں جو آپ اس ہفتے کرنا چاہتے ہیں۔ ایک چھوٹا پہلا قدم بھی لکھیں۔', en: 'Write one thing you would like to do this week, and one small first step.' },
    why: { ps: 'یو روښانه ګام هیلې ته نږدې کوي.', ur: 'ایک واضح قدم خواہش کو قریب لاتا ہے۔', en: 'A clear first step makes a goal feel closer.' },
  },
  {
    id: 'water', icon: 'sun',
    title: { ps: 'اوبه او آرام', ur: 'پانی اور آرام', en: 'Water and a pause' },
    how: { ps: 'یو ګیلاس اوبه وڅښئ، کېنئ او دوه دقیقې هېڅ مه کوئ.', ur: 'ایک گلاس پانی پئیں، بیٹھیں اور دو منٹ کچھ نہ کریں۔', en: 'Drink a glass of water, sit down and do nothing for two minutes.' },
    why: { ps: 'کوچنۍ وقفې ورځ سپکه کوي.', ur: 'چھوٹے وقفے دن کو ہلکا کرتے ہیں۔', en: 'Small pauses make a busy day lighter.' },
  },
  {
    id: 'kindness', icon: 'heart',
    title: { ps: 'یو مهربان کار', ur: 'ایک مہربانی', en: 'One act of kindness' },
    how: { ps: 'نن د چا لپاره یو کوچنی مهربان کار وکړئ، یا له ځان سره په مهربانۍ خبرې وکړئ.', ur: 'آج کسی کے لیے ایک چھوٹی سی مہربانی کریں، یا خود سے نرمی سے بات کریں۔', en: 'Do one small kind thing for someone today, or speak kindly to yourself.' },
    why: { ps: 'مهرباني هم ورکوونکي او هم اخیستونکي ته ښه احساس ورکوي.', ur: 'مہربانی دینے والے اور لینے والے دونوں کو اچھا محسوس کراتی ہے۔', en: 'Kindness often feels good for both the giver and the receiver.' },
  },
];

export function dailyFor(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0).getTime();
  const day = Math.floor((date.getTime() - start) / 86400000);
  return DAILY[day % DAILY.length];
}
