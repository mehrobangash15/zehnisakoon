import type { L } from '@/lib/LanguageContext';

// Each summary matches the published paper. Links go to the paper or the
// publisher's summary. Checked 15 December 2026 (v3.1 audit): Thinking
// Healthy 23% vs 53% at 6 months; PM+ Peshawar JAMA 2016; WHO 2022 report;
// Friendship Bench 13.7% vs 49.9% (shown rounded); Linardon 2019, 66 RCTs.
export type Study = { title: L; summary: L; citation: string; url: string; region: 'pk' | 'world' };

export const STUDIES: Study[] = [
  {
    region: 'pk',
    title: { ps: 'د روغ فکر پروګرام (Thinking Healthy)', ur: 'سوچ صحت مند پروگرام (Thinking Healthy)', en: 'Thinking Healthy Programme' },
    summary: {
      ps: 'په کلیوالي پاکستان کې، د ټولنې روغتیايي کارکونکو میندو ته د فکر ښه کولو ساده لارې وښودې. شپږ میاشتې وروسته، یوازې ۲۳٪ میندې لا خپه وې، په داسې حال کې چې پرته له پروګرامه ۵۳٪ وې.',
      ur: 'دیہی پاکستان میں کمیونٹی ہیلتھ ورکرز نے ماؤں کو سوچ بہتر کرنے کے آسان طریقے سکھائے۔ چھ ماہ بعد صرف ۲۳٪ مائیں ڈپریشن میں تھیں، جبکہ پروگرام کے بغیر ۵۳٪۔',
      en: 'In rural Pakistan, community health workers taught mothers simple ways to change unhelpful thinking. After six months, 23% were still depressed, compared with 53% without the programme.',
    },
    citation: 'Rahman A, et al. Lancet 2008;372:902–909',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2603063',
  },
  {
    region: 'pk',
    title: { ps: 'په پېښور کې د PM+ څېړنه', ur: 'پشاور میں PM+ تحقیق', en: 'Problem Management Plus in Peshawar' },
    summary: {
      ps: 'د نړیوال روغتیا سازمان دا پروګرام په پېښور کې وازمویل شو. روزل شویو عامو مرستندویانو پنځه ناستې وکړې، او د خفګان او اندېښنې نښې په ډاګه کمې شوې.',
      ur: 'عالمی ادارۂ صحت کا یہ پروگرام پشاور میں آزمایا گیا۔ تربیت یافتہ عام مددگاروں نے پانچ نشستیں کیں، اور ڈپریشن اور پریشانی کی علامات واضح طور پر کم ہوئیں۔',
      en: 'This WHO programme was tested in a randomised trial in Peshawar. Trained lay helpers gave five sessions, and symptoms of depression and anxiety fell more than with usual care after three months.',
    },
    citation: 'Rahman A, et al. JAMA 2016;316(24):2609–2617',
    url: 'https://www.who.int/news-room/feature-stories/detail/who-behavioural-intervention-shows-promise-for-treating-depression-and-anxiety-in-conflict-affected-areas',
  },
  {
    region: 'pk',
    title: { ps: 'په پاکستان کې د ماهرانو کمښت', ur: 'پاکستان میں ماہرین کی کمی', en: 'Too few specialists in Pakistan' },
    summary: {
      ps: 'په پاکستان کې د هرو ۱۰۰،۰۰۰ کسانو لپاره شاوخوا ۰.۱۹ رواني ډاکټران دي. ځکه ساده، وړیا او په خپله ژبه وسایل مهم دي.',
      ur: 'پاکستان میں ہر ایک لاکھ افراد کے لیے تقریباً ۰.۱۹ ماہرِ نفسیات (سائیکاٹرسٹ) ہیں۔ اسی لیے آسان، مفت اور اپنی زبان میں وسائل اہم ہیں۔',
      en: 'Pakistan has about 0.19 psychiatrists per 100,000 people. That is why simple, free tools in local languages matter.',
    },
    citation: 'Thompson AM, Saleem SM. Frontiers in Health Services 2025 (opinion article, citing Sikander S, Lancet Psychiatry 2020)',
    url: 'https://www.frontiersin.org/articles/10.3389/frhs.2024.1471528/full',
  },
  {
    region: 'world',
    title: { ps: 'د نړیوال روغتیا سازمان راپور', ur: 'عالمی ادارۂ صحت کی رپورٹ', en: 'WHO World Mental Health Report' },
    summary: {
      ps: 'په ۲۰۱۹ کې نږدې یو میلیارد خلک له ذهني ستونزې سره ژوند کاوه. په ټیټ عاید هېوادونو کې یوازې ۳٪ خلکو ته د خفګان بنسټیزه درملنه رسېږي.',
      ur: '۲۰۱۹ میں تقریباً ایک ارب لوگ کسی ذہنی مسئلے کے ساتھ جی رہے تھے۔ کم آمدنی والے ممالک میں ڈپریشن کے صرف ۳٪ مریضوں کو بنیادی علاج ملتا ہے۔',
      en: 'In 2019 nearly one billion people lived with a mental disorder. In lower-income countries only 3% of people with depression get even basic adequate care.',
    },
    citation: 'World Health Organization, 2022',
    url: 'https://www.who.int/news/item/17-06-2022-who-highlights-urgent-need-to-transform-mental-health-and-mental-health-care',
  },
  {
    region: 'world',
    title: { ps: 'د دوستۍ چوکۍ (Friendship Bench)', ur: 'فرینڈشپ بینچ', en: 'The Friendship Bench' },
    summary: {
      ps: 'په زیمبابوې کې، روزل شوې ټولنیزې نیاګانې خلکو ته غوږ نیسي. شپږ میاشتې وروسته یوازې ۱۴٪ کې د خفګان نښې پاتې وې، په عادي پاملرنه کې ۵۰٪.',
      ur: 'زمبابوے میں تربیت یافتہ کمیونٹی نانیاں لوگوں کی بات سنتی ہیں۔ چھ ماہ بعد صرف ۱۴٪ میں ڈپریشن کی علامات باقی تھیں، عام علاج میں ۵۰٪۔',
      en: 'In Zimbabwe, trained community grandmothers listen and help. After six months, 14% still had depression symptoms, compared with 50% with usual care.',
    },
    citation: 'Chibanda D, et al. JAMA 2016;316(24):2618–2626',
    url: 'https://www.lshtm.ac.uk/newsevents/news/2016/friendship_bench_therapy_reduced_anxiety_depression.html',
  },
  {
    region: 'world',
    title: { ps: 'موبایل ایپونه او ذهني روغتیا', ur: 'موبائل ایپس اور ذہنی صحت', en: 'Smartphone apps and mental health' },
    summary: {
      ps: 'د ۶۶ څېړنو بیاکتنې وموندله چې ایپونه کولی شي د خفګان او اندېښنې نښې یو څه کمې کړي. دوی د ډاکټر ځای نه نیسي، خو ګټور ملاتړ کېدای شي.',
      ur: '۶۶ تحقیقات کے جائزے سے معلوم ہوا کہ ایپس ڈپریشن اور پریشانی کی علامات کو کچھ کم کر سکتی ہیں۔ یہ ڈاکٹر کا متبادل نہیں، لیکن مفید سہارا ہو سکتی ہیں۔',
      en: 'A review of 66 trials found apps can modestly reduce symptoms of depression and anxiety. They do not replace a doctor, but can be a useful support.',
    },
    citation: 'Linardon J, et al. World Psychiatry 2019;18(3):325–336',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6732686',
  },
];
