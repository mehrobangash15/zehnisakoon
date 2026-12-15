import { Article, WHO } from './types';

const D = '2026-12-14';
const base = { cat: 'youth' as const, date: D, clinicallyReviewed: false, refs: [WHO.adolescents] };

export const YOUTH: Article[] = [
  {
    ...base, id: 'exam-stress',
    title: { ps: 'د ازموینې فشار', ur: 'امتحان کا دباؤ', en: 'Exam stress' },
    summary: { ps: 'لږ فشار مو هڅوي، خو ډېر فشار تمرکز، خوب او خوراک خرابوي.', ur: 'تھوڑا دباؤ محنت پر ابھارتا ہے، لیکن زیادہ دباؤ توجہ، نیند اور کھانا خراب کرتا ہے۔', en: 'A little stress can motivate you, but too much ruins focus, sleep and appetite.' },
    tips: { ps: '• لوست په کوچنیو برخو وویشئ: ۲۵ دقیقې لوست، ۵ دقیقې وقفه.\n• شپه پوره خوب وکړئ؛ تر ناوخته ویښ پاتې کېدل حافظه کمزورې کوي.\n• له ځان سره پرتله کول بس کړئ، له نورو سره نه.', ur: '• پڑھائی کو چھوٹے حصوں میں بانٹیں: ۲۵ منٹ پڑھائی، ۵ منٹ وقفہ۔\n• رات کو پوری نیند لیں؛ دیر تک جاگنا یادداشت کمزور کرتا ہے۔\n• خود کا موازنہ صرف خود سے کریں، دوسروں سے نہیں۔', en: '• Study in short blocks: 25 minutes on, 5 minutes break.\n• Get a full night’s sleep; staying up late weakens memory.\n• Compare yourself only with yourself, not others.' },
  },
  {
    ...base, id: 'fear-of-failure',
    title: { ps: 'د ناکامۍ وېره', ur: 'ناکامی کا ڈر', en: 'Fear of failure' },
    summary: { ps: 'ناکامي د زده کړې برخه ده، نه ستاسو د ارزښت اندازه. ډېری بریالي خلک څو ځله ناکام شوي.', ur: 'ناکامی سیکھنے کا حصہ ہے، آپ کی قدر کا پیمانہ نہیں۔ بہت سے کامیاب لوگ کئی بار ناکام ہوئے۔', en: 'Failure is part of learning, not a measure of your worth. Many successful people failed many times.' },
    tips: { ps: '• له ځانه وپوښتئ: "تر ټولو بد څه کېدای شي؟ او بیا به څه وکړم؟"\n• پر هڅه تمرکز وکړئ، نه یوازې پر پایله.\n• له یو مشر یا ښوونکي سره خپله وېره شریکه کړئ.', ur: '• خود سے پوچھیں: "زیادہ سے زیادہ کیا برا ہو سکتا ہے؟ اور پھر میں کیا کروں گا؟"\n• صرف نتیجے پر نہیں، کوشش پر توجہ دیں۔\n• کسی بڑے یا استاد سے اپنا ڈر بانٹیں۔', en: '• Ask yourself: “What is the worst that could happen? And what would I do then?”\n• Focus on effort, not only results.\n• Share your fear with an elder or teacher.' },
  },
  {
    ...base, id: 'career-confusion',
    title: { ps: 'د مسلک په اړه ګډوډي', ur: 'کیریئر کی الجھن', en: 'Career confusion' },
    summary: { ps: 'نه پوهېدل چې څه وکړئ عادي خبره ده. ډېری خلک خپله لاره ورو ورو مومي.', ur: 'یہ نہ جاننا کہ کیا کرنا ہے، عام بات ہے۔ زیادہ تر لوگ اپنا راستہ آہستہ آہستہ ڈھونڈتے ہیں۔', en: 'Not knowing what to do is normal. Most people find their path step by step.' },
    tips: { ps: '• هغه شیان ولیکئ چې خوښوئ او په کې ښه یاست.\n• له هغو کسانو سره خبرې وکړئ چې هغه کار کوي چې تاسو یې غواړئ.\n• یو کوچنی ګام واخلئ: یو لنډ کورس، داوطلبانه کار یا انټرنشپ.', ur: '• وہ چیزیں لکھیں جو آپ کو پسند ہیں اور جن میں آپ اچھے ہیں۔\n• ان لوگوں سے بات کریں جو وہ کام کرتے ہیں جو آپ کرنا چاہتے ہیں۔\n• ایک چھوٹا قدم اٹھائیں: مختصر کورس، رضاکارانہ کام یا انٹرن شپ۔', en: '• List what you enjoy and what you are good at.\n• Talk to people who do the work you are curious about.\n• Take one small step: a short course, volunteering or an internship.' },
  },
  {
    ...base, id: 'unemployment',
    title: { ps: 'بې روزګاري', ur: 'بے روزگاری', en: 'Unemployment' },
    summary: { ps: 'د کار نه موندل کولی شي د شرم، غوسې یا ناهیلۍ احساس راوړي. دا ستاسو ارزښت نه ټاکي.', ur: 'کام نہ ملنا شرم، غصے یا ناامیدی کا احساس لا سکتا ہے۔ یہ آپ کی قدر طے نہیں کرتا۔', en: 'Not finding work can bring shame, anger or hopelessness. It does not define your worth.' },
    tips: { ps: '• ورځنی مهال وېش وساتئ: د ویښېدو وخت، د کار لټون، حرکت.\n• نوي مهارتونه زده کړئ، ډېری یې آنلاین وړیا دي.\n• له ملګرو او خپلوانو سره اړیکه وساتئ؛ ډېری کارونه له همدې لارې پیدا کیږي.', ur: '• روزانہ کا معمول رکھیں: جاگنے کا وقت، نوکری کی تلاش، ورزش۔\n• نئے ہنر سیکھیں، بہت سے آن لائن مفت ہیں۔\n• دوستوں اور رشتہ داروں سے رابطہ رکھیں؛ بہت سی نوکریاں اسی طرح ملتی ہیں۔', en: '• Keep a daily routine: a wake-up time, job searching, some movement.\n• Learn new skills; many are free online.\n• Stay in touch with friends and relatives; many jobs come through people.' },
  },
  {
    ...base, id: 'bullying',
    title: { ps: 'ځورونه', ur: 'دھونس اور تنگ کرنا', en: 'Bullying' },
    summary: { ps: 'ځورونه، که په ښوونځي کې وي که آنلاین، هېڅکله ستاسو ګناه نه ده. تاسو د خوندیتوب حق لرئ.', ur: 'تنگ کرنا، چاہے اسکول میں ہو یا آن لائن، کبھی آپ کا قصور نہیں۔ آپ کو تحفظ کا حق ہے۔', en: 'Bullying, at school or online, is never your fault. You have a right to be safe.' },
    tips: { ps: '• یو باوري لوی ته ووایاست: مور، پلار، ښوونکي یا مشر.\n• آنلاین ځورونه: ځواب مه ورکوئ، سکرین شاټ واخلئ، بلاک او رپوټ یې کړئ.\n• له هغو ملګرو سره پاتې شئ چې ستاسو ملاتړ کوي.', ur: '• کسی قابلِ اعتماد بڑے کو بتائیں: والدین، استاد یا بزرگ۔\n• آن لائن تنگ کرنا: جواب نہ دیں، اسکرین شاٹ لیں، بلاک اور رپورٹ کریں۔\n• ان دوستوں کے ساتھ رہیں جو آپ کا ساتھ دیتے ہیں۔', en: '• Tell a trusted adult: a parent, teacher or elder.\n• Online bullying: do not reply, take screenshots, block and report.\n• Stay close to friends who support you.' },
  },
  {
    ...base, id: 'social-media',
    title: { ps: 'د ټولنیزو رسنیو فشار', ur: 'سوشل میڈیا کا دباؤ', en: 'Social media pressure' },
    summary: { ps: 'په ټولنیزو رسنیو کې خلک یوازې ښې شېبې ښيي. پرتله کول کولی شي تاسو ته د کمښت احساس درکړي.', ur: 'سوشل میڈیا پر لوگ صرف اچھے لمحے دکھاتے ہیں۔ موازنہ آپ کو کمتری کا احساس دے سکتا ہے۔', en: 'People show only their best moments on social media. Comparing can make you feel you are not enough.' },
    tips: { ps: '• د خوب نه یو ساعت مخکې ټیلیفون لرې کړئ.\n• هغه حسابونه پرېږدئ چې تاسو بد احساسوي.\n• د سکرین وخت محدود کړئ او بهر وخت تېر کړئ.', ur: '• سونے سے ایک گھنٹہ پہلے فون دور رکھ دیں۔\n• ان اکاؤنٹس کو ان فالو کریں جو آپ کو برا محسوس کراتے ہیں۔\n• اسکرین ٹائم محدود کریں اور باہر وقت گزاریں۔', en: '• Put your phone away an hour before sleep.\n• Unfollow accounts that make you feel bad.\n• Limit screen time and spend time outdoors.' },
  },
  {
    ...base, id: 'peer-pressure',
    title: { ps: 'د ملګرو فشار', ur: 'دوستوں کا دباؤ', en: 'Peer pressure' },
    summary: { ps: 'کله ناکله ملګري موږ هڅوي هغه کار وکړو چې نه یې غواړو، لکه سګرټ، نشه یا خطرناک کارونه.', ur: 'کبھی دوست ہمیں وہ کام کرنے پر مجبور کرتے ہیں جو ہم نہیں چاہتے، جیسے سگریٹ، نشہ یا خطرناک کام۔', en: 'Sometimes friends push us to do things we do not want to, like smoking, drugs or risky acts.' },
    tips: { ps: '• مخکې له مخکې یو ځواب چمتو کړئ: "نه، مننه، زه نه غواړم."\n• له هغو ملګرو سره وخت تېر کړئ چې ستاسو "نه" ته درناوی کوي.\n• که ستونزه کې یاست، یو باوري لوی ته ووایاست.', ur: '• پہلے سے جواب تیار رکھیں: "نہیں، شکریہ، میں نہیں چاہتا۔"\n• ان دوستوں کے ساتھ وقت گزاریں جو آپ کی "نہیں" کا احترام کریں۔\n• مشکل میں ہوں تو کسی قابلِ اعتماد بڑے کو بتائیں۔', en: '• Prepare a reply in advance: “No thanks, I don’t want to.”\n• Spend time with friends who respect your “no”.\n• If you are in trouble, tell a trusted adult.' },
  },
  {
    ...base, id: 'confidence-youth',
    title: { ps: 'پر ځان باور', ur: 'خود اعتمادی', en: 'Self-confidence' },
    summary: { ps: 'باور د وړو بریاوو او پر ځان د مهربانۍ له لارې جوړېږي.', ur: 'اعتماد چھوٹی کامیابیوں اور خود پر مہربانی سے بنتا ہے۔', en: 'Confidence grows through small wins and being kind to yourself.' },
    tips: { ps: '• هره ورځ یو کوچنی هدف وټاکئ او بشپړ یې کړئ.\n• خپل ښه صفتونه ولیکئ.\n• تېروتنې د زده کړې فرصت وګڼئ.', ur: '• روزانہ ایک چھوٹا ہدف رکھیں اور پورا کریں۔\n• اپنی اچھی خوبیاں لکھیں۔\n• غلطیوں کو سیکھنے کا موقع سمجھیں۔', en: '• Set and complete one small goal each day.\n• Write down your good qualities.\n• Treat mistakes as chances to learn.' },
  },
  {
    ...base, id: 'family-expectations',
    title: { ps: 'د کورنۍ هیلې', ur: 'گھر والوں کی توقعات', en: 'Family expectations' },
    summary: { ps: 'کورنۍ ډېری وخت ستاسو لپاره ښه غواړي، خو د دوی هیلې کله ناکله له ستاسو له خوښې سره نه سمون خوري.', ur: 'گھر والے عموماً آپ کا بھلا چاہتے ہیں، لیکن ان کی توقعات کبھی آپ کی پسند سے میل نہیں کھاتیں۔', en: 'Families usually want the best for you, but their hopes do not always match your own.' },
    tips: { ps: '• په آرام وخت کې په درناوي خبرې وکړئ.\n• خپل دلیلونه او پلان ښکاره کړئ.\n• یو مشر یا ښوونکی وغواړئ چې مرسته وکړي.', ur: '• پرسکون وقت میں احترام سے بات کریں۔\n• اپنی وجوہات اور منصوبہ واضح بتائیں۔\n• کسی بزرگ یا استاد سے مدد مانگیں۔', en: '• Talk respectfully at a calm moment.\n• Explain your reasons and your plan.\n• Ask an elder or teacher to help the conversation.' },
  },
  {
    ...base, id: 'healthy-sleep', updated: '2026-12-15',
    title: { ps: 'روغ خوب', ur: 'صحت مند نیند', en: 'Healthy sleep' },
    summary: { ps: 'تنکي ځوانان (۱۳ تر ۱۸ کلن) عموماً هره شپه ۸ تر ۱۰ ساعته خوب ته اړتیا لري، او لویان ۷ یا ډېر ساعته. کم خوب مزاج، تمرکز او روغتیا کمزوري کوي.', ur: 'نوعمروں (۱۳ سے ۱۸ سال) کو عموماً ہر رات ۸ سے ۱۰ گھنٹے نیند چاہیے، اور بالغوں کو ۷ یا زیادہ گھنٹے۔ کم نیند موڈ، توجہ اور صحت کمزور کرتی ہے۔', en: 'Teenagers (13 to 18) usually need 8 to 10 hours of sleep a night, and adults 7 hours or more. Too little sleep weakens mood, focus and health.' },
    tips: { ps: '• هره ورځ په یو وخت ویده او ویښ شئ.\n• د ماښام وروسته چای او انرژي څښاک کم کړئ.\n• په بستر کې ټیلیفون مه کاروئ.', ur: '• روزانہ ایک ہی وقت سوئیں اور جاگیں۔\n• شام کے بعد چائے اور انرجی ڈرنک کم کریں۔\n• بستر پر فون استعمال نہ کریں۔', en: '• Sleep and wake at the same time daily.\n• Cut down tea and energy drinks after evening.\n• Keep your phone out of bed.' },
  },
  {
    ...base, id: 'emotional-regulation',
    title: { ps: 'د احساساتو کنټرول', ur: 'جذبات پر قابو', en: 'Handling strong emotions' },
    summary: { ps: 'غوسه، خپګان او وېره ټول طبیعي احساسات دي. مهمه دا ده چې څنګه ورته ځواب ووایو.', ur: 'غصہ، اداسی اور ڈر سب فطری جذبات ہیں۔ اہم یہ ہے کہ ہم ان کا جواب کیسے دیتے ہیں۔', en: 'Anger, sadness and fear are all natural. What matters is how we respond to them.' },
    tips: { ps: '• احساس ته نوم ورکړئ: "زه اوس غوسه یم."\n• مخکې له ځوابه لس پورې وشمېرئ یا ورو ساه واخلئ.\n• له ځایه لاړ شئ، ګرځئ، بیا راشئ.', ur: '• جذبے کو نام دیں: "مجھے ابھی غصہ ہے۔"\n• جواب دینے سے پہلے دس تک گنیں یا آہستہ سانس لیں۔\n• جگہ چھوڑ دیں، چہل قدمی کریں، پھر واپس آئیں۔', en: '• Name the feeling: “I am angry right now.”\n• Count to ten or breathe slowly before reacting.\n• Step away, walk, then come back.' },
  },
];
