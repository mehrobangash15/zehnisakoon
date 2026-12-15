// ZehniSakoon — Trilingual translations
// Written in SIMPLE everyday language that common KP people can understand
// No medical jargon — plain Pashto, plain Urdu, simple English

export type Language = 'ps' | 'ur' | 'en';

export const translations = {
  // ========== APP GENERAL ==========
  appName: {
    ps: 'ذہنی سکون',
    ur: 'ذہنی سکون',
    en: 'ZehniSakoon',
  },
  tagline: {
    ps: 'ستاسو د ذهن ساتنه، ستاسو په ژبه',
    ur: 'آپ کے ذہن کی دیکھ بھال، آپ کی زبان میں',
    en: 'Taking care of your mind, in your language',
  },
  home: {
    ps: 'کور',
    ur: 'گھر',
    en: 'Home',
  },
  back: {
    ps: 'شاته',
    ur: 'واپس',
    en: 'Back',
  },
  next: {
    ps: 'بل',
    ur: 'اگلا',
    en: 'Next',
  },
  yes: {
    ps: 'هو',
    ur: 'ہاں',
    en: 'Yes',
  },
  no: {
    ps: 'نه',
    ur: 'نہیں',
    en: 'No',
  },
  close: {
    ps: 'بند کړئ',
    ur: 'بند کریں',
    en: 'Close',
  },

  // ========== MAIN MENU ==========
  menuCheckYourself: {
    ps: 'خپل حال وګورئ',
    ur: 'اپنا حال جانیں',
    en: 'Check how you feel',
  },
  menuCheckYourselfDesc: {
    ps: 'چند سوالونو ته ځواب ورکړئ او وپوهیږئ چې تاسو سره څه کیږی',
    ur: 'چند سوالوں کے جواب دیں اور جانیں کہ آپ کو کیا ہو رہا ہے',
    en: 'Answer a few questions and find out what is happening with you',
  },
  menuExercises: {
    ps: 'د سکون مشقې',
    ur: 'سکون کی مشقیں',
    en: 'Peace exercises',
  },
  menuExercisesDesc: {
    ps: 'ساده مشقې چې تاسو سمدستي ښه احساس وکړئ',
    ur: 'آسان مشقیں جو آپ کو فوراً اچھا محسوس کرائیں',
    en: 'Simple exercises that make you feel better right away',
  },
  menuMoodTracker: {
    ps: 'نن تاسو څنګه یاست؟',
    ur: 'آج آپ کیسے ہیں؟',
    en: 'How are you today?',
  },
  menuMoodTrackerDesc: {
    ps: 'هره ورځ خپل حال ولیکئ — وروسته ګټه لری',
    ur: 'ہر روز اپنا حال لکھیں — بعد میں فائدہ ہوگا',
    en: 'Write how you feel each day — it helps later',
  },
  menuLibrary: {
    ps: 'پوهه او معلومات',
    ur: 'سمجھ اور معلومات',
    en: 'Understanding & information',
  },
  menuLibraryDesc: {
    ps: 'د ذهني ناروغیو په اړه ساده معلومات — پرته له ډاکټري ژبې',
    ur: 'ذہنی بیماریوں کے بارے میں آسان معلومات — ڈاکٹری زبان کے بغیر',
    en: 'Simple info about mental health — no doctor language',
  },
  menuCrisis: {
    ps: 'فوری مرسته',
    ur: 'فوری مدد',
    en: 'Emergency help',
  },
  menuCrisisDesc: {
    ps: 'که تاسو یا چا ته فوری مرسته پکار وی — همدلته زنګ ووهئ',
    ur: 'اگر آپ یا کسی کو فوری مدد چاہیے — یہاں سے فون کریں',
    en: 'If you or someone needs help right now — call from here',
  },
  menuProfessional: {
    ps: 'مسلکي مرسته',
    ur: 'پیشہ ورانہ مدد',
    en: 'Professional help',
  },
  menuProfessionalDesc: {
    ps: 'له ماهر سره اړیکه (جوړېږي)',
    ur: 'ماہر سے رابطہ (زیرِ تیاری)',
    en: 'Connecting with experts (in development)',
  },
  menuResearch: {
    ps: 'څېړنه',
    ur: 'تحقیق',
    en: 'Research',
  },
  menuResearchDesc: {
    ps: 'هغه څېړنې چې دا ایپ پرې ولاړ دی',
    ur: 'وہ تحقیق جس پر یہ ایپ بنی ہے',
    en: 'The research this app is built on',
  },

  // ========== LANGUAGE SELECTOR ==========
  selectLanguage: {
    ps: 'خپله ژبه غوره کړئ',
    ur: 'اپنی زبان چنیں',
    en: 'Choose your language',
  },
  pashto: {
    ps: 'پښتو',
    ur: 'پشتو',
    en: 'Pashto',
  },
  urdu: {
    ps: 'اردو',
    ur: 'اردو',
    en: 'Urdu',
  },
  english: {
    ps: 'انګلیسي',
    ur: 'انگریزی',
    en: 'English',
  },

  // ========== SCREENING (PHQ-9 simplified) ==========
  screeningTitle: {
    ps: 'خپل حال وګورئ',
    ur: 'اپنا حال جانیں',
    en: 'Check how you feel',
  },
  screeningIntro: {
    ps: 'دا چند ساده سوالونه دي. صحیح یا غلط ځواب نشته — ساده خبره وکړئ چې تاسو سره څه کیږی.',
    ur: 'یہ چند آسان سوالات ہیں۔ کوئی صحیح یا غلط جواب نہیں — بس بتائیں کہ آپ کو کیا ہو رہا ہے۔',
    en: 'These are a few simple questions. There is no right or wrong answer — just tell how you are feeling.',
  },
  screeningQ1: {
    ps: 'په تیرو دوو اونیو کې، تاسو ډیر خفه یا غمجن احساس کوئ؟',
    ur: 'پچھلے دو ہفتوں میں، کیا آپ بہت اداس یا غمگین محسوس کرتے ہیں؟',
    en: 'In the last two weeks, do you feel very sad or down?',
  },
  screeningQ2: {
    ps: 'هغه شیان چې مخکې تاسو خوشحالوو، اوس هم خوشحالوی؟',
    ur: 'جو چیزیں پہلے آپ کو خوش کرتی تھیں، کیا اب بھی خوش کرتی ہیں؟',
    en: 'Things that used to make you happy — do they still make you happy?',
  },
  screeningQ3: {
    ps: 'خوب سره ستونزه لرئ؟ ډیر خوب کیږی یا بالکل نه کیږی؟',
    ur: 'نیند میں مسئلہ ہے؟ بہت زیادہ نیند آتی ہے یا بالکل نہیں آتی؟',
    en: 'Having trouble with sleep? Too much sleep or no sleep at all?',
  },
  screeningQ4: {
    ps: 'ډیر ستړی احساس کوئ، حتی چې هیڅ کار نه وی کړی؟',
    ur: 'بہت تھکاوٹ محسوس ہوتی ہے، چاہے کچھ کام نہ کیا ہو؟',
    en: 'Feeling very tired, even when you have done nothing?',
  },
  screeningQ5: {
    ps: 'په خپل ځان ناخوښه یاست؟ فکر کوئ چې تاسو بې فایدې یاست؟',
    ur: 'اپنے آپ سے ناخوش ہیں؟ سوچتے ہیں کہ آپ بیکار ہیں؟',
    en: 'Unhappy with yourself? Feel like you are useless?',
  },
  screeningQ6: {
    ps: 'په کوم شی تمرکز کول ستونزمن دی؟ لکه ټي وی کتل یا خبرې اوریدل؟',
    ur: 'کسی چیز پر دھیان لگانا مشکل ہے؟ جیسے ٹی وی دیکھنا یا باتیں سننا؟',
    en: 'Hard to focus on things? Like watching TV or listening to people?',
  },
  screeningQ7: {
    ps: 'ډیر ویره یا پریشانی لرئ — بې سببه؟',
    ur: 'بہت ڈر یا پریشانی ہے — بغیر کسی وجہ کے؟',
    en: 'A lot of fear or worry — for no reason?',
  },
  screeningQ8: {
    ps: 'زړه درباندې تیزیږی، ساه نیولی ستونزمنه ده، یا بدن ریږی؟',
    ur: 'دل تیز دھڑکتا ہے، سانس لینا مشکل ہے، یا جسم کانپتا ہے؟',
    en: 'Heart beats fast, hard to breathe, or body shakes?',
  },
  screeningQ9: {
    ps: 'کومه داسې بده خبره تاسو سره پیښه شوې چې بیا بیا یادیږی؟',
    ur: 'کوئی ایسا برا واقعہ ہوا ہے جو بار بار یاد آتا ہے؟',
    en: 'Did something bad happen to you that keeps coming back in your mind?',
  },

  // Answer options (simplified 4-point scale)
  answerNever: {
    ps: 'نه، هیڅکله',
    ur: 'نہیں، بالکل نہیں',
    en: 'No, not at all',
  },
  answerSometimes: {
    ps: 'کله کله',
    ur: 'کبھی کبھی',
    en: 'Sometimes',
  },
  answerOften: {
    ps: 'ډیری وختونه',
    ur: 'اکثر',
    en: 'Often',
  },
  answerAlways: {
    ps: 'هره ورځ',
    ur: 'ہر روز',
    en: 'Every day',
  },

  // ========== RESULTS ==========

  // (Old exercise*/result* strings removed in v3.1: unused, and they promised
  //  outcomes or suggested replacing thoughts with "good" ones.)

  breatheIn: {
    ps: 'ساه دننه کړئ',
    ur: 'سانس اندر لیں',
    en: 'Breathe in',
  },
  holdBreath: {
    ps: 'ونیسئ',
    ur: 'روکیں',
    en: 'Hold',
  },
  breatheOut: {
    ps: 'ساه بهر کړئ',
    ur: 'سانس باہر نکالیں',
    en: 'Breathe out',
  },

  // ========== MOOD TRACKER ==========
  moodHow: {
    ps: 'نن تاسو څنګه احساس کوئ؟',
    ur: 'آج آپ کیسا محسوس کر رہے ہیں؟',
    en: 'How do you feel today?',
  },
  moodGreat: {
    ps: 'ډیر ښه',
    ur: 'بہت اچھا',
    en: 'Very good',
  },
  moodGood: {
    ps: 'ښه',
    ur: 'اچھا',
    en: 'Good',
  },
  moodOkay: {
    ps: 'ټیک ټاک',
    ur: 'ٹھیک ٹھاک',
    en: 'Okay',
  },
  moodBad: {
    ps: 'خراب',
    ur: 'خراب',
    en: 'Bad',
  },
  moodTerrible: {
    ps: 'ډیر خراب',
    ur: 'بہت خراب',
    en: 'Very bad',
  },
  moodSaved: {
    ps: 'ثبت شو! مننه.',
    ur: 'محفوظ ہو گیا! شکریہ۔',
    en: 'Saved! Thank you.',
  },
  moodHistory: {
    ps: 'تیر ورځې',
    ur: 'پچھلے دن',
    en: 'Past days',
  },

  // ========== CRISIS ==========
  crisisTitle: {
    ps: 'فوری مرسته پکار ده؟',
    ur: 'فوری مدد چاہیے؟',
    en: 'Need help right now?',
  },
  crisisMessage: {
    ps: 'که تاسو یا ستاسو څوک په خطر کې دی — اوس زنګ ووهئ. شرم نشته. مرسته غوښتل طاقت ده.',
    ur: 'اگر آپ یا آپ کا کوئی خطرے میں ہے — ابھی فون کریں۔ شرم نہیں۔ مدد مانگنا طاقت ہے۔',
    en: 'If you or someone is in danger — call now. No shame. Asking for help is strength.',
  },
  crisisCall: {
    ps: 'زنګ ووهئ',
    ur: 'فون کریں',
    en: 'Call now',
  },
  crisisHumraaz: {
    ps: 'همراز — حکومتي مرسته (۱۱۶۶)',
    ur: 'ہمراز — حکومتی مدد (۱۱۶۶)',
    en: 'Humraaz — Government helpline (1166)',
  },
  crisisRozan: {
    ps: 'روزن — د ښځو او ماشومانو مرسته',
    ur: 'روزن — خواتین اور بچوں کی مدد',
    en: 'Rozan — Help for women and children',
  },
  crisisEmergency: {
    ps: 'ایمرجنسي (۱۱۲۲)',
    ur: 'ایمرجنسی (۱۱۲۲)',
    en: 'Emergency (1122)',
  },

  // ========== PROFESSIONAL PORTAL ==========
  profTitle: {
    ps: 'د ماهرینو پورټل',
    ur: 'ماہرین کا پورٹل',
    en: 'Professional portal',
  },
  profLogin: {
    ps: 'ننوتل',
    ur: 'لاگ ان',
    en: 'Log in',
  },
  profRegister: {
    ps: 'نوی حساب',
    ur: 'نیا اکاؤنٹ',
    en: 'Register',
  },
  profDashboard: {
    ps: 'ډشبورډ',
    ur: 'ڈیش بورڈ',
    en: 'Dashboard',
  },
  profAppointments: {
    ps: 'ملاقاتونه',
    ur: 'ملاقاتیں',
    en: 'Appointments',
  },
  profPatients: {
    ps: 'ناروغان',
    ur: 'مریض',
    en: 'Patients',
  },

  // ========== LIBRARY ==========
  libDepression: {
    ps: 'خفګان څه دی؟',
    ur: 'اداسی کیا ہے؟',
    en: 'What is sadness/depression?',
  },
  libDepressionDesc: {
    ps: 'کله چې سړی ډیره موده خفه وی، په هیڅ شی خوشحاله نه شی، تودوخه نه لری — دا خفګان دی. دا ناروغی ده، ضعفی نه ده. علاج کیدلی شی.',
    ur: 'جب انسان بہت دیر سے اداس ہو، کسی چیز میں خوشی نہ آئے، دل نہ لگے — یہ اداسی کی بیماری ہے۔ یہ کمزوری نہیں ہے۔ علاج ہو سکتا ہے۔',
    en: 'When someone is sad for a long time, nothing makes them happy, they have no energy — this is depression. It is a sickness, not weakness. It can be treated.',
  },
  libAnxiety: {
    ps: 'پریشانی او ویره',
    ur: 'پریشانی اور ڈر',
    en: 'Worry and fear',
  },
  libAnxietyDesc: {
    ps: 'بې سببه ډیر ویره، زړه تیزیدل، ساه نیولو کې ستونزه — دا عام ده او درملنه لری.',
    ur: 'بغیر وجہ بہت ڈر، دل کا تیز دھڑکنا، سانس لینے میں مسئلہ — یہ عام ہے اور علاج ہو سکتا ہے۔',
    en: 'Too much fear for no reason, fast heartbeat, trouble breathing — this is common and treatable.',
  },
  libPTSD: {
    ps: 'بده یادونه (صدمه)',
    ur: 'بری یادیں (صدمہ)',
    en: 'Bad memories (trauma)',
  },
  libPTSDDesc: {
    ps: 'که کومه بده پیښه شوې وی — جنګ، زلزله، تاوتریخوالی — او بیا بیا یادیږی، خوبونو کې راځی — دا علاج کیدلی شی.',
    ur: 'اگر کوئی برا واقعہ ہوا ہو — جنگ، زلزلہ، تشدد — اور بار بار یاد آتا ہو، خوابوں میں آتا ہو — اس کا علاج ہو سکتا ہے۔',
    en: 'If a bad event happened — war, earthquake, violence — and it keeps coming back, in nightmares — this can be treated.',
  },
  libStigma: {
    ps: 'خلک به څه ووایی؟',
    ur: 'لوگ کیا کہیں گے؟',
    en: 'What will people say?',
  },
  libStigmaDesc: {
    ps: 'ډیری خلک فکر کوی چې ذهنی ناروغی شرم ده. دا غلط دی. دا د بدن ناروغی ده لکه شکر یا فشارِ خون. علاج حق دی، شرم نه ده.',
    ur: 'بہت لوگ سوچتے ہیں کہ ذہنی بیماری شرم کی بات ہے۔ یہ غلط ہے۔ یہ جسم کی بیماری ہے جیسے شوگر یا بلڈ پریشر۔ علاج حق ہے، شرم نہیں۔',
    en: 'Many people think mental illness is shameful. This is wrong. It is a body sickness like diabetes or blood pressure. Treatment is a right, not a shame.',
  },

  // ========== MISC ==========
  tryAgain: {
    ps: 'بیا وکړئ',
    ur: 'دوبارہ کریں',
    en: 'Try Again',
  },
  start: {
    ps: 'شروع کړئ',
    ur: 'شروع کریں',
    en: 'Start',
  },
  stop: {
    ps: 'ودریږئ',
    ur: 'رکیں',
    en: 'Stop',
  },
  rounds: {
    ps: 'مرتبه',
    ur: 'مرتبہ',
    en: 'rounds',
  },
  sleep: {
    ps: 'خوب',
    ur: 'نیند',
    en: 'Sleep',
  },
  anger: {
    ps: 'غوسه',
    ur: 'غصہ',
    en: 'Anger',
  },

  // ========== EXERCISE SHORT KEYS ==========
  exBreathing: {
    ps: 'ساه اخیستل',
    ur: 'سانس کی مشق',
    en: 'Breathing exercise',
  },
  exBreathingDesc: {
    ps: 'ورو او په آرامۍ ساه — ساه بندولو ته اړتیا نشته',
    ur: 'آہستہ، آرام دہ سانس — سانس روکنے کی ضرورت نہیں',
    en: 'Slow, comfortable breathing — no breath-holding',
  },
  exGrounding: {
    ps: 'خپل ځان سره حاضر شئ',
    ur: 'اپنے آپ کو حاضر کریں',
    en: 'Come back to the present',
  },
  exGroundingDesc: {
    ps: '۵-۴-۳-۲-۱ — شاوخوا ته د پام اړولو تمرین',
    ur: '۵-۴-۳-۲-۱ — اپنے اردگرد پر توجہ کی مشق',
    en: '5-4-3-2-1 — notice what is around you',
  },
  exMuscle: {
    ps: 'بدن ارامول',
    ur: 'جسم کو آرام دیں',
    en: 'Relax your body',
  },
  exMuscleDesc: {
    ps: 'عضلات په نرمۍ ټینګ او بیا خلاص کړئ',
    ur: 'پٹھوں کو نرمی سے سخت کریں، پھر ڈھیلا چھوڑیں',
    en: 'Gently tense, then release, one muscle group at a time',
  },
  exThinking: {
    ps: 'خپل فکرونه وڅېړئ',
    ur: 'اپنی سوچ کا جائزہ لیں',
    en: 'Look at a thought again',
  },
  exThinkingDesc: {
    ps: 'شواهد وګورئ او یو متوازن نظر پیدا کړئ',
    ur: 'ثبوت دیکھیں اور ایک متوازن نظریہ تلاش کریں',
    en: 'Check the evidence and find a more balanced view',
  },

  // ========== MOOD TRACKER SHORT KEYS ==========
  moodVeryGood: {
    ps: 'ډیر ښه',
    ur: 'بہت اچھا',
    en: 'Very good',
  },
  moodVeryBad: {
    ps: 'ډیر خراب',
    ur: 'بہت خراب',
    en: 'Very bad',
  },

  // ========== FOOTER ==========
  madeFor: {
    ps: 'د خیبر پښتونخوا د خلکو لپاره جوړ شوی',
    ur: 'خیبر پختونخوا کے لوگوں کے لیے بنایا گیا',
    en: 'Made for the people of Khyber Pakhtunkhwa',
  },
  offlineReady: {
    ps: 'بې انټرنېټه هم کار کوی',
    ur: 'بغیر انٹرنیٹ بھی کام کرتا ہے',
    en: 'Works without internet too',
  },
  free: {
    ps: 'وړیا — مفت',
    ur: 'مفت',
    en: 'Free',
  },
} as const;

export type TranslationKey = keyof typeof translations;

/** Look up a key; unknown keys fall back to the key itself so a typo is visible, not blank. */
export function t(key: TranslationKey | string, lang: Language): string {
  const entry = (translations as Record<string, Record<Language, string>>)[key];
  return entry?.[lang] ?? entry?.en ?? key;
}
