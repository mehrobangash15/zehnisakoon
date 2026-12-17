import { Article, WHO } from './types';

const D = '2026-12-14';
const base = { cat: 'kp' as const, date: D, clinicallyReviewed: false };

export const KP: Article[] = [
  {
    ...base, id: 'rural', refs: [WHO.disorders],
    title: { ps: 'په کلي کې ذهني روغتیا', ur: 'دیہات میں ذہنی صحت', en: 'Mental health in rural areas' },
    summary: { ps: 'په کلیو کې روغتونونه لرې دي او د ذهني روغتیا په اړه خبرې کول ګران وي. خو مرسته شته: د روغتیا مرکز، لیډي هیلټ ورکر، او د ولسوالۍ روغتون.', ur: 'دیہات میں ہسپتال دور ہوتے ہیں اور ذہنی صحت پر بات کرنا مشکل ہوتا ہے۔ لیکن مدد موجود ہے: بنیادی مرکزِ صحت، لیڈی ہیلتھ ورکر، اور ضلعی ہسپتال۔', en: 'In villages, hospitals are far and talking about mental health can be hard. But help exists: the basic health unit, Lady Health Workers and the district hospital.' },
    tips: { ps: '• خپل ډاکټر ته د خوب، اشتها او مزاج بدلون ووایاست.\n• ټیلیفوني مشوره یوه لار ده چې سفر ته اړتیا نه لري.\n• په حجره یا ګاونډ کې د یو باوري کس سره خبرې وکړئ.', ur: '• ڈاکٹر کو نیند، بھوک اور موڈ کی تبدیلی بتائیں۔\n• فون پر مشورہ ایک ایسا راستہ ہے جس میں سفر نہیں کرنا پڑتا۔\n• حجرے یا محلے میں کسی قابلِ اعتماد سے بات کریں۔', en: '• Tell your doctor about changes in sleep, appetite and mood.\n• Phone counselling is an option that needs no travel.\n• Talk with someone you trust in your hujra or neighbourhood.' },
  },
  {
    ...base, id: 'economic-stress', refs: [WHO.stress],
    title: { ps: 'اقتصادي فشار', ur: 'معاشی دباؤ', en: 'Economic stress' },
    summary: { ps: 'ګرانښت، پور او د کورنۍ د اړتیاوو پوره کول ډېر فشار راوړي. دا فشار عام دی او ستاسو کمزوري نه ده.', ur: 'مہنگائی، قرض اور گھر کی ضروریات پوری کرنا بہت دباؤ لاتا ہے۔ یہ دباؤ عام ہے اور آپ کی کمزوری نہیں۔', en: 'Rising prices, debt and providing for the family bring heavy stress. This pressure is common and is not a personal failing.' },
    tips: { ps: '• لګښتونه ولیکئ او یو ساده بودیجه جوړه کړئ.\n• د حکومتي ملاتړ پروګرامونو په اړه معلومات ترلاسه کړئ.\n• له کورنۍ سره په ښکاره خبرې وکړئ؛ یوازې یې مه زغمئ.', ur: '• اخراجات لکھیں اور سادہ بجٹ بنائیں۔\n• سرکاری امدادی پروگراموں کے بارے میں معلومات لیں۔\n• گھر والوں سے کھل کر بات کریں؛ اکیلے بوجھ نہ اٹھائیں۔', en: '• Write down expenses and make a simple budget.\n• Find out about government support programmes.\n• Talk openly with family; do not carry it alone.' },
  },
  {
    ...base, id: 'unemployment-kp', refs: [WHO.stress],
    title: { ps: 'بې روزګاري او عزت', ur: 'بے روزگاری اور عزتِ نفس', en: 'Unemployment and self-respect' },
    summary: { ps: 'زموږ په ټولنه کې د کورنۍ ساتنه د سړي عزت ګڼل کیږي. کله چې کار نه وي، ډېر سړي شرم او غوسه احساسوي او چا ته نه وايي.', ur: 'ہمارے معاشرے میں گھر چلانا مرد کی عزت سمجھا جاتا ہے۔ جب کام نہ ہو تو بہت سے مرد شرم اور غصہ محسوس کرتے ہیں اور کسی کو نہیں بتاتے۔', en: 'In our society, providing for the family is often tied to a man’s honour. Without work, many men feel shame and anger and tell no one.' },
    tips: { ps: '• ستاسو ارزښت ستاسو له عاید ډېر دی: پلار، زوی، ملګری یاست.\n• ورځنی مهال وېش وساتئ.\n• له یوه باوري ملګري سره زړه خالي کړئ.', ur: '• آپ کی قدر آپ کی آمدنی سے زیادہ ہے: آپ باپ، بیٹے، دوست ہیں۔\n• روزانہ کا معمول رکھیں۔\n• کسی قابلِ اعتماد دوست سے دل کی بات کریں۔', en: '• Your worth is more than your income: you are a father, son, friend.\n• Keep a daily routine.\n• Open up to a trusted friend.' },
  },
  {
    ...base, id: 'family-conflict', refs: [WHO.selfHelp],
    title: { ps: 'کورنۍ شخړې', ur: 'خاندانی جھگڑے', en: 'Family conflict' },
    summary: { ps: 'د ځمکې، میراث یا پرېکړو په سر شخړې کولی شي اوږد فشار او کینه راوړي.', ur: 'زمین، وراثت یا فیصلوں پر جھگڑے طویل دباؤ اور رنجش لا سکتے ہیں۔', en: 'Disputes over land, inheritance or decisions can bring long-lasting stress and resentment.' },
    tips: { ps: '• کله چې غوسه یاست، پرېکړه مه کوئ.\n• یو بې طرفه مشر یا جرګه وغواړئ.\n• ماشومان له شخړو لرې وساتئ.', ur: '• غصے میں فیصلہ نہ کریں۔\n• کسی غیر جانبدار بزرگ یا جرگے سے مدد لیں۔\n• بچوں کو جھگڑوں سے دور رکھیں۔', en: '• Do not make decisions while angry.\n• Ask a neutral elder or jirga to help.\n• Keep children away from the conflict.' },
  },
  {
    ...base, id: 'displacement', refs: [WHO.emergencies],
    title: { ps: 'بې ځایه کېدل', ur: 'نقل مکانی', en: 'Displacement' },
    summary: { ps: 'د کور پرېښودل، که د جګړې، سیلاب یا اقتصادي له امله وي، د غم، ناڅرګندتیا او ستړیا احساس راوړي.', ur: 'گھر چھوڑنا، چاہے جنگ، سیلاب یا معاشی وجہ سے ہو، غم، بے یقینی اور تھکن کا احساس لاتا ہے۔', en: 'Leaving home, whether because of conflict, floods or economic need, brings grief, uncertainty and exhaustion.' },
    tips: { ps: '• ورځني کارونه او د کورنۍ دودونه تر ممکنه حده وساتئ.\n• له خپلې ټولنې سره اړیکه وساتئ.\n• ماشومانو ته په ساده ژبه ووایاست چې څه پېښیږي.', ur: '• جتنا ممکن ہو روزمرہ کے کام اور گھر کے معمولات برقرار رکھیں۔\n• اپنی برادری سے رابطہ رکھیں۔\n• بچوں کو آسان الفاظ میں بتائیں کہ کیا ہو رہا ہے۔', en: '• Keep daily routines and family customs as far as possible.\n• Stay connected with your community.\n• Explain to children simply what is happening.' },
  },
  {
    ...base, id: 'floods', updated: '2026-12-15', refs: [WHO.emergencies],
    title: { ps: 'سیلاب او ناورین', ur: 'سیلاب اور آفات', en: 'Floods and disasters' },
    summary: { ps: 'له سیلاب یا زلزلې وروسته وېره، بد خوبونه، غوسه یا بې حسي عام غبرګونونه دي. ډېر خلک د وخت او ملاتړ سره ښه کیږي.', ur: 'سیلاب یا زلزلے کے بعد ڈر، برے خواب، غصہ یا بے حسی عام ردِعمل ہیں۔ بہت سے لوگ وقت اور سہارے سے بہتر ہو جاتے ہیں۔', en: 'After floods or earthquakes, fear, bad dreams, anger or numbness are common reactions. Many people recover with time and support.' },
    tips: { ps: '• لومړی خوندیتوب، اوبه، خواړه او سرپناه.\n• له نورو سره یوځای اوسېدل او مرسته کول ذهن ته آرامي ورکوي.\n• د خبرونو او ویډیوګانو کتل محدود کړئ.', ur: '• پہلے حفاظت، پانی، کھانا اور چھت۔\n• دوسروں کے ساتھ رہنا اور مدد کرنا ذہن کو سکون دیتا ہے۔\n• خبریں اور ویڈیوز دیکھنا محدود کریں۔', en: '• Safety, water, food and shelter come first.\n• Being with others and helping them can calm the mind.\n• Limit watching news and videos of the disaster.' },
    help: { ps: 'که څو اونۍ وروسته هم وېره، بد خوبونه یا بې حسي ورځنی ژوند خرابوي، ډاکټر ته لاړ شئ.', ur: 'اگر کئی ہفتوں بعد بھی ڈر، برے خواب یا بے حسی روزمرہ زندگی خراب کریں تو ڈاکٹر سے ملیں۔', en: 'If fear, nightmares or numbness still disrupt daily life after several weeks, see a doctor.' },
  },
  {
    ...base, id: 'conflict-distress', updated: '2026-12-15', refs: [WHO.emergencies, WHO.pmplus],
    title: { ps: 'د تاوتریخوالي اغېز', ur: 'تشدد اور بدامنی کا اثر', en: 'Living through conflict and violence' },
    summary: { ps: 'د بم چاودنو، عملیاتو یا ناامنۍ تجربه کولی شي اوږد مهاله وېره او اندېښنه پرېږدي. په پېښور کې د نړیوال روغتیا سازمان د PM+ پروګرام په یوه څېړنه کې، د روزل شویو عامو کسانو لنډې مرستې د ډېرو ګډونوالو پرېشاني کمه کړه.', ur: 'دھماکوں، آپریشنز یا بدامنی کا تجربہ طویل خوف اور پریشانی چھوڑ سکتا ہے۔ پشاور میں عالمی ادارۂ صحت کے PM+ پروگرام کی ایک تحقیق میں، تربیت یافتہ عام افراد کی مختصر مدد سے بہت سے شرکاء کی پریشانی کم ہوئی۔', en: 'Experiencing bombings, military operations or insecurity can leave lasting fear and worry. In a study of the WHO PM+ programme in Peshawar, brief help from trained non-specialists reduced distress for many participants.' },
    tips: { ps: '• د ځمکې ته د ستنېدو تمرین (۵-۴-۳-۲-۱) وکړئ.\n• خپله کیسه له یوه باوري کس سره، په خپل وخت، شریکه کړئ.\n• منظم خوب او حرکت وساتئ.', ur: '• حال میں واپسی کی مشق (۵-۴-۳-۲-۱) کریں۔\n• اپنی کہانی کسی قابلِ اعتماد شخص سے، اپنے وقت پر، بانٹیں۔\n• باقاعدہ نیند اور حرکت رکھیں۔', en: '• Try the grounding exercise (5-4-3-2-1).\n• Share your story with someone you trust, when you are ready.\n• Keep regular sleep and movement.' },
  },
  {
    ...base, id: 'loss-kp', refs: [WHO.selfHelp],
    title: { ps: 'د ګرانو له لاسه ورکول', ur: 'پیاروں کو کھونا', en: 'Loss of loved ones' },
    summary: { ps: 'زموږ په ټولنه کې تعزیه او ټولنیز ملاتړ قوي دی، خو غم له دې ورځو وروسته هم دوام کوي.', ur: 'ہمارے معاشرے میں تعزیت اور اجتماعی سہارا مضبوط ہے، لیکن غم ان دنوں کے بعد بھی جاری رہتا ہے۔', en: 'Our communities give strong support during condolence, but grief continues after those days end.' },
    tips: { ps: '• د غم او رغېدو برخه ولولئ.\n• "هغه لیکونه چې ما ونه لېږل" وکاروئ.\n• له تعزیې میاشتې وروسته هم له غمجنو کسانو خبر واخلئ.', ur: '• غم اور شفا کا حصہ پڑھیں۔\n• "وہ خط جو میں نے نہیں بھیجے" استعمال کریں۔\n• تعزیت کے مہینوں بعد بھی غمزدہ لوگوں کا حال پوچھیں۔', en: '• Read the Grief & Healing section.\n• Try “Letters I Never Sent”.\n• Keep checking on grieving people months after the condolence days.' },
  },
  {
    ...base, id: 'students-kp', refs: [WHO.adolescents],
    title: { ps: 'زده کوونکي او ځوانان', ur: 'طلبہ اور نوجوان', en: 'Students and young adults' },
    summary: { ps: 'د ازموینو، د کار د نشتوالي او د کورنۍ د هیلو تر منځ ډېری ځوانان فشار احساسوي.', ur: 'امتحانات، روزگار کی کمی اور گھر والوں کی توقعات کے درمیان بہت سے نوجوان دباؤ محسوس کرتے ہیں۔', en: 'Between exams, few jobs and family expectations, many young people feel squeezed.' },
    tips: { ps: '• د ځوانانو برخه وګورئ.\n• "زه نن څه کنټرولولی شم؟" تمرین وکړئ.\n• له ملګرو سره خبرې وکړئ؛ تاسو یوازې نه یاست.', ur: '• نوجوانوں کا حصہ دیکھیں۔\n• "آج میں کیا کر سکتا ہوں؟" مشق کریں۔\n• دوستوں سے بات کریں؛ آپ اکیلے نہیں۔', en: '• See the Youth Wellbeing section.\n• Try the “What Can I Control Today?” exercise.\n• Talk with friends; you are not alone.' },
  },
  {
    ...base, id: 'women-kp', refs: [WHO.vaw],
    title: { ps: 'د ټولنیز او کورني فشار سره مخ ښځې', ur: 'سماجی و خاندانی دباؤ کا سامنا کرنے والی خواتین', en: 'Women facing social and family pressure' },
    summary: { ps: 'ډېرې ښځې د خپل احساس د څرګندولو لپاره لږ ځای لري. ستاسو احساسات مهم دي او مرسته شته، د ښځو لپاره جلا.', ur: 'بہت سی خواتین کے پاس اپنے احساسات ظاہر کرنے کی کم جگہ ہے۔ آپ کے احساسات اہم ہیں اور مدد موجود ہے، خواتین کے لیے الگ۔', en: 'Many women have little space to express how they feel. Your feelings matter, and there is help, including women-only support.' },
    tips: { ps: '• د ښځو د ښه والي برخه وګورئ.\n• شخصي ډایري د PIN سره وکاروئ.\n• بولو هیلپ لاین KP ته زنګ ووهئ.', ur: '• خواتین کی فلاح کا حصہ دیکھیں۔\n• PIN کے ساتھ ذاتی جرنل استعمال کریں۔\n• بولو ہیلپ لائن کے پی پر کال کریں۔', en: '• See the Women’s Wellbeing section.\n• Use the private journal with a PIN.\n• Call Bolo Helpline KP.' },
  },
  {
    ...base, id: 'caregivers-kp', refs: [WHO.selfHelp],
    title: { ps: 'پاملرنه کوونکي', ur: 'دیکھ بھال کرنے والے', en: 'Caregivers' },
    summary: { ps: 'په لویو کورنیو کې ډېری وخت یو کس د ټولو ناروغانو او زړو پاملرنه کوي. دا کس هم ملاتړ ته اړتیا لري.', ur: 'بڑے خاندانوں میں اکثر ایک شخص سب بیماروں اور بزرگوں کی دیکھ بھال کرتا ہے۔ اس شخص کو بھی سہارا چاہیے۔', en: 'In large families, one person often cares for everyone who is ill or elderly. That person needs support too.' },
    tips: { ps: '• کارونه وویشئ او مرسته وغواړئ.\n• هره ورځ د ځان لپاره لږ وخت.\n• که ستړیا ډېره شي، له ډاکټر سره خبرې وکړئ.', ur: '• کام بانٹیں اور مدد مانگیں۔\n• روزانہ اپنے لیے تھوڑا وقت۔\n• تھکن بہت بڑھ جائے تو ڈاکٹر سے بات کریں۔', en: '• Share tasks and ask for help.\n• A little time for yourself every day.\n• If exhaustion builds up, talk to a doctor.' },
  },
  {
    ...base, id: 'isolated', refs: [WHO.selfHelp],
    title: { ps: 'په لرې پرتو سیمو کې ژوند', ur: 'دور دراز علاقوں میں زندگی', en: 'Living in isolated communities' },
    summary: { ps: 'په غرنیو او لرې سیمو کې ژمي، سړکونه او فاصلې کولی شي یوازیتوب او له مرستې لرې والی راوړي.', ur: 'پہاڑی اور دور دراز علاقوں میں سردیاں، سڑکیں اور فاصلے تنہائی اور مدد سے دوری لا سکتے ہیں۔', en: 'In mountain and remote areas, winters, roads and distance can bring isolation and make help feel far away.' },
    tips: { ps: '• دا ایپ بې انټرنېټه هم کار کوي: یو ځل یې پرانیزئ چې خوندي شي.\n• د خپلوانو او ګاونډیانو سره منظمه اړیکه وساتئ.\n• د بیړنۍ مرستې شمېرې مخکې له مخکې خوندي کړئ.', ur: '• یہ ایپ بغیر انٹرنیٹ بھی چلتی ہے: ایک بار کھول لیں تاکہ محفوظ ہو جائے۔\n• رشتہ داروں اور پڑوسیوں سے باقاعدہ رابطہ رکھیں۔\n• ہنگامی نمبر پہلے سے محفوظ کر لیں۔', en: '• This app works offline: open it once so it is saved.\n• Keep regular contact with relatives and neighbours.\n• Save emergency numbers in advance.' },
  },
];
