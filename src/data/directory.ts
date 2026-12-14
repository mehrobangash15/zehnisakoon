import type { L } from '@/lib/LanguageContext';

// District-wise mental health services in Khyber Pakhtunkhwa.
//
// RULES FOR ADMINS (read before adding an entry)
// 1. Add only services you confirmed from the organisation's own website, a
//    government page, or a reputable news report. Put that link in `source`.
// 2. Never guess a phone number, hours, fees or staff. Leave the field out if
//    it is not published. The app then says "not published".
// 3. Set `lastChecked` to the day you confirmed it (YYYY-MM-DD). Re-check
//    every 6 months; entries older than a year show a warning.
// 4. `district` must be one of the ids in DISTRICTS below.
//
// Example entry:
// {
//   id: 'example-dhq', district: 'kohat', kind: 'hospital',
//   name: { ps: '…', ur: '…', en: 'DHQ Hospital Kohat, Psychiatry' },
//   services: { ps: '…', ur: '…', en: 'Outpatient clinic' },
//   phone: '+92 922 0000000',            // only if published
//   address: { ps: '…', ur: '…', en: '…' },
//   source: 'https://…', lastChecked: '2027-01-10',
// }

export type ServiceKind = 'hospital' | 'counselling' | 'women' | 'rehab';

export type Service = {
  id: string;
  district: string;
  kind: ServiceKind;
  name: L;
  services: L;
  hours?: L;
  phone?: string;
  /** Whose number it is, if not the service itself */
  phoneNote?: L;
  address?: L;
  source: string;
  lastChecked: string;
};

const ur = (u: string, en: string): L => ({ ps: u, ur: u, en });

export const DISTRICTS: { id: string; name: L }[] = [
  { id: 'abbottabad', name: ur('ایبٹ آباد', 'Abbottabad') },
  { id: 'bajaur', name: ur('باجوڑ', 'Bajaur') },
  { id: 'bannu', name: ur('بنوں', 'Bannu') },
  { id: 'battagram', name: ur('بٹگرام', 'Battagram') },
  { id: 'buner', name: ur('بونیر', 'Buner') },
  { id: 'charsadda', name: ur('چارسدہ', 'Charsadda') },
  { id: 'chitral', name: ur('چترال', 'Chitral') },
  { id: 'di-khan', name: ur('ڈیرہ اسماعیل خان', 'Dera Ismail Khan') },
  { id: 'dir', name: ur('دیر', 'Dir (Upper and Lower)') },
  { id: 'hangu', name: ur('ہنگو', 'Hangu') },
  { id: 'haripur', name: ur('ہری پور', 'Haripur') },
  { id: 'karak', name: ur('کرک', 'Karak') },
  { id: 'khyber', name: ur('خیبر', 'Khyber') },
  { id: 'kohat', name: ur('کوہاٹ', 'Kohat') },
  { id: 'kurram', name: ur('کرم', 'Kurram') },
  { id: 'lakki-marwat', name: ur('لکی مروت', 'Lakki Marwat') },
  { id: 'malakand', name: ur('ملاکنڈ', 'Malakand') },
  { id: 'mansehra', name: ur('مانسہرہ', 'Mansehra') },
  { id: 'mardan', name: ur('مردان', 'Mardan') },
  { id: 'mohmand', name: ur('مہمند', 'Mohmand') },
  { id: 'north-waziristan', name: ur('شمالی وزیرستان', 'North Waziristan') },
  { id: 'nowshera', name: ur('نوشہرہ', 'Nowshera') },
  { id: 'orakzai', name: ur('اورکزئی', 'Orakzai') },
  { id: 'peshawar', name: ur('پشاور', 'Peshawar') },
  { id: 'shangla', name: ur('شانگلہ', 'Shangla') },
  { id: 'south-waziristan', name: ur('جنوبی وزیرستان', 'South Waziristan') },
  { id: 'swabi', name: ur('صوابی', 'Swabi') },
  { id: 'swat', name: ur('سوات', 'Swat') },
  { id: 'tank', name: ur('ٹانک', 'Tank') },
  { id: 'torghar', name: ur('تورغر', 'Torghar') },
];

