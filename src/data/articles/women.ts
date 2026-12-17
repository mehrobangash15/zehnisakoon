import { Article, WHO } from './types';

const D = '2026-12-14';
const base = { cat: 'women' as const, date: D, clinicallyReviewed: false };

export const WOMEN: Article[] = [
  {
    ...base, id: 'family-pressure', refs: [WHO.stress],
    title: { ps: 'د کورنۍ فشار', ur: 'خاندانی دباؤ', en: 'Family pressure' },
    summary: {
      ps: 'ډېرې ښځې د کور، خسرګنۍ او ټولنې ډېرې هیلې پر غاړه لري. دا فشار ستړیا، غوسه یا خپګان راوړي. ستاسو احساسات ریښتیني او مهم دي.',
      ur: 'بہت سی خواتین گھر، سسرال اور معاشرے کی بہت سی توقعات اٹھاتی ہیں۔ یہ دباؤ تھکن، غصہ یا اداسی لا سکتا ہے۔ آپ کے احساسات حقیقی اور اہم ہیں۔',
      en: 'Many women carry heavy expectations from home, in-laws and society. This pressure can bring exhaustion, anger or sadness. Your feelings are real and they matter.',
    },
    tips: {
      ps: '• هره ورځ د ځان لپاره لږ وخت وساتئ، حتی که لس دقیقې وي.\n• له یوه باوري کس سره خپل زړه خالي کړئ: خور، ملګرې یا خپلوانه.\n• "نه" ویل زده کړئ، په نرمۍ او درناوي.\n• کارونه وویشئ؛ تاسو اړتیا نه لرئ چې هر څه یوازې وکړئ.',
      ur: '• روزانہ اپنے لیے کچھ وقت رکھیں، چاہے دس منٹ ہی ہوں۔\n• کسی قابلِ اعتماد سے دل کی بات کریں: بہن، سہیلی یا رشتہ دار۔\n• نرمی اور احترام سے "نہیں" کہنا سیکھیں۔\n• کام بانٹیں؛ ہر کام اکیلے کرنا ضروری نہیں۔',
      en: '• Keep a little time for yourself each day, even ten minutes.\n• Share what you feel with someone you trust: a sister, friend or relative.\n• Practise saying “no” kindly and respectfully.\n• Share tasks; you do not have to do everything alone.',
    },
  },
  {
    ...base, id: 'marriage-stress', refs: [WHO.stress],
    title: { ps: 'د واده فشار', ur: 'شادی سے متعلق دباؤ', en: 'Marriage-related stress' },
    summary: {
      ps: 'د واده پرېکړې، نوې کورنۍ ته تلل یا په واده کې ستونزې کولی شي ډېر فشار راوړي. د دې په اړه خبرې کول د شرم خبره نه ده.',
      ur: 'شادی کے فیصلے، نئے گھر میں جانا یا شادی میں مسائل بہت دباؤ لا سکتے ہیں۔ اس بارے میں بات کرنا شرم کی بات نہیں۔',
      en: 'Decisions about marriage, moving into a new family, or problems within a marriage can bring a lot of stress. Talking about it is nothing to be ashamed of.',
    },
    tips: {
      ps: '• خپلې اندېښنې په آرام وخت کې، په "زه" جملو بیان کړئ: "زه خپه یم کله چې...".\n• له یوه باوري مشر یا مشاور څخه مرسته وغواړئ.\n• خپلې روغتیا، خوب او ملګرتیاوو ته پام وساتئ.',
      ur: '• اپنی پریشانی پرسکون وقت میں "میں" والے جملوں میں بتائیں: "مجھے دکھ ہوتا ہے جب...".\n• کسی قابلِ اعتماد بزرگ یا کونسلر سے مدد لیں۔\n• اپنی صحت، نیند اور دوستیوں کا خیال رکھیں۔',
      en: '• Share worries at a calm time using “I” sentences: “I feel hurt when...”.\n• Ask a trusted elder or counsellor for help.\n• Look after your health, sleep and friendships.',
    },
  },
  {
    ...base, id: 'emotional-abuse', refs: [WHO.vaw],
    title: { ps: 'احساساتي ناوړه چلند', ur: 'جذباتی زیادتی', en: 'Emotional abuse' },
    summary: {
      ps: 'دوامداره سپکاوی، ګواښ، کنټرول، له کورنۍ او ملګرو جلا کول یا پیسو ته لاسرسی بندول احساساتي ناوړه چلند دی. دا ستاسو ګناه نه ده.',
      ur: 'مسلسل تذلیل، دھمکیاں، کنٹرول، گھر والوں اور دوستوں سے الگ کرنا یا پیسوں تک رسائی روکنا جذباتی زیادتی ہے۔ یہ آپ کا قصور نہیں۔',
      en: 'Constant insults, threats, control, cutting you off from family and friends, or blocking access to money are emotional abuse. It is not your fault.',
    },
    tips: {
      ps: '• له یوه باوري کس ته ووایاست چې څه پېښیږي.\n• مهمې پېښې په یوه خوندي ځای کې ولیکئ.\n• له ښځو سره د مرستې لاین ته زنګ ووهئ (لاندې یې وګورئ).',
      ur: '• کسی قابلِ اعتماد شخص کو بتائیں کہ کیا ہو رہا ہے۔\n• اہم واقعات کسی محفوظ جگہ لکھ لیں۔\n• خواتین کی ہیلپ لائن پر کال کریں (نیچے دیکھیں)۔',
      en: '• Tell someone you trust what is happening.\n• Note important incidents somewhere safe.\n• Call a women’s helpline (see below).',
    },
  },
  {
    ...base, id: 'domestic-violence', updated: '2026-12-15', refs: [WHO.vaw],
    title: { ps: 'کورني تاوتریخوالی', ur: 'گھریلو تشدد', en: 'Domestic violence' },
    summary: {
      ps: 'وهل، ټکول، جنسي زور یا د ژوند ګواښ جرم دی. تاسو د خوندیتوب حق لرئ. که همدا اوس په خطر کې یاست، ۱۵ یا ۱۱۲۲ ته زنګ ووهئ.',
      ur: 'مارنا پیٹنا، جنسی زبردستی یا جان کی دھمکی جرم ہے۔ آپ کو تحفظ کا حق ہے۔ اگر ابھی خطرے میں ہیں تو ۱۵ یا ۱۱۲۲ پر کال کریں۔',
      en: 'Hitting, sexual force or threats to your life are crimes. You have a right to be safe. If you are in danger now, call 15 or 1122.',
    },
    tips: {
      ps: '• یو خوندي پلان جوړ کړئ: که اړتیا شوه چېرته ځئ، او څوک مرسته کوي.\n• مهم اسناد (شناختي کارت)، لږې پیسې او ټیلیفون نمبرونه په یو ځای کې وساتئ.\n• بولو هیلپ لاین (KP) قانوني مرسته، مشوره او پناه ځای ته لېږل وړاندې کوي.\n• که څوک ستاسو ټیلیفون ګوري، د «ژر وتل» تڼۍ وکاروئ او وروسته د براوزر تاریخ پاک کړئ.',
      ur: '• حفاظتی منصوبہ بنائیں: ضرورت ہو تو کہاں جائیں گی اور کون مدد کرے گا۔\n• اہم کاغذات (شناختی کارڈ)، کچھ پیسے اور فون نمبر ایک جگہ رکھیں۔\n• بولو ہیلپ لائن (کے پی) قانونی مدد، مشاورت اور پناہ گاہ تک رہنمائی دیتی ہے۔\n• اگر کوئی آپ کا فون دیکھتا ہے تو «فوری باہر نکلیں» بٹن استعمال کریں اور بعد میں براؤزر کی ہسٹری صاف کریں۔',
      en: '• Make a safety plan: where you would go and who would help.\n• Keep key documents (ID card), some money and phone numbers in one place.\n• Bolo Helpline (KP) offers legal aid, counselling and shelter referral.\n• If someone checks your phone, use the Quick Exit button and clear your browser history afterwards.',
    },
  },
  {
    ...base, id: 'postpartum', updated: '2026-12-15', refs: [WHO.maternal, WHO.thinkingHealthy],
    title: { ps: 'له زېږون وروسته احساسات', ur: 'زچگی کے بعد جذباتی صحت', en: 'Emotional wellbeing after childbirth' },
    summary: {
      ps: 'له زېږون وروسته څو ورځې ژړا او بدلېدونکی مزاج عام دي. خو که خپګان له دوو اونیو زیات دوام وکړي، یا د ماشوم پاملرنه ګرانه شي، دا یوه درملېدونکې ستونزه کېدای شي. په کلیوالي پاکستان کې په یوه څېړنه کې، "د روغ فکر پروګرام" چې لیډي هیلټ ورکرانو وړاندې کړ، د ډېرو میندو خفګان کم کړ.',
      ur: 'زچگی کے بعد چند دن رونا اور موڈ بدلنا عام ہے۔ لیکن اگر اداسی دو ہفتوں سے زیادہ رہے، یا بچے کی دیکھ بھال مشکل ہو جائے تو یہ قابلِ علاج مسئلہ ہو سکتا ہے۔ دیہی پاکستان کی ایک تحقیق میں لیڈی ہیلتھ ورکرز کے ذریعے دیے گئے "سوچ صحت مند پروگرام" سے بہت سی ماؤں کا ڈپریشن کم ہوا۔',
      en: 'Tears and mood swings for a few days after birth are common. But if sadness lasts more than two weeks, or caring for the baby becomes very hard, it may be a treatable condition. In a study in rural Pakistan, the Thinking Healthy Programme, delivered by Lady Health Workers, reduced depression for many mothers.',
    },
    tips: {
      ps: '• کله چې ماشوم ویده وي، تاسو هم آرام وکړئ.\n• له کورنۍ څخه د ماشوم او کور په کارونو کې مرسته وغواړئ.\n• له لیډي هیلټ ورکر یا ډاکټر سره خپل احساسات شریک کړئ.',
      ur: '• جب بچہ سوئے، آپ بھی آرام کریں۔\n• بچے اور گھر کے کاموں میں گھر والوں سے مدد مانگیں۔\n• لیڈی ہیلتھ ورکر یا ڈاکٹر سے اپنے احساسات کی بات کریں۔',
      en: '• Rest when the baby sleeps.\n• Ask family for help with the baby and housework.\n• Talk about your feelings with a Lady Health Worker or doctor.',
    },
    help: {
      ps: 'که د ځان یا ماشوم ته د زیان فکرونه درته راشي، همدا اوس ډاکټر ته لاړ شئ یا ۱۱۲۲ ته زنګ ووهئ.',
      ur: 'اگر خود کو یا بچے کو نقصان پہنچانے کے خیالات آئیں تو فوراً ڈاکٹر کے پاس جائیں یا ۱۱۲۲ پر کال کریں۔',
      en: 'If you have thoughts of harming yourself or your baby, see a doctor straight away or call 1122.',
    },
  },
  {
    ...base, id: 'pregnancy-anxiety', refs: [WHO.maternal],
    title: { ps: 'د امیدوارۍ اندېښنه', ur: 'حمل کے دوران پریشانی', en: 'Anxiety during pregnancy' },
    summary: {
      ps: 'د امیدوارۍ پر مهال د ماشوم، زېږون یا راتلونکي په اړه اندېښنه عامه ده. کله چې اندېښنه ډېره شي او خوب یا خوراک خراب کړي، مرسته پکار ده.',
      ur: 'حمل کے دوران بچے، زچگی یا مستقبل کی فکر عام ہے۔ جب فکر بہت بڑھ جائے اور نیند یا کھانا متاثر ہو تو مدد ضروری ہے۔',
      en: 'Worry about the baby, birth or the future is common in pregnancy. When it becomes overwhelming or affects sleep or eating, help is needed.',
    },
    tips: {
      ps: '• منظم معاینات وکړئ او خپلې پوښتنې ولیکئ.\n• ورو او آرامه ساه واخلئ (د ساه پوکاڼي).\n• له نورو میندو یا باوري ښځو سره خبرې وکړئ.',
      ur: '• باقاعدہ معائنے کرائیں اور اپنے سوالات لکھ کر لے جائیں۔\n• آہستہ اور آرام سے سانس لیں (سانس کے بلبلے)۔\n• دوسری ماؤں یا قابلِ اعتماد خواتین سے بات کریں۔',
      en: '• Attend check-ups and write your questions down.\n• Practise slow, comfortable breathing (Breathing Bubbles).\n• Talk with other mothers or women you trust.',
    },
  },
  {
    ...base, id: 'loneliness-women', refs: [WHO.selfHelp],
    title: { ps: 'یوازیتوب', ur: 'تنہائی', en: 'Loneliness' },
    summary: {
      ps: 'ځینې ښځې له خپلې کورنۍ لرې، یا په کور کې د ډېرو خلکو سره هم یوازې احساسوي. یوازیتوب پر مزاج او روغتیا اغېز کوي.',
      ur: 'کچھ خواتین اپنے میکے سے دور، یا گھر میں بہت لوگوں کے ہوتے ہوئے بھی اکیلا محسوس کرتی ہیں۔ تنہائی موڈ اور صحت پر اثر ڈالتی ہے۔',
      en: 'Some women feel alone far from their own family, or even in a busy household. Loneliness affects mood and health.',
    },
    tips: {
      ps: '• په اونۍ کې یو ځل له یوې ملګرې یا خور سره زنګ یا لیدنه پلان کړئ.\n• د ګاونډ، مدرسې یا ټولنې په یوه ډله کې ګډون وکړئ.\n• هغه کار چې پخوا مو خوښېده بیا پیل کړئ: ګنډل، ګل کاري، لوستل.',
      ur: '• ہفتے میں ایک بار کسی سہیلی یا بہن سے فون یا ملاقات طے کریں۔\n• محلے یا کمیونٹی کے کسی گروپ میں شامل ہوں۔\n• کوئی پرانا شوق پھر سے شروع کریں: سلائی، باغبانی، پڑھنا۔',
      en: '• Plan one call or visit a week with a friend or sister.\n• Join a neighbourhood or community group.\n• Return to something you used to enjoy: sewing, gardening, reading.',
    },
  },
  {
    ...base, id: 'confidence-women', refs: [WHO.selfHelp],
    title: { ps: 'پر ځان باور', ur: 'خود اعتمادی', en: 'Self-confidence' },
    summary: {
      ps: 'پر ځان باور د دې مانا نه لري چې هېڅکله شک ونه لرئ. دا پدې مانا ده چې خپل ارزښت ومنئ، حتی کله چې نور یې نه مني.',
      ur: 'خود اعتمادی کا مطلب یہ نہیں کہ کبھی شک نہ ہو۔ اس کا مطلب ہے اپنی قدر پہچاننا، چاہے دوسرے نہ پہچانیں۔',
      en: 'Self-confidence does not mean never doubting yourself. It means recognising your own worth, even when others do not.',
    },
    tips: {
      ps: '• هره ورځ یو شی ولیکئ چې ښه مو کړی.\n• له ځان سره داسې خبرې وکړئ لکه له یوې ګرانې ملګرې سره.\n• یو نوی کوچنی مهارت زده کړئ.',
      ur: '• ہر روز ایک کام لکھیں جو آپ نے اچھا کیا۔\n• خود سے ایسے بات کریں جیسے کسی پیاری سہیلی سے۔\n• کوئی نیا چھوٹا ہنر سیکھیں۔',
      en: '• Write down one thing you did well each day.\n• Speak to yourself as you would to a dear friend.\n• Learn one small new skill.',
    },
  },
  {
    ...base, id: 'caregiving', refs: [WHO.selfHelp],
    title: { ps: 'د پاملرنې ستړیا', ur: 'دیکھ بھال کا بوجھ', en: 'Caregiving stress' },
    summary: {
      ps: 'د ناروغ، زاړه یا معلول خپلوان پاملرنه ډېره مینه غواړي، خو ستړې کوونکې هم ده. د پاملرنې کوونکي هم پاملرنې ته اړتیا لري.',
      ur: 'بیمار، بزرگ یا معذور رشتہ دار کی دیکھ بھال میں بہت محبت ہے، لیکن یہ تھکا دینے والی بھی ہے۔ دیکھ بھال کرنے والے کو بھی دیکھ بھال کی ضرورت ہے۔',
      en: 'Caring for an ill, elderly or disabled relative is an act of love, and it is also exhausting. Carers need care too.',
    },
    tips: {
      ps: '• کارونه د کورنۍ له نورو غړو سره وویشئ.\n• هره ورځ لنډه وقفه واخلئ.\n• د خپلې روغتیا معاینات مه هېروئ.',
      ur: '• کام گھر کے دوسرے افراد کے ساتھ بانٹیں۔\n• روزانہ مختصر وقفہ لیں۔\n• اپنی صحت کے معائنے نہ بھولیں۔',
      en: '• Share tasks with other family members.\n• Take a short break every day.\n• Do not skip your own health check-ups.',
    },
  },
  {
    ...base, id: 'menopause', refs: [WHO.menopause],
    title: { ps: 'د میاشتنۍ عادت بندېدل او احساسات', ur: 'سن یاس اور جذبات', en: 'Menopause and emotions' },
    summary: {
      ps: 'د میاشتنۍ عادت د بندېدو پر مهال د هورمونونو بدلون کولی شي د خوب ستونزې، تودوخه، چړچړاپن یا خپګان راوړي. دا د ژوند یوه طبیعي مرحله ده، او مرسته شته.',
      ur: 'سن یاس کے دوران ہارمونز کی تبدیلی نیند کے مسائل، گرمی لگنا، چڑچڑاپن یا اداسی لا سکتی ہے۔ یہ زندگی کا ایک فطری مرحلہ ہے، اور مدد دستیاب ہے۔',
      en: 'Hormone changes around menopause can bring sleep problems, hot flushes, irritability or low mood. It is a natural stage of life, and help is available.',
    },
    tips: {
      ps: '• منظم خوب، حرکت او متوازن خواړه مرسته کوي.\n• له ډاکټرې سره د نښو په اړه خبرې وکړئ.\n• له نورو ښځو سره تجربې شریکې کړئ.',
      ur: '• باقاعدہ نیند، حرکت اور متوازن غذا مدد کرتی ہے۔\n• علامات کے بارے میں لیڈی ڈاکٹر سے بات کریں۔\n• دوسری خواتین سے تجربات بانٹیں۔',
      en: '• Regular sleep, movement and balanced meals help.\n• Talk to a doctor about your symptoms.\n• Share experiences with other women.',
    },
  },
  {
    ...base, id: 'financial-independence', refs: [WHO.selfHelp],
    title: { ps: 'مالي خپلواکي او ذهني سکون', ur: 'مالی خود مختاری اور ذہنی سکون', en: 'Financial independence and wellbeing' },
    summary: {
      ps: 'په پیسو یا پرېکړو کې هېڅ ونډه نه لرل کولی شي د بې وسۍ او اندېښنې احساس راوړي. حتی کوچني ګامونه د کنټرول احساس زیاتوي.',
      ur: 'پیسوں یا فیصلوں میں کوئی حصہ نہ ہونا بے بسی اور فکر کا احساس لا سکتا ہے۔ چھوٹے قدم بھی اختیار کا احساس بڑھاتے ہیں۔',
      en: 'Having no say over money or decisions can bring feelings of helplessness and worry. Even small steps can build a sense of control.',
    },
    tips: {
      ps: '• یو کوچنی پس انداز پیل کړئ، که څومره کم هم وي.\n• یو مهارت زده کړئ چې عاید راوړي: ګنډل، آنلاین کار، ښوونه.\n• د خپلو حقونو په اړه معلومات ترلاسه کړئ.',
      ur: '• چھوٹی سی بچت شروع کریں، چاہے کتنی ہی کم ہو۔\n• کوئی آمدنی والا ہنر سیکھیں: سلائی، آن لائن کام، ٹیوشن۔\n• اپنے حقوق کے بارے میں معلومات حاصل کریں۔',
      en: '• Start a small saving, however little.\n• Learn a skill that can earn: tailoring, online work, tutoring.\n• Learn about your rights.',
    },
  },
];
