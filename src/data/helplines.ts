import type { L } from '@/lib/LanguageContext';

// Every number here was checked against a public source on the date shown.
// Opening hours are NOT assumed: if a source does not publish them, we say so.
// To update: change the entry, its source and lastChecked. Never add a number
// that you could not confirm from the organisation itself or a trusted directory.

export type Helpline = {
  id: string;
  name: L;
  number: string;
  /** What to dial (digits only) */
  dial: string;
  group: 'emergency' | 'talk' | 'women' | 'children' | 'info';
  desc: L;
  hours: L;
  /** A URL, or a short description in all three languages */
  source: string | L;
  lastChecked: string;
};

const HOURS_UNKNOWN: L = {
  ps: 'د کار وختونه نه دي خپاره شوي. زنګ ووهئ او وګورئ.',
  ur: 'اوقات شائع نہیں کیے گئے۔ کال کر کے معلوم کریں۔',
  en: 'Hours not published. Call to check.',
};

export const HELPLINES: Helpline[] = [
  {
    id: 'rescue', group: 'emergency', number: '1122', dial: '1122',
    name: { ps: 'ریسکیو ۱۱۲۲', ur: 'ریسکیو ۱۱۲۲', en: 'Rescue 1122' },
    desc: { ps: 'امبولانس او بیړنۍ مرسته، په ټول خیبر پښتونخوا کې', ur: 'ایمبولینس اور ہنگامی امداد، پورے خیبر پختونخوا میں', en: 'Ambulance and emergency rescue across Khyber Pakhtunkhwa' },
    hours: { ps: 'بیړني خدمت', ur: 'ہنگامی سروس', en: 'Emergency service' },
    source: 'https://findahelpline.com/countries/pk', lastChecked: '2026-12-14',
  },
  {
    id: 'police', group: 'emergency', number: '15', dial: '15',
    name: { ps: 'پولیس', ur: 'پولیس', en: 'Police' },
    desc: { ps: 'که څوک تاسو ته زیان رسوي یا ګواښ کوي', ur: 'اگر کوئی آپ کو نقصان پہنچا رہا ہو یا دھمکی دے رہا ہو', en: 'If someone is hurting or threatening you' },
    hours: { ps: 'بیړني خدمت', ur: 'ہنگامی سروس', en: 'Emergency service' },
    source: { ps: 'د پاکستان د پولیسو بیړنۍ شمېره', ur: 'پاکستان پولیس کا ہنگامی نمبر', en: 'Pakistan police emergency number' }, lastChecked: '2026-12-14',
  },
  {
    id: 'rozan', group: 'talk', number: '0304-111-1741', dial: '03041111741',
    name: { ps: 'روزن مشورې لاین', ur: 'روزن کاؤنسلنگ ہیلپ لائن', en: 'Rozan Counseling Helpline' },
    desc: { ps: 'د احساساتو او ذهني روغتیا، ځان ته زیان او تاوتریخوالي په اړه خبرې', ur: 'جذباتی و ذہنی صحت، خود کو نقصان اور تشدد کے بارے میں بات چیت', en: 'Emotional and mental health, self-harm and violence' },
    hours: HOURS_UNKNOWN,
    source: 'https://rozan.org', lastChecked: '2026-12-14',
  },
  {
    id: 'bolo', group: 'women', number: '0336-1097123', dial: '03361097123',
    name: { ps: 'بولو هیلپ لاین خیبر پښتونخوا', ur: 'بولو ہیلپ لائن خیبر پختونخوا', en: 'Bolo Helpline KP' },
    desc: { ps: 'د تاوتریخوالي سره مخ ښځو لپاره: قانوني مرسته، مشوره، پناه ځای', ur: 'تشدد کا شکار خواتین کے لیے: قانونی مدد، مشاورت، پناہ گاہ', en: 'For women facing violence: legal aid, counselling, shelter referral' },
    hours: HOURS_UNKNOWN,
    source: 'https://findahelpline.com/countries/pk', lastChecked: '2026-12-14',
  },
  {
    id: 'bedari', group: 'women', number: '0300-5251717', dial: '03005251717',
    name: { ps: 'بیداري هیلپ لاین', ur: 'بیداری ہیلپ لائن', en: 'Bedari Helpline' },
    desc: { ps: 'د تاوتریخوالي سره مخ ښځو او نجونو لپاره مشوره او لارښوونه', ur: 'تشدد کا سامنا کرنے والی خواتین اور لڑکیوں کے لیے مشاورت اور رہنمائی', en: 'Counselling and guidance for women and girls facing violence' },
    hours: { ps: 'دوشنبه تر جمعې، ۹ تر ۵ (د خپاره شوي معلوماتو له مخې)', ur: 'پیر تا جمعہ، ۹ سے ۵ (شائع شدہ معلومات کے مطابق)', en: 'Mon–Fri, 9am–5pm (as published)' },
    source: 'https://findahelpline.com/countries/pk', lastChecked: '2026-12-14',
  },
  {
    id: 'drf', group: 'women', number: '0800-39393', dial: '080039393',
    name: { ps: 'د سایبر ځورونې هیلپ لاین (DRF)', ur: 'سائبر ہراسانی ہیلپ لائن (DRF)', en: 'Cyber Harassment Helpline (DRF)' },
    desc: { ps: 'که څوک تاسو آنلاین ځوروي، بلیک میل کوي یا ستاسو انځورونه خپروي', ur: 'اگر کوئی آن لائن ہراساں کرے، بلیک میل کرے یا آپ کی تصاویر پھیلائے', en: 'If someone harasses, blackmails or shares your pictures online' },
    hours: HOURS_UNKNOWN,
    source: 'https://findahelpline.com/countries/pk', lastChecked: '2026-12-14',
  },
  {
    id: 'child', group: 'children', number: '1121', dial: '1121',
    name: { ps: 'د ماشومانو ساتنې لاین', ur: 'چائلڈ پروٹیکشن ہیلپ لائن', en: 'KP Child Protection Helpline' },
    desc: { ps: 'که یو ماشوم په خطر کې وي یا ورسره ناوړه چلند کیږي', ur: 'اگر کوئی بچہ خطرے میں ہو یا اس کے ساتھ زیادتی ہو رہی ہو', en: 'If a child is in danger or being abused' },
    hours: HOURS_UNKNOWN,
    source: 'https://stateofchildren.com/kp-launches-dedicated-child-protection-helpline/', lastChecked: '2026-12-14',
  },
  {
    id: 'sehat', group: 'info', number: '1166', dial: '1166',
    name: { ps: 'صحت تحفظ ۱۱۶۶', ur: 'صحت تحفظ ۱۱۶۶', en: 'Sehat Tahaffuz 1166' },
    desc: { ps: 'د حکومت د روغتیا معلوماتو لاین. دا د بحران لاین نه دی.', ur: 'حکومت کی صحت معلومات لائن۔ یہ بحران کی لائن نہیں ہے۔', en: 'Government health information line. Not a crisis line.' },
    hours: HOURS_UNKNOWN,
    source: 'https://www.unicef.org/pakistan/stories/1166-answering-pakistans-call-health', lastChecked: '2026-12-14',
  },
];
