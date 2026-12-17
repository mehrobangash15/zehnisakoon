import type { L } from '@/lib/LanguageContext';

// Clinical and language review status for content in the app.
// ONE place to record reviews. The five stages, in order:
//   draft              written, not yet checked
//   editorial          checked for plain language, stigma, blame and
//                      unsupported claims (NOT a clinical review)
//   awaiting-clinical  sent to a qualified clinician, answer not back yet
//   clinically-reviewed  a qualified clinician reviewed it and asked changes were made
//   approved           clinically reviewed AND approved for publication
// When a qualified professional reviews a part of the app, move it forward
// and fill in `reviewer` (name and qualification, with their permission) and
// `date`. Until 'clinically-reviewed', the app shows a visible "clinical
// review pending" notice. Never move something forward that has not happened.

export type ReviewState = 'draft' | 'editorial' | 'awaiting-clinical' | 'clinically-reviewed' | 'approved';

/** The stages in order, for progress displays */
export const REVIEW_STAGES: ReviewState[] = ['draft', 'editorial', 'awaiting-clinical', 'clinically-reviewed', 'approved'];

/** True once a qualified clinician has reviewed the content */
export const isClinicallyReviewed = (s: ReviewState) => s === 'clinically-reviewed' || s === 'approved';

export type ReviewRecord = {
  status: ReviewState;
  /** Who reviewed it, e.g. "Dr A. B., Consultant Psychiatrist" (only with permission) */
  reviewer?: string;
  /** YYYY-MM-DD */
  date?: string;
  /** Who did the editorial check, if done (e.g. "Project developer, AI-assisted") */
  editorialBy?: string;
  /** What is still needed */
  needs: L;
};

export const REVIEW: Record<'screening' | 'articles' | 'exercises' | 'translations' | 'crisis', ReviewRecord> = {
  screening: {
    status: 'editorial', editorialBy: 'Project developer with AI assistance, 2026-12-17',
    needs: {
      ps: 'د کلینیکي ماهر کتنه. که موخه د خفګان یا اندېښنې اندازه کول وي، باید یوه تاییدشوې وسیله (لکه PHQ-9 یا GAD-7) د هغې په اصلي متن او نمرو سره، او په پښتو او اردو کې د تاییدشوې ژباړې سره وکارول شي.',
      ur: 'کلینیکل ماہر کا جائزہ۔ اگر مقصد ڈپریشن یا پریشانی کی پیمائش ہے تو کوئی تصدیق شدہ پیمانہ (جیسے PHQ-9 یا GAD-7) اس کے اصل الفاظ اور اسکورنگ کے ساتھ، اور اردو اور پشتو کے تصدیق شدہ ترجمے کے ساتھ استعمال کیا جائے۔',
      en: 'Review by a clinician. If the aim is to measure depression or anxiety, a validated instrument (such as the PHQ-9 or GAD-7) should be used with its original wording and scoring, and validated Urdu and Pashto translations.',
    },
  },
  articles: {
    status: 'editorial', editorialBy: 'Project developer with AI assistance, 2026-12-17',
    needs: {
      ps: 'د رواني ډاکټر یا کلینیکي سایکالوجسټ کتنه، او د پښتو او اردو اصلي ویونکو کتنه.',
      ur: 'سائیکاٹرسٹ یا کلینیکل سائیکالوجسٹ کا جائزہ، اور اردو اور پشتو کے مقامی بولنے والوں کا جائزہ۔',
      en: 'Review by a psychiatrist or clinical psychologist, and by native Urdu and Pashto speakers.',
    },
  },
  exercises: {
    status: 'editorial', editorialBy: 'Project developer with AI assistance, 2026-12-17',
    needs: {
      ps: 'د کلینیکي ماهر کتنه او د ژباړې کتنه.',
      ur: 'کلینیکل ماہر کا جائزہ اور ترجمے کا جائزہ۔',
      en: 'Clinician review and translation review.',
    },
  },
  translations: {
    status: 'draft',
    needs: {
      ps: 'ټول پښتو او اردو متن، په ځانګړې توګه د بحران او ځان ارزونې برخې، باید د اصلي ویونکو او د ذهني روغتیا ماهرانو له خوا وکتل شي. اوسنۍ ژباړې وروستۍ کلینیکي ژبه نه ده.',
      ur: 'تمام اردو اور پشتو متن، خاص طور پر بحران اور خود جائزے کے حصے، مقامی بولنے والوں اور ذہنی صحت کے ماہرین سے جانچے جائیں۔ موجودہ ترجمہ حتمی کلینیکل زبان نہیں ہے۔',
      en: 'All Urdu and Pashto text, especially the crisis and self-check sections, needs review by native speakers and mental-health professionals. The current translations are not final clinical wording.',
    },
  },
  crisis: {
    status: 'editorial', editorialBy: 'Project developer with AI assistance, 2026-12-17',
    needs: {
      ps: 'د بحران لارښوونې د کلینیکي ماهر کتنه؛ د هرې شمېرې بیا تصدیق د ادارې سره په مستقیم زنګ.',
      ur: 'بحران کی رہنمائی کا کلینیکل جائزہ؛ ہر نمبر کی ادارے کو براہِ راست کال کر کے دوبارہ تصدیق۔',
      en: 'Clinical review of the crisis guidance; re-confirming each number by calling the organisation directly.',
    },
  },
};

export const REVIEW_LABEL: Record<ReviewState, L> = {
  draft: { ps: 'مسوده · کلینیکي کتنه پاتې ده', ur: 'مسودہ · کلینیکل جائزہ باقی ہے', en: 'Draft · clinical review pending' },
  editorial: { ps: 'د لیکنې کتنه شوې · کلینیکي کتنه پاتې ده', ur: 'ادارتی جائزہ مکمل · کلینیکل جائزہ باقی ہے', en: 'Editorially checked · clinical review pending' },
  'awaiting-clinical': { ps: 'د کلینیکي کتنې په تمه', ur: 'کلینیکل جائزے کا انتظار', en: 'Awaiting clinical review' },
  'clinically-reviewed': { ps: 'د ماهر له خوا کتل شوی', ur: 'ماہر سے جانچا گیا', en: 'Clinically reviewed' },
  approved: { ps: 'د خپرولو لپاره تایید شوی', ur: 'اشاعت کے لیے منظور شدہ', en: 'Approved for publication' },
};

/** Short stage names for the review progress list on the About page */
export const STAGE_NAME: Record<ReviewState, L> = {
  draft: { ps: 'مسوده', ur: 'مسودہ', en: 'Draft' },
  editorial: { ps: 'د لیکنې کتنه', ur: 'ادارتی جائزہ', en: 'Editorial check' },
  'awaiting-clinical': { ps: 'کلینیکي کتنې ته لېږل شوی', ur: 'کلینیکل جائزے کو بھیجا گیا', en: 'Sent for clinical review' },
  'clinically-reviewed': { ps: 'کلینیکي کتنه', ur: 'کلینیکل جائزہ', en: 'Clinically reviewed' },
  approved: { ps: 'تایید', ur: 'منظوری', en: 'Approved' },
};
