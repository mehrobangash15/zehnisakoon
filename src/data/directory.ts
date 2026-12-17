import type { L } from '@/lib/LanguageContext';

// District-wise mental health services in Khyber Pakhtunkhwa.
//
// RULES FOR ADMINS (read before adding an entry)
// 1. Add only services you confirmed from the organisation's own website, a
//    government page, or a reputable news report. Put that link in `source`.
// 2. Never guess a phone number, address, hours, fees, staff or whether
//    female professionals are available. Leave the field out if the source
//    does not say. The app then shows "not published" or "not verified".
// 3. Set `lastChecked` to the day you confirmed it (YYYY-MM-DD). Re-check
//    every 6 months; entries older than a year show a warning.
// 4. `district` must be one of the ids in DISTRICTS below.
// 5. `verification`: 'official' = the hospital's or government's own page;
//    'news' = a news report only; 'partial' = the service is confirmed but
//    the exact location or contact still needs a phone call to confirm.
// 6. Province-wide helplines (1122, Rozan, Bolo) are NOT added here. They
//    come from src/data/helplines.ts and are shown for every district.
//
// Example entry:
// {
//   id: 'example-dhq', district: 'kohat', tags: ['government', 'psychiatry-dept'],
//   name: { ps: '…', ur: '…', en: 'DHQ Hospital Kohat, Psychiatry' },
//   services: { ps: '…', ur: '…', en: 'Outpatient clinic' },
//   phone: '+92 922 0000000',            // only if published
//   address: { ps: '…', ur: '…', en: '…' },
//   source: 'https://…', verification: 'official', lastChecked: '2027-01-10',
// }

/** Filters on the directory page */
export type ServiceTag =
  | 'government'      // government or MTI (public) hospital
  | 'psychiatry-dept' // hospital psychiatry department
  | 'psychologists'   // clinical psychologists available
  | 'psychiatrists'   // psychiatrists available
  | 'counselling'     // counselling organisation
  | 'women'           // women's support service
  | 'emergency';      // emergency support (24-hour emergency or crisis care)

export type Verification = 'official' | 'news' | 'partial';

export type Service = {
  id: string;
  district: string;
  tags: ServiceTag[];
  name: L;
  /** Type of mental-health service, in plain words */
  services: L;
  hours?: L;
  phone?: string;
  /** Whose number it is, if not the service itself */
  phoneNote?: L;
  address?: L;
  /** Only set when a source says so */
  femaleStaff?: L;
  /** How to be seen: walk-in, referral letter needed, fee... Only when a source says so */
  referral?: L;
  source: string;
  verification: Verification;
  lastChecked: string;
};

/** District name in Pashto, Urdu and English (Pashto spelling differs from Urdu). */
const d = (ps: string, ur: string, en: string): L => ({ ps, ur, en });

