import type { TileItem } from '@/components/SectionTile';

// The six main sections of ZehniSakoon, and what sits inside each one.
// Add a page here and it appears on the home page and in its section hub.

export const SECTIONS: (TileItem & { id: string })[] = [
  {
    id: 'support', href: '/support', icon: 'support',
    title: { ps: 'مرسته ترلاسه کړئ', ur: 'مدد حاصل کریں', en: 'Get Help' },
    desc: { ps: 'خپل حال وګورئ، ماهر یا خدمتونه ومومئ', ur: 'اپنا حال جانیں، ماہر یا سروسز تلاش کریں', en: 'Check in, find experts and services' },
  },
  {
    id: 'games', href: '/games', icon: 'puzzle',
    title: { ps: 'ذهني لوبې', ur: 'ذہنی کھیل', en: 'Mind Games' },
    desc: { ps: 'آرامې لوبې او ستاسو باغ', ur: 'پرسکون گیمز اور آپ کا باغ', en: 'Calm games and your garden' },
  },
  {
    id: 'wellness', href: '/wellness', icon: 'sun',
    title: { ps: 'ورځنۍ ښه والی', ur: 'روزانہ تندرستی', en: 'Daily Wellness' },
    desc: { ps: 'نن پنځه دقیقې، مزاج، آرام', ur: 'آج کے پانچ منٹ، موڈ، سکون', en: 'Five minutes, mood, calm' },
  },
  {
    id: 'learn', href: '/learn', icon: 'book',
    title: { ps: 'زده کړه او پوهه', ur: 'سیکھیں اور سمجھیں', en: 'Learn & Understand' },
    desc: { ps: 'په ساده ژبه د ذهني روغتیا معلومات', ur: 'آسان زبان میں ذہنی صحت کی معلومات', en: 'Mental health explained simply' },
  },
  {
    id: 'healing', href: '/healing', icon: 'path',
    title: { ps: 'د رغېدو سفر', ur: 'شفا کا سفر', en: 'Healing Journey' },
    desc: { ps: 'غم، ډایري او لیکونه', ur: 'غم، جرنل اور خطوط', en: 'Grief, journal and letters' },
  },
  {
    id: 'crisis', href: '/crisis', icon: 'phone', tone: 'emergency',
    title: { ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Emergency Help' },
    desc: { ps: 'اوس مرسته ته اړتیا ده؟ دلته زنګ ووهئ', ur: 'ابھی مدد چاہیے؟ یہاں کال کریں', en: 'Need help now? Call from here' },
  },
];

export const HUBS: Record<string, TileItem[]> = {
  support: [
    {
      href: '/talk', icon: 'heart',
      title: { ps: 'موږ ستاسو سره یو', ur: 'ہم آپ کے ساتھ ہیں', en: 'We Are With You' },
      desc: { ps: 'ډایري، اورېدونکي او ماهران', ur: 'جرنل، سننے والے اور ماہرین', en: 'Journal, listeners and professionals' },
    },
    {
      href: '/screening', icon: 'clipboard',
      title: { ps: 'خپل حال وګورئ', ur: 'اپنا حال جانیں', en: 'Check how you feel' },
      desc: { ps: 'لنډې پوښتنې. دا تشخیص نه دی.', ur: 'چند سوالات۔ یہ تشخیص نہیں ہے۔', en: 'A few questions. This is not a diagnosis.' },
    },
    {
      href: '/women', icon: 'flower',
      title: { ps: 'د ښځو ښه والی', ur: 'خواتین کی فلاح', en: 'Women’s Wellbeing' },
      desc: { ps: 'باوري مرسته او د ژر وتلو تڼۍ', ur: 'قابلِ اعتماد مدد اور فوری باہر نکلنے کا بٹن', en: 'Trusted help, with a quick-exit button' },
    },
    {
      href: '/youth', icon: 'sparkle',
      title: { ps: 'د ځوانانو ښه والی', ur: 'نوجوانوں کی فلاح', en: 'Youth Wellbeing' },
      desc: { ps: 'ازموینې، مسلک، ټولنیزې رسنۍ', ur: 'امتحانات، کیریئر، سوشل میڈیا', en: 'Exams, careers, social media' },
    },
    {
      href: '/kp', icon: 'mountain',
      title: { ps: 'د خیبر پښتونخوا ملاتړ', ur: 'خیبر پختونخوا کے لیے مدد', en: 'Support for KP' },
      desc: { ps: 'کلی، سېلاب، بې ځایه کېدل، له لاسه ورکول', ur: 'دیہات، سیلاب، نقل مکانی، نقصان', en: 'Rural life, floods, displacement, loss' },
    },
    {
      href: '/directory', icon: 'map',
      title: { ps: 'د ولسوالۍ خدمتونه', ur: 'ضلعی سروسز', en: 'Services by district' },
      desc: { ps: 'یوازې تصدیق شوي روغتونونه', ur: 'صرف تصدیق شدہ ہسپتال', en: 'Verified hospitals only' },
    },
    {
      href: '/professional', icon: 'user',
      title: { ps: 'مسلکي مرسته', ur: 'پیشہ ورانہ مدد', en: 'Professional help' },
      desc: { ps: 'له ماهر سره اړیکه (جوړېږي)', ur: 'ماہر سے رابطہ (زیرِ تیاری)', en: 'Connecting with experts (in development)' },
    },
    {
      href: '/assistant', icon: 'sparkle', tone: 'soon',
      badge: { ps: 'فعال نه دی', ur: 'فعال نہیں', en: 'Not active' },
      title: { ps: 'AI مرستندوی', ur: 'AI معاون', en: 'AI assistant' },
      desc: { ps: 'ولې لا فعال نه دی، او کوم قواعد به ومني', ur: 'یہ ابھی کیوں فعال نہیں، اور کن اصولوں پر چلے گا', en: 'Why it is not active yet, and the rules it will follow' },
    },
    {
      href: '/crisis', icon: 'phone', tone: 'emergency',
      title: { ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Emergency help' },
      desc: { ps: 'تصدیق شوي شمېرې', ur: 'تصدیق شدہ نمبر', en: 'Checked helpline numbers' },
    },
  ],
  wellness: [
    {
      href: '/daily', icon: 'sun',
      title: { ps: 'نن پنځه دقیقې', ur: 'آج کے پانچ منٹ', en: 'Five Minutes for Yourself' },
      desc: { ps: 'هره ورځ یو کوچنی ښه کار', ur: 'ہر روز ایک چھوٹی اچھی سرگرمی', en: 'One small helpful activity each day' },
    },
    {
      href: '/peaceful', icon: 'music',
      title: { ps: 'پرسکونه شېبې', ur: 'پرسکون لمحات', en: 'Peaceful Moments' },
      desc: { ps: 'د طبیعت غږونه او لارښود آرام', ur: 'فطرت کی آوازیں اور رہنمائی والا آرام', en: 'Nature sounds and guided relaxation' },
    },
    {
      href: '/peaceful/let-go', icon: 'star',
      title: { ps: 'اندېښنه لرې ته پرېږدئ', ur: 'پریشانی کو دور جانے دیں', en: 'Let a worry drift away' },
      desc: { ps: 'د فشار لپاره یوه دقیقه', ur: 'دباؤ کے لیے ایک منٹ کا وقفہ', en: 'A one-minute pause for stress' },
    },
    {
      href: '/exercises', icon: 'wind',
      title: { ps: 'د سکون تمرینونه', ur: 'سکون کی مشقیں', en: 'Calming exercises' },
      desc: { ps: 'ساه، ۵-۴-۳-۲-۱، د بدن آرام، فکرونه', ur: 'سانس، ۵-۴-۳-۲-۱، جسم کا آرام، سوچ', en: 'Breathing, 5-4-3-2-1, body relaxation, thoughts' },
    },
    {
      href: '/mood', icon: 'chart',
      title: { ps: 'د مزاج ډشبورډ', ur: 'موڈ ڈیش بورڈ', en: 'Wellbeing dashboard' },
      desc: { ps: 'مزاج، خوب او فعالیتونه', ur: 'موڈ، نیند اور سرگرمیاں', en: 'Mood, sleep and activities over time' },
    },
  ],
  learn: [
    {
      href: '/learn/topics', icon: 'book',
      title: { ps: 'ټول موضوعات', ur: 'تمام موضوعات', en: 'All topics' },
      desc: { ps: 'فشار، کورنۍ، ماشومان، نشه، ټکان او نور، د اورېدو امکان سره', ur: 'دباؤ، خاندان، بچے، نشہ، صدمہ اور مزید، سننے کی سہولت کے ساتھ', en: 'Stress, family, parenting, substances, trauma and more, with listen-aloud' },
    },
    {
      href: '/library', icon: 'book',
      title: { ps: 'کتابتون', ur: 'لائبریری', en: 'Library' },
      desc: { ps: 'خفګان، اندېښنه، خوب، غوسه او نور', ur: 'اداسی، پریشانی، نیند، غصہ اور مزید', en: 'Sadness, worry, sleep, anger and more' },
    },
    {
      href: '/library/research', icon: 'search',
      title: { ps: 'څېړنه', ur: 'تحقیق', en: 'Research' },
      desc: { ps: 'هغه څېړنې چې دا ایپ پرې ولاړ دی', ur: 'وہ تحقیق جس پر یہ ایپ بنی ہے', en: 'The research this app is built on' },
    },
    {
      href: '/screening', icon: 'clipboard',
      title: { ps: 'خپل حال وګورئ', ur: 'اپنا حال جانیں', en: 'Check how you feel' },
      desc: { ps: 'لنډې پوښتنې', ur: 'چند سوالات', en: 'A few short questions' },
    },
  ],
  games: [
    { href: '/games/breathing', icon: 'wind', title: { ps: 'د ساه پوکاڼي', ur: 'سانس کے بلبلے', en: 'Breathing Bubbles' }, desc: { ps: '۲، ۳ یا ۵ دقیقې آرامه ساه', ur: '۲، ۳ یا ۵ منٹ آرام سے سانس', en: '2, 3 or 5 minutes of easy breathing' } },
    { href: '/games/focus', icon: 'eye', title: { ps: 'د پاملرنې ننګونه', ur: 'توجہ کا چیلنج', en: 'Focus Challenge' }, desc: { ps: 'توپیرونه، شیان او رنګونه ومومئ', ur: 'فرق، چیزیں اور رنگ تلاش کریں', en: 'Spot differences, find objects, odd colour out' } },
    { href: '/games/puzzle', icon: 'grid', title: { ps: 'آرامه پزل', ur: 'پرسکون پزل', en: 'Peaceful Puzzle' }, desc: { ps: 'د KP منظرې: سوات، کاغان، کوهاټ', ur: 'کے پی کے مناظر: سوات، کاغان، کوہاٹ', en: 'KP landscapes: Swat, Kaghan, Kohat' } },
    { href: '/games/memory', icon: 'flower', title: { ps: 'د حافظې جوړې', ur: 'یادداشت کے جوڑے', en: 'Memory Match' }, desc: { ps: 'ګلونه، څاروي، کلتور. هېڅ ساعت نشته', ur: 'پھول، جانور، ثقافت۔ کوئی گھڑی نہیں', en: 'Flowers, animals, culture. No timer' } },
    { href: '/games/garden', icon: 'sprout', title: { ps: 'خپل باغ وروزئ', ur: 'اپنا باغ اگائیں', en: 'Grow Your Garden' }, desc: { ps: 'هر ښه کار ستاسو باغ ته اوبه ورکوي', ur: 'ہر اچھا کام آپ کے باغ کو پانی دیتا ہے', en: 'Every helpful activity waters your garden' } },
  ],
  healing: [
    { href: '/grief', icon: 'heart', title: { ps: 'غم او رغېدل', ur: 'غم، جدائی اور زندگی', en: 'Grief & Healing' }, desc: { ps: 'د ګران کس له لاسه ورکولو وروسته', ur: 'کسی پیارے کو کھونے کے بعد', en: 'After losing someone dear' } },
    { href: '/grief/letters', icon: 'mail', title: { ps: 'هغه لیکونه چې ما ونه لېږل', ur: 'وہ خط جو میں نے نہیں بھیجے', en: 'Letters I Never Sent' }, desc: { ps: 'بشپړ شخصي لیکنه', ur: 'مکمل نجی تحریر', en: 'Completely private writing' } },
    { href: '/journal', icon: 'pen', title: { ps: 'شخصي ډایري', ur: 'ذاتی جرنل', en: 'Private journal' }, desc: { ps: 'خپل فکرونه په امن ولیکئ', ur: 'اپنے خیالات محفوظ طریقے سے لکھیں', en: 'Write your thoughts safely' } },
  ],
};
