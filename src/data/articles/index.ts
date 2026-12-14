import type { L } from '@/lib/LanguageContext';
import type { Article, ArticleCategory } from './types';
import { WOMEN } from './women';
import { YOUTH } from './youth';
import { KP } from './kp';
import { LIBRARY } from './library';

export * from './types';

export const ARTICLES: Article[] = [...WOMEN, ...YOUTH, ...KP, ...LIBRARY];

export const articleById = (id: string) => ARTICLES.find((a) => a.id === id);
export const articlesIn = (cat: ArticleCategory) => ARTICLES.filter((a) => a.cat === cat);

/** Where an article "lives", so the back arrow returns there. */
export const CATEGORY_HOME: Partial<Record<ArticleCategory, string>> = {
  women: '/women', youth: '/youth', kp: '/kp',
};

export const CATEGORY_NAMES: Record<ArticleCategory, L> = {
  women: { ps: 'د ښځو ښه والی', ur: 'خواتین کی فلاح', en: 'Women’s wellbeing' },
  youth: { ps: 'ځوانان', ur: 'نوجوان', en: 'Youth' },
  kp: { ps: 'خیبر پښتونخوا', ur: 'خیبر پختونخوا', en: 'Khyber Pakhtunkhwa' },
  anxiety: { ps: 'اندېښنه', ur: 'پریشانی', en: 'Anxiety' },
  depression: { ps: 'خفګان', ur: 'ڈپریشن', en: 'Depression' },
  stress: { ps: 'فشار', ur: 'دباؤ', en: 'Stress' },
  grief: { ps: 'غم', ur: 'غم', en: 'Grief' },
  trauma: { ps: 'ټکان', ur: 'صدمہ', en: 'Trauma' },
  sleep: { ps: 'خوب', ur: 'نیند', en: 'Sleep' },
  emotional: { ps: 'احساسات', ur: 'جذبات', en: 'Emotions' },
  family: { ps: 'کورنۍ', ur: 'خاندان', en: 'Family' },
  parenting: { ps: 'د ماشومانو روزنه', ur: 'بچوں کی پرورش', en: 'Parenting' },
  substance: { ps: 'نشه', ur: 'نشہ', en: 'Substance use' },
  'seek-help': { ps: 'کله مرسته وغواړو', ur: 'مدد کب لیں', en: 'When to seek help' },
};