export const DISTRICTS: { id: string; name: L }[] = [
  { id: 'abbottabad', name: d('ایبټ اباد', 'ایبٹ آباد', 'Abbottabad') },
  { id: 'bajaur', name: d('باجوړ', 'باجوڑ', 'Bajaur') },
  { id: 'bannu', name: d('بنو', 'بنوں', 'Bannu') },
  { id: 'battagram', name: d('بټګرام', 'بٹگرام', 'Battagram') },
  { id: 'buner', name: d('بونېر', 'بونیر', 'Buner') },
  { id: 'charsadda', name: d('چارسده', 'چارسدہ', 'Charsadda') },
  { id: 'chitral', name: d('چترال', 'چترال', 'Chitral') },
  { id: 'di-khan', name: d('ډېره اسماعیل خان', 'ڈیرہ اسماعیل خان', 'Dera Ismail Khan') },
  { id: 'dir', name: d('دیر', 'دیر', 'Dir (Upper and Lower)') },
  { id: 'hangu', name: d('هنګو', 'ہنگو', 'Hangu') },
  { id: 'haripur', name: d('هري پور', 'ہری پور', 'Haripur') },
  { id: 'karak', name: d('کرک', 'کرک', 'Karak') },
  { id: 'khyber', name: d('خیبر', 'خیبر', 'Khyber') },
  { id: 'kohat', name: d('کوهاټ', 'کوہاٹ', 'Kohat') },
  { id: 'kurram', name: d('کرم', 'کرم', 'Kurram') },
  { id: 'lakki-marwat', name: d('لکي مروت', 'لکی مروت', 'Lakki Marwat') },
  { id: 'malakand', name: d('ملاکنډ', 'ملاکنڈ', 'Malakand') },
  { id: 'mansehra', name: d('مانسهره', 'مانسہرہ', 'Mansehra') },
  { id: 'mardan', name: d('مردان', 'مردان', 'Mardan') },
  { id: 'mohmand', name: d('مومند', 'مہمند', 'Mohmand') },
  { id: 'north-waziristan', name: d('شمالي وزیرستان', 'شمالی وزیرستان', 'North Waziristan') },
  { id: 'nowshera', name: d('نوښار', 'نوشہرہ', 'Nowshera') },
  { id: 'orakzai', name: d('اورکزی', 'اورکزئی', 'Orakzai') },
  { id: 'peshawar', name: d('پېښور', 'پشاور', 'Peshawar') },
  { id: 'shangla', name: d('شانګله', 'شانگلہ', 'Shangla') },
  { id: 'south-waziristan', name: d('جنوبي وزیرستان', 'جنوبی وزیرستان', 'South Waziristan') },
  { id: 'swabi', name: d('صوابۍ', 'صوابی', 'Swabi') },
  { id: 'swat', name: d('سوات', 'سوات', 'Swat') },
  { id: 'tank', name: d('ټانک', 'ٹانک', 'Tank') },
  { id: 'torghar', name: d('تورغر', 'تورغر', 'Torghar') },
];

/** The ten districts the first release focuses on (shown first in the list). */
export const PRIORITY_DISTRICTS = ['kohat', 'peshawar', 'mardan', 'swat', 'abbottabad', 'bannu', 'haripur', 'nowshera', 'charsadda', 'di-khan'];

