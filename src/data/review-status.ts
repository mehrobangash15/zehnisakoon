import type { L } from '@/lib/LanguageContext';

// Clinical and language review status for content in the app.
// ONE place to record reviews. When a qualified professional reviews a part
// of the app, set its status to 'reviewed' and fill in `reviewer` (name and
// qualification, with their permission) and `date`. Until then the app shows
// a visible "review pending" notice. Never mark something reviewed that has
// not been reviewed.

export type ReviewState = 'pending' | 'in-review' | 'reviewed';

export type ReviewRecord = {
  status: ReviewState;
  /** Who reviewed it, e.g. "Dr A. B., Consultant Psychiatrist" (only with permission) */
  reviewer?: string;
  /** YYYY-MM-DD */
  date?: string;
  /** What is still needed */
  needs: L;
};

export const REVIEW: Record<'screening' | 'articles' | 'exercises' | 'translations' | 'crisis', ReviewRecord> = {
  screening: {
    status: 'pending',
    needs: {
      ps: 'د کلینیکي ماهر کتنه. که موخه د خفګان یا اندېښنې اندازه کول وي، باید یوه تاییدشوې وسیله (لکه PHQ-9 یا GAD-7) د هغې په اصلي متن او نمرو سره، او په پښتو او اردو کې د تاییدشوې ژباړې سره وکارول شي.',
      ur: 'کلینیکل ماہر کا جائزہ۔ اگر مقصد ڈپریشن یا پریشانی کی پیمائش ہے تو کوئی تصدیق شدہ پیمانہ (جیسے PHQ-9 یا GAD-7) اس کے اصل الفاظ اور اسکورنگ کے ساتھ، اور اردو اور پشتو کے تصدیق شدہ ترجمے کے ساتھ استعمال کیا جائے۔',
      en: 'Review by a clinician. If the aim is to measure depression or anxiety, a validated instrument (such as the PHQ-9 or GAD-7) should be used with its original wording and scoring, and validated Urdu and Pashto translations.',
    },
  },
  articles: {
    status: 'pending',
    needs: {
      ps: 'د رواني ډاکټر یا کلینیکي سایکالوجسټ کتنه، او د پښتو او اردو اصلي ویونکو کتنه.',
      ur: 'سائیکاٹرسٹ یا کلینیکل سائیکالوجسٹ کا جائزہ، اور اردو اور پشتو کے مقامی بولنے والوں کا جائزہ۔',
      en: 'Review by a psychiatrist or clinical psychologist, and by native Urdu and Pashto speakers.',
    },
  },
  exercises: {
    status: 'pending',
    needs: {
      ps: 'د کلینیکي ماهر کتنه او د ژباړې کتنه.',
      ur: 'کلینیکل ماہر کا جائزہ اور ترجمے کا جائزہ۔',
      en: 'Clinician review and translation review.',
    },
  },
  translations: {
    status: 'pending',
    needs: {
      ps: 'ټول پښتو او اردو متن، په ځانګړې توګه د بحران او ځان ارزونې برخې، باید د اصلي ویونکو او د ذهني روغتیا ماهرانو له خوا وکتل شي. اوسنۍ ژباړې وروستۍ کلینیکي ژبه نه ده.',
      ur: 'تمام اردو اور پشتو متن، خاص طور پر بحران اور خود جائزے کے حصے، مقامی بولنے والوں اور ذہنی صحت کے ماہرین سے جانچے جائیں۔ موجودہ ترجمہ حتمی کلینیکل زبان نہیں ہے۔',
      en: 'All Urdu and Pashto text, especially the crisis and self-check sections, needs review by native speakers and mental-health professionals. The current translations are not final clinical wording.',
    },
  },
  crisis: {
    status: 'pending',
    needs: {
      ps: 'د بحران لارښوونې د کلینیکي ماهر کتنه؛ د هرې شمېرې بیا تصدیق د ادارې سره په مستقیم زنګ.',
      ur: 'بحران کی رہنمائی کا کلینیکل جائزہ؛ ہر نمبر کی ادارے کو براہِ راست کال کر کے دوبارہ تصدیق۔',
      en: 'Clinical review of the crisis guidance; re-confirming each number by calling the organisation directly.',
    },
  },
};

export const REVIEW_LABEL: Record<ReviewState, L> = {
  pending: { ps: 'کلینیکي کتنه پاتې ده', ur: 'کلینیکل جائزہ باقی ہے', en: 'Clinical review pending' },
  'in-review': { ps: 'کتنه روانه ده', ur: 'جائزہ جاری ہے', en: 'Review in progress' },
  reviewed: { ps: 'د ماهر له خوا کتل شوی', ur: 'ماہر سے جانچا گیا', en: 'Clinically reviewed' },
};
