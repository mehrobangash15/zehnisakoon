import type { L } from '@/lib/LanguageContext';

// ONE place for every helpline number in the app. The crisis page, the
// women's page, the youth page and the article "urgent help" boxes all read
// from this list, so a number only ever needs changing here.
//
// HOW TO UPDATE AN ENTRY
// 1. Confirm the number on the organisation's own website or a government
//    page first. A helpline directory (findahelpline.com) is a second choice.
// 2. Fill in what the source actually says. If it does not publish hours,
//    leave `hours` as HOURS_UNKNOWN. Never guess.
// 3. Set `status`: 'verified' when the source is the organisation itself or
//    the government; 'directory' when only a trusted directory lists it;
//    'confirm' when sources disagree or are old (the app then shows a
//    "please confirm" note).
// 4. Set `lastChecked` to the date you checked (YYYY-MM-DD).
// 5. Run the tests: npm run build && npm test

export type HelplineGroup = 'emergency' | 'talk' | 'women' | 'children' | 'info';

export type VerificationStatus = 'verified' | 'directory' | 'confirm';

export type Helpline = {
  id: string;
  name: L;
  /** The organisation that runs the line */
  org: L;
  number: string;
  /** What to dial (digits only) */
  dial: string;
  group: HelplineGroup;
  /** What the line is for */
  desc: L;
  /** Where it works */
  coverage: L;
  hours: L;
  /** How you can reach it */
  contact: L;
  /** Main source URL */
  source: string;
  /** A second source, if one was used */
  source2?: string;
  status: VerificationStatus;
  lastChecked: string;
  /** Shown under the card when something needs care (e.g. "not a crisis line") */
  caution?: L;
};

export const HOURS_UNKNOWN: L = {
  ps: 'د کار وختونه نه دي خپاره شوي. زنګ ووهئ او وګورئ.',
  ur: 'اوقات شائع نہیں کیے گئے۔ کال کر کے معلوم کریں۔',
  en: 'Hours not published. Call to check.',
};

const CALL: L = { ps: 'زنګ', ur: 'کال', en: 'Phone call' };
const CALL_SMS: L = { ps: 'زنګ او SMS', ur: 'کال اور SMS', en: 'Phone call and SMS' };
const KP: L = { ps: 'خیبر پښتونخوا', ur: 'خیبر پختونخوا', en: 'Khyber Pakhtunkhwa' };
const PAKISTAN: L = { ps: 'ټول پاکستان', ur: 'پورا پاکستان', en: 'All of Pakistan' };