export const SERVICES: Service[] = [
  /* ===== Peshawar ===== */
  {
    id: 'lrh-psychiatry', district: 'peshawar', tags: ['government', 'psychiatry-dept', 'psychiatrists', 'emergency'],
    name: d('لیډي ریډنګ روغتون (MTI)، رواني څانګه', 'لیڈی ریڈنگ ہسپتال (MTI)، شعبہ نفسیات', 'MTI Lady Reading Hospital, Psychiatry'),
    services: {
      ps: '۳۰ بستره د لویانو وارډ، ۲۴ ساعته رواني بیړنی خدمت، OPD، د نشې درملنې مرکز (۱۲ بستره)، د رواني ټولنیز ملاتړ مرکز',
      ur: '۳۰ بستروں کا بالغ وارڈ، ۲۴ گھنٹے نفسیاتی ایمرجنسی، او پی ڈی، نشہ کے علاج کا مرکز (۱۲ بستر)، نفسیاتی و سماجی معاونت مرکز',
      en: '30-bed adult unit, 24-hour psychiatric emergency, outpatient clinic, drug abuse treatment centre (12 beds), psycho-social support centre',
    },
    hours: { ps: 'OPD: دوشنبه تر جمعې. رواني بیړنی: ۲۴/۷', ur: 'او پی ڈی: پیر تا جمعہ۔ نفسیاتی ایمرجنسی: ۲۴/۷', en: 'Outpatients: Mon–Fri. Psychiatric emergency: 24/7' },
    address: {
      ps: 'د جي ټي روډ څخه شاوخوا ۲۰۰ متره سویل ته، د بالا حصار شاته، پېښور',
      ur: 'جی ٹی روڈ سے تقریباً ۲۰۰ میٹر جنوب، قلعہ بالا حصار کے پیچھے، پشاور',
      en: 'About 200 m south of the G.T. Road, behind Qila Bala Hisar, Peshawar',
    },
    source: 'https://lrh.edu.pk/psychiatry.html', verification: 'official', lastChecked: '2026-12-15',
  },
  {
    id: 'hmc-psychiatry', district: 'peshawar', tags: ['government', 'psychiatry-dept', 'psychiatrists', 'emergency'],
    name: d('حیات اباد میډیکل کمپلیکس (MTI)، رواني څانګه', 'حیات آباد میڈیکل کمپلیکس (MTI)، شعبہ نفسیات', 'MTI Hayatabad Medical Complex, Psychiatry'),
    services: {
      ps: 'OPD او داخل ناروغان (۲۰ بستره)، ۲۴/۷ رواني بیړنی او مشورتي خدمت، درمل، سایکوتراپي، ECT',
      ur: 'او پی ڈی اور داخل مریض (۲۰ بستر)، ۲۴/۷ نفسیاتی ایمرجنسی و مشاورتی سروس، ادویات، سائیکو تھراپی، ای سی ٹی',
      en: 'Outpatients and inpatients (20 beds), 24/7 psychiatric emergency and liaison care, medication, psychotherapy, ECT',
    },
    hours: { ps: 'OPD: د کار په ورځو. بیړنی: ۲۴/۷', ur: 'او پی ڈی: کام کے دنوں میں۔ ایمرجنسی: ۲۴/۷', en: 'Outpatients: working days. Emergency: 24/7' },
    phone: '+92 91 9217140',
    phoneNote: { ps: 'د روغتون عمومي شمېره (۹۲۱۷۱۴۰ تر ۴۷)', ur: 'ہسپتال کا عمومی نمبر (۹۲۱۷۱۴۰ تا ۴۷)', en: 'Hospital main number (lines 9217140 to 47)' },
    address: d('فېز ۴، حیات اباد، پېښور', 'فیز ۴، حیات آباد، پشاور', 'Phase 4, Hayatabad, Peshawar'),
    source: 'https://www.hmckp.gov.pk/Department_Detail/23/1/0/1', verification: 'official', lastChecked: '2026-12-15',
  },
  {
    id: 'kth-psychiatry', district: 'peshawar', tags: ['government', 'psychiatry-dept', 'psychiatrists'],
    name: d('خیبر تدریسي روغتون (MTI)، رواني څانګه', 'خیبر ٹیچنگ ہسپتال (MTI)، شعبہ نفسیات', 'MTI Khyber Teaching Hospital, Psychiatry'),
    services: { ps: 'د رواني روغتیا څانګه، د ماشومانو رواني برخه هم لري', ur: 'شعبہ نفسیات، بچوں کے نفسیاتی سیکشن کے ساتھ', en: 'Psychiatry department, including a child psychiatry section' },
    address: d('پوهنتون سړک، پېښور', 'یونیورسٹی روڈ، پشاور', 'University Road, Peshawar'),
    source: 'https://tribune.com.pk/story/1196958/mental-health-facility-kth-establish-first-ever-child-psychiatry-department', verification: 'news', lastChecked: '2026-12-15',
  },

  /* ===== Mardan ===== */
  {
    id: 'mmc-psychiatry', district: 'mardan', tags: ['government', 'psychiatry-dept', 'psychiatrists', 'psychologists'],
    name: d('مردان میډیکل کمپلیکس (MTI)، رواني څانګه', 'مردان میڈیکل کمپلیکس (MTI)، شعبہ نفسیات', 'MTI Mardan Medical Complex, Psychiatry'),
    services: {
      ps: 'OPD، د نارینه او ښځو بېل وارډونه (۷ او ۸ بستره)، رواني ماهران، سایکوتراپي، EEG، ECT',
      ur: 'او پی ڈی، مرد و خواتین کے الگ وارڈ (۷ اور ۸ بستر)، ماہرینِ نفسیات، سائیکو تھراپی، ای ای جی، ای سی ٹی',
      en: 'Outpatient clinic, separate male and female wards (7 and 8 beds), psychologists, psychotherapy, EEG, ECT',
    },
    hours: { ps: 'OPD: دوشنبه تر جمعې', ur: 'او پی ڈی: پیر تا جمعہ', en: 'Outpatients: Mon–Fri' },
    phone: '+92 937 9230605',
    phoneNote: { ps: 'د رواني څانګې د بیړنۍ مرستې شمېره چې روغتون خپره کړې', ur: 'شعبہ نفسیات کا فوری مدد نمبر جو ہسپتال نے شائع کیا', en: 'Psychiatry urgent-help number published by the hospital' },
    address: d('مردان', 'مردان', 'Mardan'),
    source: 'https://mmckp.gov.pk/specialities/speciality_details/psychiatry', verification: 'official', lastChecked: '2026-12-15',
  },

  /* ===== Swat ===== */
  {
    id: 'saidu-psychiatry', district: 'swat', tags: ['government', 'psychiatry-dept', 'psychiatrists'],
    name: d('سیدو تدریسي روغتون، رواني څانګه', 'سیدو ٹیچنگ ہسپتال، شعبہ نفسیات', 'Saidu Teaching Hospital, Psychiatry'),
    services: { ps: 'OPD، داخل ناروغان، د نشې درملنې څانګه، د روغتون نورو څانګو ته مشوره', ur: 'او پی ڈی، داخل مریض، نشہ چھڑانے کا یونٹ، ہسپتال کے دوسرے شعبوں کو مشاورت', en: 'Outpatients, inpatients, drug de-addiction unit, liaison with other hospital departments' },
    phone: '+92 946 9240132',
    phoneNote: { ps: 'د سیدو میډیکل کالج دفتر', ur: 'سیدو میڈیکل کالج کا دفتر', en: 'Saidu Medical College office' },
    address: d('سیدو میډیکل کالج، سیدو شریف، سوات', 'سیدو میڈیکل کالج، سیدو شریف، سوات', 'Saidu Medical College, Saidu Sharif, Swat'),
    source: 'https://smcswat.edu.pk/department/psychiatry', verification: 'official', lastChecked: '2026-12-15',
  },

  /* ===== Abbottabad ===== */
  {
    id: 'ath-psychiatry', district: 'abbottabad', tags: ['government', 'psychiatry-dept', 'psychiatrists'],
    name: d('ایوب تدریسي روغتون (MTI)، رواني څانګه', 'ایوب ٹیچنگ ہسپتال (MTI)، شعبہ نفسیات', 'MTI Ayub Teaching Hospital, Psychiatry'),
    services: { ps: 'د رواني روغتیا څانګه، د ماشومانو د ودې تشخیصي کلینیک', ur: 'شعبہ نفسیات، بچوں کی نشوونما کا تشخیصی کلینک', en: 'Psychiatry department, with a neurodevelopmental diagnostic clinic for children' },
    address: d('ایبټ اباد', 'ایبٹ آباد', 'Abbottabad'),
    source: 'https://tribune.com.pk/story/2087327/ath-gets-psychiatric-diagnostic-clinic', verification: 'news', lastChecked: '2026-12-15',
  },

  /* ===== Bannu ===== */
  {
    id: 'kgnth-psychiatry', district: 'bannu', tags: ['government', 'psychiatry-dept', 'psychiatrists'],
    name: d('خلیفه ګل نواز تدریسي روغتون (MTI بنو)، رواني څانګه', 'خلیفہ گل نواز ٹیچنگ ہسپتال (MTI بنوں)، شعبہ نفسیات', 'Khalifa Gul Nawaz Teaching Hospital (MTI Bannu), Psychiatry'),
    services: {
      ps: 'رواني او اروايي درملنه؛ د لویانو جدي رواني ناروغۍ، اندېښنه، خفګان، او د نشې ستونزې',
      ur: 'نفسیاتی علاج؛ بالغوں کی شدید ذہنی بیماریاں، پریشانی، ڈپریشن، اور نشے کے مسائل',
      en: 'Psychiatric and psychological treatment, including serious mental illness, anxiety, depression and drug and alcohol problems',
    },
    address: d('بنو', 'بنوں', 'Bannu'),
    source: 'https://mtibannu.edu.pk/psychiatry/', verification: 'official', lastChecked: '2026-12-15',
  },

  /* ===== Kohat ===== */
  {
    id: 'kohat-kims-psychiatry', district: 'kohat', tags: ['government', 'psychiatry-dept', 'psychiatrists'],
    name: d('KMU د طبي علومو انسټیټیوټ کوهاټ، رواني څانګه (KDA تدریسي روغتون)', 'KMU انسٹی ٹیوٹ آف میڈیکل سائنسز کوہاٹ، شعبہ نفسیات (KDA ٹیچنگ ہسپتال)', 'KMU Institute of Medical Sciences Kohat, Psychiatry (KDA Teaching Hospital)'),
    services: {
      ps: 'د KMU-IMS کوهاټ رواني څانګه. د دې تدریسي روغتون د KDA ډویژنل روغتون دی چې هره ورځ OPD او بیړنی خدمت لري.',
      ur: 'کے ایم یو آئی ایم ایس کوہاٹ کا شعبہ نفسیات۔ اس کا تدریسی ہسپتال KDA ڈویژنل ہیڈکوارٹر ہسپتال ہے جہاں روزانہ او پی ڈی اور ایمرجنسی ہوتی ہے۔',
      en: 'Psychiatry department of KMU-IMS Kohat. Its teaching hospital is the KDA Divisional Headquarters Teaching Hospital, which runs daily outpatient and emergency services.',
    },
    address: {
      ps: 'KDA، د کوهاټ زاړه ښار څخه شاوخوا ۵ کیلومتره شمال ختیځ',
      ur: 'KDA، پرانے کوہاٹ شہر سے تقریباً ۵ کلومیٹر شمال مشرق',
      en: 'KDA, about 5 km north-east of the old city of Kohat',
    },
    source: 'https://kims.kmu.edu.pk/bodies/hospital.php', verification: 'partial', lastChecked: '2026-12-15',
  },

  /* ===== Swabi ===== */
  {
    id: 'bkmc-psychology', district: 'swabi', tags: ['government', 'psychologists', 'psychiatry-dept'],
    name: d('باچا خان میډیکل کمپلیکس (MTI صوابۍ)، د ارواپوهنې څانګه', 'باچا خان میڈیکل کمپلیکس (MTI صوابی)، شعبہ نفسیات', 'MTI Bacha Khan Medical Complex Swabi, Psychology'),
    services: {
      ps: 'اروايي ارزونه، سایکوتراپي (CBT په ګډون)، ډله ییزه او کورنۍ درملنه. روغتون رواني څانګه هم لري.',
      ur: 'نفسیاتی جائزہ، سائیکو تھراپی (بشمول CBT)، گروپ اور فیملی تھراپی۔ ہسپتال میں شعبہ نفسیات (سائیکاٹری) بھی ہے۔',
      en: 'Psychological assessment, psychotherapy (including CBT), group and family therapy. The hospital also has a psychiatry department.',
    },
    phone: '+92 938 280214',
    phoneNote: { ps: 'د روغتون شمېره', ur: 'ہسپتال کا نمبر', en: 'Hospital number' },
    address: d('شاه منصور، صوابۍ', 'شاہ منصور، صوابی', 'Shahmansoor, Swabi'),
    source: 'https://bkmcs.edu.pk/psychology/', verification: 'official', lastChecked: '2026-12-15',
  },
];

