import type { L } from '@/lib/LanguageContext';

// Library topics that rotate on the home page, one per day.
export const FEATURED_TOPICS: { id: string; title: L; desc: L }[] = [
  { id: 'depression', title: { ps: 'خفګان او ناهیلي', ur: 'اداسی اور ناامیدی', en: 'Sadness & feeling low' }, desc: { ps: 'کله چې خفګان اوږد شي، څه وکړو؟', ur: 'جب اداسی لمبی ہو جائے تو کیا کریں؟', en: 'What to do when sadness lasts a long time' } },
  { id: 'anxiety', title: { ps: 'اندېښنه او وېره', ur: 'پریشانی اور ڈر', en: 'Worry & fear' }, desc: { ps: 'د اندېښنې نښې او د آرامۍ لارې', ur: 'پریشانی کی نشانیاں اور سکون کے طریقے', en: 'Signs of worry and ways to calm down' } },
  { id: 'sleep', title: { ps: 'خوب', ur: 'نیند', en: 'Sleep' }, desc: { ps: 'د ښه خوب لپاره ساده عادتونه', ur: 'اچھی نیند کے لیے آسان عادتیں', en: 'Simple habits for better sleep' } },
  { id: 'ptsd', title: { ps: 'د بدې پېښې وروسته', ur: 'برے واقعے کے بعد', en: 'After a bad experience' }, desc: { ps: 'کله چې یوه بده پېښه بیا بیا یادېږي', ur: 'جب کوئی برا واقعہ بار بار یاد آئے', en: 'When a bad memory keeps coming back' } },
  { id: 'anger', title: { ps: 'غوسه', ur: 'غصہ', en: 'Anger' }, desc: { ps: 'غوسه پېژندل او کنټرولول', ur: 'غصے کو سمجھنا اور قابو کرنا', en: 'Understanding and handling anger' } },
  { id: 'stigma', title: { ps: 'شرم او بدنامي', ur: 'شرم اور بدنامی', en: 'Shame & stigma' }, desc: { ps: 'مرسته غوښتل کمزوري نه ده', ur: 'مدد مانگنا کمزوری نہیں', en: 'Asking for help is not weakness' } },
];