export const HELPLINES: Helpline[] = [
  {
    id: 'rescue', group: 'emergency', number: '1122', dial: '1122',
    name: { ps: 'ریسکیو ۱۱۲۲', ur: 'ریسکیو ۱۱۲۲', en: 'Rescue 1122' },
    org: { ps: 'د خیبر پښتونخوا بیړني خدمتونه (ریسکیو ۱۱۲۲)', ur: 'خیبر پختونخوا ایمرجنسی سروسز (ریسکیو ۱۱۲۲)', en: 'KP Emergency Services (Rescue 1122)' },
    desc: { ps: 'بیړنۍ مرسته او امبولانس، کله چې ژوند په خطر کې وي', ur: 'ہنگامی امداد اور ایمبولینس، جب جان خطرے میں ہو', en: 'Emergency rescue and ambulance when a life is in danger' },
    coverage: KP,
    hours: { ps: 'بیړني خدمت', ur: 'ہنگامی سروس', en: 'Emergency service' },
    contact: CALL,
    source: 'https://rescuekp.gov.pk/site/faq', source2: 'https://findahelpline.com/countries/pk',
    status: 'verified', lastChecked: '2026-12-17',
  },
  {
    id: 'police', group: 'emergency', number: '15', dial: '15',
    name: { ps: 'پولیس ۱۵', ur: 'پولیس ۱۵', en: 'Police 15' },
    org: { ps: 'پولیس', ur: 'پولیس', en: 'Police' },
    desc: { ps: 'د پولیسو بیړنۍ مرسته: که څوک تاسو ته زیان رسوي یا ګواښ کوي', ur: 'پولیس کی ہنگامی مدد: اگر کوئی آپ کو نقصان پہنچا رہا ہو یا دھمکی دے رہا ہو', en: 'Police emergency help: if someone is hurting or threatening you' },
    coverage: PAKISTAN,
    hours: { ps: 'بیړني خدمت', ur: 'ہنگامی سروس', en: 'Emergency service' },
    contact: CALL,
    source: 'https://www.kppolice.gov.pk/phone-directory.php?tid=10', source2: 'https://asiapacific.unwomen.org/en/countries/pakistan/evaw-pakistan/emergency-contacts',
    status: 'verified', lastChecked: '2026-12-17',
  },
  {
    id: 'rozan', group: 'talk', number: '0304-111-1741', dial: '03041111741',
    name: { ps: 'روزن مشورې لاین', ur: 'روزن کاؤنسلنگ ہیلپ لائن', en: 'Rozan Counseling Helpline' },
    org: { ps: 'روزن (غیر دولتي موسسه، اسلام آباد)', ur: 'روزن (غیر سرکاری تنظیم، اسلام آباد)', en: 'Rozan (non-profit, Islamabad)' },
    desc: { ps: 'پټې مشورې: احساسات او ذهني روغتیا، ځان ته زیان، او تاوتریخوالی', ur: 'رازدارانہ مشاورت: جذباتی و ذہنی صحت، خود کو نقصان، اور تشدد', en: 'Confidential counselling: emotional and mental health, self-harm and violence' },
    coverage: PAKISTAN,
    hours: { ps: 'سهار ۱۰ تر ماښام ۸، د اونۍ اوه ورځې (د روزن د پاڼې له مخې)', ur: 'صبح ۱۰ سے رات ۸، ہفتے کے ساتوں دن (روزن کی ویب سائٹ کے مطابق)', en: '10am to 8pm, seven days a week (as published by Rozan)' },
    contact: CALL,
    source: 'https://rozan.org/rozan-counselling-helpline', source2: 'https://findahelpline.com/countries/pk',
    status: 'verified', lastChecked: '2026-12-17',
    caution: { ps: 'دا ۲۴ ساعته بحراني لاین نه دی. د سخت خطر په وخت کې ۱۱۲۲ ته زنګ ووهئ.', ur: 'یہ ۲۴ گھنٹے کی بحرانی لائن نہیں ہے۔ فوری خطرے میں ۱۱۲۲ پر کال کریں۔', en: 'This is not a 24-hour crisis line. If you are in immediate danger, call 1122.' },
  },
  {
    // Number changed 16 Dec 2026: the department's own page lists the toll-free
    // 0800-22227. The mobile 0336-1097123 appears only on findahelpline.com,
    // so it is mentioned under "contact" and not used as the main number.
    id: 'bolo', group: 'women', number: '0800-22227', dial: '080022227',
    name: { ps: 'بولو هیلپ لاین خیبر پښتونخوا', ur: 'بولو ہیلپ لائن خیبر پختونخوا', en: 'Bolo Helpline KP' },
    org: { ps: 'د خیبر پښتونخوا د ټولنیز هوساینې، ځانګړې زده کړې او د ښځو د ځواکمنتیا څانګه', ur: 'محکمہ سماجی بہبود، خصوصی تعلیم و ترقی خواتین، خیبر پختونخوا', en: 'KP Social Welfare, Special Education and Women Empowerment Department' },
    desc: { ps: 'د تاوتریخوالي سره مخ کسانو لپاره: رواني مشوره، قانوني مرسته، پناه ځای، پولیس او طبي مرسته', ur: 'تشدد کا سامنا کرنے والوں کے لیے: نفسیاتی مشاورت، قانونی مدد، پناہ گاہ، پولیس تحفظ اور طبی امداد', en: 'For survivors of gender-based violence: psychological counselling, legal aid, shelter, police protection and medical aid' },
    coverage: KP,
    hours: HOURS_UNKNOWN,
    contact: { ps: 'وړیا زنګ. findahelpline.com د زنګ او SMS لپاره 0336-1097123 هم ښيي (د څانګې په پاڼه نشته).', ur: 'مفت کال۔ findahelpline.com کال اور SMS کے لیے 0336-1097123 بھی دیتا ہے (محکمے کے صفحے پر نہیں)۔', en: 'Toll-free call. findahelpline.com also lists 0336-1097123 for calls and SMS (not on the department’s page).' },
    source: 'https://swkpk.gov.pk/bolohelpline.php', source2: 'https://findahelpline.com/countries/pk',
    status: 'verified', lastChecked: '2026-12-17',
  },
  {
    id: 'bedari', group: 'women', number: '0300-5251717', dial: '03005251717',
    name: { ps: 'بیداري هیلپ لاین', ur: 'بیداری ہیلپ لائن', en: 'Bedari Helpline' },
    org: { ps: 'بیداري (غیر دولتي موسسه)', ur: 'بیداری (غیر سرکاری تنظیم)', en: 'Bedari (non-profit)' },
    desc: { ps: 'د کورني تاوتریخوالي، ماشوم واده او تبعیض سره مخ ښځو او نجونو لپاره مشوره او حقوقي معلومات', ur: 'گھریلو تشدد، کم عمری کی شادی اور امتیاز کا سامنا کرنے والی خواتین اور لڑکیوں کے لیے مشاورت اور قانونی معلومات', en: 'Counselling and legal-rights information for women and girls facing domestic abuse, child marriage or discrimination' },
    coverage: PAKISTAN,
    hours: { ps: 'دوشنبه تر جمعې، ۹ تر ۵', ur: 'پیر تا جمعہ، ۹ سے ۵', en: 'Mon–Fri, 9am–5pm' },
    contact: CALL_SMS,
    source: 'https://findahelpline.com/countries/pk',
    status: 'directory', lastChecked: '2026-12-15',
  },
  {
    id: 'drf', group: 'women', number: '0800-39393', dial: '080039393',
    name: { ps: 'د سایبر ځورونې هیلپ لاین', ur: 'سائبر ہراسانی ہیلپ لائن', en: 'Cyber Harassment Helpline' },
    org: { ps: 'ډیجیټل رایټس فاونډېشن (DRF)', ur: 'ڈیجیٹل رائٹس فاؤنڈیشن (DRF)', en: 'Digital Rights Foundation (DRF)' },
    desc: { ps: 'که څوک تاسو آنلاین ځوروي، بلیک میل کوي یا ستاسو انځورونه خپروي: ډیجیټل امنیت، رواني ملاتړ او قانوني لارښوونه', ur: 'اگر کوئی آن لائن ہراساں کرے، بلیک میل کرے یا آپ کی تصاویر پھیلائے: ڈیجیٹل حفاظت، نفسیاتی مدد اور قانونی رہنمائی', en: 'If someone harasses, blackmails or shares your pictures online: digital security, emotional support and legal guidance' },
    coverage: PAKISTAN,
    hours: { ps: 'د اونۍ ټولې ورځې، ۹ تر ۵ (د DRF خپاره شوي دفتري وختونه)', ur: 'ہفتے کے ساتوں دن، ۹ سے ۵ (DRF کے شائع کردہ دفتری اوقات)', en: 'Every day, 9am–5pm (DRF’s published office hours)' },
    contact: { ps: 'وړیا زنګ، برېښنالیک یا ټولنیزې رسنۍ', ur: 'مفت کال، ای میل یا سوشل میڈیا', en: 'Free call, email or social media' },
    source: 'https://digitalrightsfoundation.pk/?p=1412', source2: 'https://findahelpline.com/countries/pk',
    status: 'verified', lastChecked: '2026-12-17',
  },
  {
    id: 'child', group: 'children', number: '1121', dial: '1121',
    name: { ps: 'د ماشومانو ساتنې لاین', ur: 'چائلڈ پروٹیکشن ہیلپ لائن', en: 'KP Child Protection Helpline' },
    org: { ps: 'د خیبر پښتونخوا د ماشومانو د ساتنې او هوساینې کمیسیون', ur: 'خیبر پختونخوا چائلڈ پروٹیکشن اینڈ ویلفیئر کمیشن', en: 'KP Child Protection and Welfare Commission' },
    desc: { ps: 'که یو ماشوم په خطر کې وي یا ورسره ناوړه چلند کیږي', ur: 'اگر کوئی بچہ خطرے میں ہو یا اس کے ساتھ زیادتی ہو رہی ہو', en: 'If a child is in danger or being abused' },
    coverage: KP,
    hours: HOURS_UNKNOWN,
    contact: CALL,
    source: 'https://stateofchildren.com/kp-launches-dedicated-child-protection-helpline/', source2: 'https://findahelpline.com/countries/pk',
    status: 'directory', lastChecked: '2026-12-15',
  },
  {
    id: 'sehat', group: 'info', number: '1166', dial: '1166',
    name: { ps: 'صحت تحفظ ۱۱۶۶', ur: 'صحت تحفظ ۱۱۶۶', en: 'Sehat Tahaffuz 1166' },
    org: { ps: 'د روغتیا وفاقي وزارت (د UNICEF او Gavi په ملاتړ)', ur: 'وفاقی وزارتِ صحت (یونیسف اور گاوی کے تعاون سے)', en: 'Federal Ministry of National Health Services (supported by UNICEF and Gavi)' },
    desc: { ps: 'د روغتیا او واکسین عمومي معلومات', ur: 'صحت اور ویکسین کی عمومی معلومات', en: 'General health and vaccination information' },
    coverage: PAKISTAN,
    hours: HOURS_UNKNOWN,
    contact: { ps: 'وړیا زنګ', ur: 'مفت کال', en: 'Free call' },
    source: 'https://www.unicef.org/pakistan/stories/1166-answering-pakistans-call-health',
    status: 'verified', lastChecked: '2026-12-15',
    caution: { ps: 'دا د روغتیا معلوماتو لاین دی، د ځان وژنې یا بحران لاین نه دی. په بیړني حالت کې ۱۱۲۲.', ur: 'یہ صحت کی معلومات کی لائن ہے، خودکشی یا بحران کی لائن نہیں۔ ہنگامی حالت میں ۱۱۲۲۔', en: 'This is a health information line, not a suicide or crisis line. In an emergency, call 1122.' },
  },
];

export const helpline = (id: string) => HELPLINES.find((h) => h.id === id)!;

export const STATUS_LABEL: Record<VerificationStatus, L> = {
  verified: { ps: 'د ادارې له رسمي سرچینې تصدیق شوی', ur: 'ادارے کے سرکاری ذریعے سے تصدیق شدہ', en: 'Confirmed from the organisation’s own source' },
  directory: { ps: 'د باوري لارښود له مخې (د ادارې له خوا لا نه دی تصدیق شوی)', ur: 'قابلِ اعتماد ڈائریکٹری کے مطابق (ادارے سے ابھی تصدیق نہیں)', en: 'Listed by a trusted directory (not yet confirmed with the organisation)' },
  confirm: { ps: 'تصدیق ته اړتیا لري', ur: 'تصدیق درکار ہے', en: 'Needs confirmation' },
};
