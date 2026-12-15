import { Article, WHO } from './types';

// General library topics that sit beside the original six in /library.
const D = '2026-12-14';
const base = { date: D, clinicallyReviewed: false };

export const LIBRARY: Article[] = [
  {
    ...base, cat: 'stress', id: 'everyday-stress', updated: '2026-12-15', refs: [WHO.stress, WHO.selfHelp],
    title: { ps: 'ورځنی فشار', ur: 'روزمرہ کا دباؤ', en: 'Everyday stress' },
    summary: { ps: 'فشار د ستونزو په وړاندې د بدن طبیعي ځواب دی. کله چې ډېر وخت دوام وکړي، خوب، خوراک او اړیکې اغېزمنوي.', ur: 'دباؤ مشکلات پر جسم کا قدرتی ردعمل ہے۔ جب یہ بہت دیر رہے تو نیند، کھانا اور تعلقات متاثر ہوتے ہیں۔', en: 'Stress is the body’s natural response to difficulties. When it lasts a long time it affects sleep, appetite and relationships.' },
    tips: { ps: '• هغه شیان وپېژنئ چې ستاسو په واک کې دي او هغه چې نه دي.\n• هره ورځ لږ حرکت وکړئ، لکه ګرځېدل.\n• کله چې فشار احساسوئ، ورو او په آرامۍ ساه واخلئ؛ ساه بندولو ته اړتیا نشته.', ur: '• پہچانیں کیا آپ کے اختیار میں ہے اور کیا نہیں۔\n• روزانہ تھوڑی حرکت کریں، جیسے چہل قدمی۔\n• دباؤ محسوس ہو تو آہستہ اور آرام سے سانس لیں؛ سانس روکنے کی ضرورت نہیں۔', en: '• Notice what is in your control and what is not.\n• Move a little each day, such as a short walk.\n• When you feel tense, breathe slowly and comfortably. There is no need to hold your breath.' },
  },
  {
    ...base, cat: 'grief', id: 'understanding-grief', refs: [WHO.selfHelp],
    title: { ps: 'غم پېژندل', ur: 'غم کو سمجھنا', en: 'Understanding grief' },
    summary: { ps: 'غم د مینې بله بڼه ده. هر څوک په خپل ډول او خپل وخت غمجن کیږي. هېڅ "سم" وخت نشته.', ur: 'غم محبت کی ایک اور شکل ہے۔ ہر کوئی اپنے طریقے اور اپنے وقت پر غم مناتا ہے۔ کوئی "صحیح" وقت نہیں۔', en: 'Grief is another form of love. Everyone grieves in their own way and time. There is no “right” timeline.' },
    tips: { ps: '• له نورو سره د مړي یادونه وکړئ.\n• خوب او خوراک ته پام وکړئ.\n• زموږ د "غم او رغېدو" برخه وګورئ.', ur: '• دوسروں کے ساتھ مرحوم کو یاد کریں۔\n• نیند اور کھانے کا خیال رکھیں۔\n• ہمارا "غم اور شفا" حصہ دیکھیں۔', en: '• Remember the person together with others.\n• Look after sleep and meals.\n• See our Grief & Healing section.' },
  },
  {
    ...base, cat: 'trauma', id: 'after-trauma', updated: '2026-12-15', refs: [WHO.emergencies, WHO.pmplus],
    title: { ps: 'له ټکان وروسته', ur: 'صدمے کے بعد', en: 'After a frightening event' },
    summary: { ps: 'له یوې وېرونکې پېښې وروسته خوبونه، ډار، ژر غوسه یا بې حسي عادي غبرګونونه دي. د ډېرو خلکو دا غبرګونونه په راتلونکو اونیو کې کمیږي، په ځانګړې توګه د ملاتړ سره.', ur: 'کسی خوفناک واقعے کے بعد برے خواب، ڈر، جلد غصہ یا بے حسی عام ردعمل ہیں۔ بہت سے لوگوں میں یہ ردعمل اگلے چند ہفتوں میں کم ہو جاتے ہیں، خاص طور پر سہارا ملنے پر۔', en: 'After a frightening event, nightmares, fear, irritability or numbness are common reactions. For many people these reactions ease over the following weeks, especially with support.' },
    tips: { ps: '• خپل ورځنی معمول ته ورو ورو ستانه شئ.\n• له باوري کسانو سره اوسئ.\n• که یادونه ډېره دردناکه وي، د ۵-۴-۳-۲-۱ تمرین وکړئ.', ur: '• آہستہ آہستہ روزمرہ معمول پر واپس آئیں۔\n• قابلِ اعتماد لوگوں کے ساتھ رہیں۔\n• یادیں بہت تکلیف دیں تو ۵-۴-۳-۲-۱ مشق کریں۔', en: '• Return to your daily routine step by step.\n• Stay close to people you trust.\n• If memories become overwhelming, try the 5-4-3-2-1 exercise.' },
    help: { ps: 'که نښې له یوې میاشتې زیاتې دوام وکړي یا ورځنی ژوند ستونزمن کړي، له ډاکټر یا رواني ماهر سره خبرې وکړئ. په بیړني حالت کې ۱۱۲۲.', ur: 'اگر علامات ایک ماہ سے زیادہ رہیں یا روزمرہ زندگی مشکل ہو جائے تو ڈاکٹر یا ماہرِ نفسیات سے بات کریں۔ ہنگامی حالت میں ۱۱۲۲۔', en: 'If signs last more than a month or make daily life hard, talk to a doctor or psychologist. In an emergency, call 1122.' },
  },
  {
    ...base, cat: 'emotional', id: 'naming-feelings', updated: '2026-12-15', refs: [WHO.selfHelp],
    title: { ps: 'خپل احساسات نومول', ur: 'اپنے جذبات کو نام دینا', en: 'Naming your feelings' },
    summary: { ps: 'کله چې یو احساس ته نوم ورکړو ("زه خفه یم"، "زه وېرېږم")، اداره کول یې لږ اسانه کېدای شي.', ur: 'جب ہم کسی جذبے کو نام دیتے ہیں ("میں اداس ہوں"، "میں ڈرا ہوا ہوں") تو اسے سنبھالنا کچھ آسان ہو سکتا ہے۔', en: 'When we put a name to a feeling (“I am sad”, “I am scared”), it can become a little easier to manage.' },
    tips: { ps: '• ودرېږئ او له ځانه وپوښتئ: "اوس څه احساسوم؟"\n• احساس ښه یا بد نه دی؛ یوازې یو پیغام دی.\n• په ډایري کې یې ولیکئ.', ur: '• رکیں اور خود سے پوچھیں: "ابھی میں کیا محسوس کر رہا ہوں؟"\n• جذبہ اچھا یا برا نہیں؛ بس ایک پیغام ہے۔\n• اسے جرنل میں لکھیں۔', en: '• Pause and ask: “What am I feeling right now?”\n• A feeling is not good or bad; it is a message.\n• Write it down in your journal.' },
  },
  {
    ...base, cat: 'family', id: 'family-communication', refs: [WHO.selfHelp],
    title: { ps: 'په کورنۍ کې خبرې', ur: 'گھر میں بات چیت', en: 'Talking within the family' },
    summary: { ps: 'په کورنۍ کې اختلاف عادي دی. د درناوي سره خبرې کول کولی شي ډېرې ستونزې کمې کړي.', ur: 'خاندان میں اختلاف عام ہے۔ احترام کے ساتھ بات چیت بہت سی مشکلات کم کر سکتی ہے۔', en: 'Disagreement in families is normal. Respectful conversation can ease many problems.' },
    tips: { ps: '• د "ته تل..." پر ځای "زه احساسوم..." ووایاست.\n• کله چې غوسه یاست، وروسته خبرې وکړئ.\n• یو باوري مشر د منځګړي په توګه راوبولئ.', ur: '• "تم ہمیشہ..." کی بجائے "مجھے محسوس ہوتا ہے..." کہیں۔\n• غصے میں ہوں تو بعد میں بات کریں۔\n• کسی قابلِ اعتماد بزرگ کو ثالث بنائیں۔', en: '• Say “I feel…” instead of “You always…”.\n• If you are angry, talk later.\n• Ask a trusted elder to help mediate.' },
  },
  {
    ...base, cat: 'parenting', id: 'supporting-children', refs: [WHO.adolescents],
    title: { ps: 'د ماشومانو احساسات', ur: 'بچوں کے جذبات', en: 'Supporting your child’s feelings' },
    summary: { ps: 'ماشومان هم فشار، وېره او خفګان احساسوي. هغوی ډېر وخت دا په چلند کې ښیي، نه په خبرو کې.', ur: 'بچے بھی دباؤ، ڈر اور اداسی محسوس کرتے ہیں۔ وہ اکثر اسے رویے میں دکھاتے ہیں، الفاظ میں نہیں۔', en: 'Children feel stress, fear and sadness too. They often show it through behaviour rather than words.' },
    tips: { ps: '• هره ورځ لږ وخت یوازې د ماشوم سره تېر کړئ.\n• پرته له قضاوت یې واورئ.\n• د ښه چلند ستاینه وکړئ، نه یوازې د بد سزا.', ur: '• روزانہ کچھ وقت صرف بچے کے ساتھ گزاریں۔\n• بغیر فیصلہ کیے سنیں۔\n• صرف برے رویے پر سزا نہیں، اچھے رویے کی تعریف بھی کریں۔', en: '• Spend a little one-to-one time with your child daily.\n• Listen without judging.\n• Praise good behaviour, rather than only punishing bad behaviour.' },
    help: { ps: 'که ماشوم په خطر کې وي، د ماشومانو ساتنې لاین ۱۱۲۱ ته زنګ ووهئ. که بدلونونه له دوو اونیو زیات دوام وکړي، له ډاکټر سره خبرې وکړئ.', ur: 'اگر بچہ خطرے میں ہو تو چائلڈ پروٹیکشن ہیلپ لائن ۱۱۲۱ پر کال کریں۔ اگر تبدیلیاں دو ہفتوں سے زیادہ رہیں تو ڈاکٹر سے بات کریں۔', en: 'If a child is in danger, call the Child Protection Helpline 1121. If changes last more than two weeks, talk to a doctor.' },
  },
  {
    ...base, cat: 'substance', id: 'substance-awareness', updated: '2026-12-15', refs: [{ label: 'WHO: Drugs (psychoactive)', url: 'https://www.who.int/health-topics/drugs-psychoactive' }],
    title: { ps: 'د نشه یي توکو پوهاوی', ur: 'نشہ آور اشیاء سے آگاہی', en: 'Substance use awareness' },
    summary: { ps: 'ځینې خلک د درد یا فشار د هېرولو لپاره نشه کاروي. دا ښايي لنډمهاله آرام ورکړي، خو د وخت په تېرېدو ستونزې زیاتولی شي. مرسته شته او شرم نه دی.', ur: 'کچھ لوگ درد یا دباؤ بھلانے کے لیے نشہ کرتے ہیں۔ اس سے وقتی سکون مل سکتا ہے لیکن وقت کے ساتھ مسائل بڑھ سکتے ہیں۔ مدد موجود ہے اور یہ شرم کی بات نہیں۔', en: 'Some people use drugs to forget pain or stress. It may bring short relief, but over time it can make problems worse. Help exists and there is no shame in asking.' },
    tips: { ps: '• هغه حالات وپېژنئ چې د کارولو لېوالتیا راپاروي.\n• له یوه باوري کس سره خبرې وکړئ.\n• پېښور کې د لیډي ریډینګ روغتون د روږدو د درملنې مرکز لري (زموږ د ولسوالیو لارښود وګورئ).', ur: '• ان حالات کو پہچانیں جو استعمال کی خواہش جگاتے ہیں۔\n• کسی قابلِ اعتماد سے بات کریں۔\n• پشاور میں لیڈی ریڈنگ ہسپتال میں نشے کے علاج کا مرکز ہے (ہماری ضلعی ڈائریکٹری دیکھیں)۔', en: '• Notice the situations that trigger the urge to use.\n• Talk to someone you trust.\n• Lady Reading Hospital Peshawar has a drug abuse treatment centre (see our district directory).' },
  },
  {
    ...base, cat: 'seek-help', id: 'when-to-seek-help', refs: [WHO.disorders, WHO.suicide],
    title: { ps: 'کله مرسته وغواړو', ur: 'مدد کب لیں', en: 'When to seek help' },
    summary: { ps: 'مرسته غوښتل د کمزورۍ نښه نه ده. ذهني ستونزې د بدني ناروغیو په څېر درملنه لري.', ur: 'مدد مانگنا کمزوری کی نشانی نہیں۔ ذہنی مسائل کا بھی جسمانی بیماریوں کی طرح علاج ہوتا ہے۔', en: 'Asking for help is not weakness. Mental health problems can be treated, just like physical illnesses.' },
    tips: { ps: '• که خفګان یا اندېښنه له دوو اونیو زیات دوام وکړي.\n• که خوب، خوراک، کار یا زده کړه خرابه شي.\n• که د ځان د زیان فکرونه راشي، همدا اوس ۱۱۲۲ ته زنګ ووهئ یا نږدې روغتون ته لاړ شئ.', ur: '• اگر اداسی یا پریشانی دو ہفتوں سے زیادہ رہے۔\n• اگر نیند، کھانا، کام یا پڑھائی متاثر ہو۔\n• اگر خود کو نقصان پہنچانے کے خیالات آئیں تو ابھی ۱۱۲۲ پر کال کریں یا قریبی ہسپتال جائیں۔', en: '• If sadness or worry lasts more than two weeks.\n• If sleep, appetite, work or studies are affected.\n• If you have thoughts of harming yourself, call 1122 now or go to the nearest hospital.' },
  },
];
