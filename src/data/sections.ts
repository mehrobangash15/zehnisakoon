import type { TileItem } from '@/components/SectionTile';

// The six main sections of ZehniSakoon, and what sits inside each one.
// Add a page here and it appears on the home page and in its section hub.

export const SECTIONS: (TileItem & { id: string })[] = [
  {
    id: 'support', href: '/support', icon: 'support',
    title: { ps: 'مرسته ترلاسه کړئ', ur: 'مدد حاصل کریں', en: 'Get Support' },
    desc: { ps: 'خپل حال وګورئ، ماهر یا خدمتونه ومومئ', ur: 'اپنا حال جانیں، ماہر یا سروسز تلاش کریں', en: 'Check in, find experts and services' },
  },
  {
    id: 'wellness', href: '/wellness', icon: 'sun',
    title: { ps: 'ورځنۍ ښه والی', ur: 'روزانہ تندرستی', en: 'Daily Wellness' },
    desc: { ps: 'آرام تمرینونه او د مزاج یادښت', ur: 'پرسکون مشقیں اور موڈ ڈائری', en: 'Calming exercises and mood diary' },
  },
  {
    id: 'learn', href: '/learn', icon: 'book',
    title: { ps: 'زده کړه او پوهه', ur: 'سیکھیں اور سمجھیں', en: 'Learn & Understand' },
    desc: { ps: 'په ساده ژبه د ذهني روغتیا معلومات', ur: 'آسان زبان میں ذہنی صحت کی معلومات', en: 'Mental health explained simply' },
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
      href: '/screening', icon: 'clipboard',
      title: { ps: 'خپل حال وګورئ', ur: 'اپنا حال جانیں', en: 'Check how you feel' },
      desc: { ps: 'لنډې پوښتنې. دا تشخیص نه دی.', ur: 'چند سوالات۔ یہ تشخیص نہیں ہے۔', en: 'A few questions. This is not a diagnosis.' },
    },
    {
      href: '/professional', icon: 'user',
      title: { ps: 'مسلکي مرسته', ur: 'پیشہ ورانہ مدد', en: 'Professional help' },
      desc: { ps: 'له ماهر سره اړیکه (جوړېږي)', ur: 'ماہر سے رابطہ (زیرِ تیاری)', en: 'Connecting with experts (in development)' },
    },
    {
      href: '/crisis', icon: 'phone', tone: 'emergency',
      title: { ps: 'بیړنۍ مرسته', ur: 'ہنگامی مدد', en: 'Emergency help' },
      desc: { ps: 'تصدیق شوي شمېرې', ur: 'تصدیق شدہ نمبر', en: 'Checked helpline numbers' },
    },
  ],
  wellness: [
    {
      href: '/exercises', icon: 'wind',
      title: { ps: 'د سکون تمرینونه', ur: 'سکون کی مشقیں', en: 'Calming exercises' },
      desc: { ps: 'ساه، ۵-۴-۳-۲-۱، د بدن آرام، فکرونه', ur: 'سانس، ۵-۴-۳-۲-۱، جسم کا آرام، سوچ', en: 'Breathing, 5-4-3-2-1, body relaxation, thoughts' },
    },
    {
      href: '/mood', icon: 'chart',
      title: { ps: 'د مزاج یادښت', ur: 'موڈ ڈائری', en: 'Mood diary' },
      desc: { ps: 'خپل احساسات ولیکئ او بدلون یې وګورئ', ur: 'اپنے احساسات لکھیں اور تبدیلی دیکھیں', en: 'Note how you feel and see patterns' },
    },
  ],
  learn: [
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
};