export const SERVICES: Service[] = [
  {
    id: 'lrh-psychiatry', district: 'peshawar', kind: 'hospital',
    name: ur('لیڈی ریڈنگ ہسپتال، شعبہ نفسیات', 'MTI Lady Reading Hospital, Psychiatry'),
    services: {
      ps: '۳۰ بستره د لویانو وارډ، ۲۴ ساعته بیړنی خدمت، OPD، د نشې درملنې مرکز (۱۲ بستره)، د رواني ټولنیز ملاتړ مرکز',
      ur: '۳۰ بستروں کا بالغ وارڈ، ۲۴ گھنٹے ایمرجنسی، او پی ڈی، نشہ کے علاج کا مرکز (۱۲ بستر)، نفسیاتی و سماجی معاونت مرکز',
      en: '30-bed adult unit, 24-hour emergency, outpatient clinic, drug abuse treatment centre (12 beds), psycho-social support centre',
    },
    hours: { ps: 'OPD: دوشنبه تر جمعې. بیړنی: ۲۴ ساعته', ur: 'او پی ڈی: پیر تا جمعہ۔ ایمرجنسی: ۲۴ گھنٹے', en: 'Outpatients: Mon–Fri. Emergency: 24 hours' },
    address: ur('پشاور', 'Peshawar'),
    source: 'https://lrh.edu.pk/psychiatry.html', lastChecked: '2026-12-14',
  },
  {
    id: 'kth-psychiatry', district: 'peshawar', kind: 'hospital',
    name: ur('خیبر ٹیچنگ ہسپتال، شعبہ نفسیات', 'Khyber Teaching Hospital, Psychiatry'),
    services: { ps: 'د رواني روغتیا څانګه، د ماشومانو رواني برخه هم لري', ur: 'شعبہ نفسیات، بچوں کے نفسیاتی سیکشن کے ساتھ', en: 'Psychiatry department, including a child psychiatry section' },
    address: ur('یونیورسٹی روڈ، پشاور', 'University Road, Peshawar'),
    source: 'https://tribune.com.pk/story/1196958/mental-health-facility-kth-establish-first-ever-child-psychiatry-department', lastChecked: '2026-12-14',
  },
  {
    id: 'mmc-psychiatry', district: 'mardan', kind: 'hospital',
    name: ur('مردان میڈیکل کمپلیکس، شعبہ نفسیات', 'Mardan Medical Complex, Psychiatry'),
    services: {
      ps: 'OPD، د نارینه او ښځو بېل وارډونه (۱۵ بستره)، سایکوتراپي، EEG، ECT',
      ur: 'او پی ڈی، مرد و خواتین کے الگ وارڈ (۱۵ بستر)، سائیکو تھراپی، ای ای جی، ای سی ٹی',
      en: 'Outpatient clinic, separate male and female wards (15 beds), psychotherapy, EEG, ECT',
    },
    hours: { ps: 'OPD: دوشنبه تر جمعې', ur: 'او پی ڈی: پیر تا جمعہ', en: 'Outpatients: Mon–Fri' },
    phone: '+92 937 9230605',
    phoneNote: { ps: 'د بیړنۍ مرستې شمېره چې روغتون خپره کړې', ur: 'ہسپتال کا شائع کردہ فوری مدد نمبر', en: 'Urgent-help number published by the hospital' },
    address: ur('مردان', 'Mardan'),
    source: 'https://mmckp.gov.pk/specialities/speciality_details/psychiatry', lastChecked: '2026-12-14',
  },
  {
    id: 'saidu-psychiatry', district: 'swat', kind: 'hospital',
    name: ur('سیدو ٹیچنگ ہسپتال، شعبہ نفسیات', 'Saidu Teaching Hospital, Psychiatry'),
    services: { ps: 'OPD، داخل ناروغان، د نشې درملنې څانګه، رواني ماهران', ur: 'او پی ڈی، داخل مریض، نشہ چھڑانے کا یونٹ، ماہرینِ نفسیات', en: 'Outpatients, inpatients, drug de-addiction unit, psychologists' },
    phone: '+92 946 9240132',
    phoneNote: { ps: 'د سیدو میډیکل کالج دفتر', ur: 'سیدو میڈیکل کالج کا دفتر', en: 'Saidu Medical College office' },
    address: ur('سیدو شریف، سوات', 'Saidu Sharif, Swat'),
    source: 'https://smcswat.edu.pk/department/psychiatry', lastChecked: '2026-12-14',
  },
  {
    id: 'ath-psychiatry', district: 'abbottabad', kind: 'hospital',
    name: ur('ایوب ٹیچنگ ہسپتال، شعبہ نفسیات', 'Ayub Teaching Hospital, Psychiatry'),
    services: { ps: 'د رواني روغتیا څانګه، د ماشومانو د ودې تشخیصي کلینیک', ur: 'شعبہ نفسیات، بچوں کی نشوونما کا تشخیصی کلینک', en: 'Psychiatry department, with a neurodevelopmental diagnostic clinic for children' },
    address: ur('ایبٹ آباد', 'Abbottabad'),
    source: 'https://tribune.com.pk/story/2087327/ath-gets-psychiatric-diagnostic-clinic', lastChecked: '2026-12-14',
  },
];

export const servicesIn = (district: string) => SERVICES.filter((s) => s.district === district);