/** Shown for every district: a province-wide fact from a news report. */
export const DHQ_PSYCHOLOGIST_NOTE = {
  text: {
    ps: 'د خیبر پښتونخوا روغتیا څانګې د ۲۰۲۶ په اپرېل کې اعلان وکړ چې د هرې ولسوالۍ مرکزي روغتون (DHQ) ته یو رواني ماهر (سایکالوجسټ) ګمارل شوی. خپل DHQ روغتون ته لاړ شئ او د رواني ماهر پوښتنه وکړئ. موږ لا د هر روغتون لپاره دا تصدیق کړې نه ده.',
    ur: 'خیبر پختونخوا محکمہ صحت نے اپریل ۲۰۲۶ میں بتایا کہ ہر ضلعی ہیڈکوارٹر (DHQ) ہسپتال میں ایک ماہرِ نفسیات (سائیکالوجسٹ) تعینات کیا گیا ہے۔ اپنے DHQ ہسپتال جا کر سائیکالوجسٹ کا پوچھیں۔ ہم نے ابھی ہر ہسپتال کے لیے الگ سے اس کی تصدیق نہیں کی۔',
    en: 'In April 2026 the KP Health Department said it had appointed a psychologist to every District Headquarters (DHQ) hospital. Ask for the psychologist at your DHQ hospital. We have not yet confirmed this hospital by hospital.',
  } as L,
  source: 'https://www.dawn.com/news/1995173',
  lastChecked: '2026-12-15',
};

export const servicesIn = (district: string) => SERVICES.filter((s) => s.district === district);
