import type { L } from '@/lib/LanguageContext';

// Grief & Healing modules. General, respectful education. Not a substitute for
// professional grief support. To be reviewed by a qualified clinician.
export type Module = { id: string; title: L; body: L; tips: L };

export const GRIEF_MODULES: Module[] = [
  {
    id: 'understanding',
    title: { ps: 'د غم پېژندل', ur: 'غم کو سمجھنا', en: 'Understanding grief' },
    body: {
      ps: 'غم د هغه چا د له لاسه ورکولو طبیعي ځواب دی چې مینه ورسره لرو. پکې خپګان، غوسه، ګناه، بې حسي او حتی آرامي هم کېدای شي. غم یوه سمه لاره نه لري او د هر چا لپاره بېل وي. ځینې ورځې به اسانه وي او ځینې به سختې.',
      ur: 'غم کسی پیارے کو کھونے کا فطری ردِعمل ہے۔ اس میں اداسی، غصہ، احساسِ جرم، بے حسی اور کبھی سکون بھی شامل ہو سکتا ہے۔ غم کا کوئی ایک درست طریقہ نہیں، اور یہ ہر ایک کے لیے مختلف ہوتا ہے۔ کچھ دن آسان ہوں گے اور کچھ مشکل۔',
      en: 'Grief is the natural response to losing someone we love. It can include sadness, anger, guilt, numbness and sometimes even relief. There is no single right way to grieve, and it is different for everyone. Some days will feel easier and some harder.',
    },
    tips: {
      ps: '• خپل احساسات ومنئ، که هر ډول وي.\n• خوب، خوراک او اوبو ته پام وکړئ.\n• له هغو خلکو سره وخت تېر کړئ چې تاسو ته آرامي درکوي.',
      ur: '• اپنے احساسات کو قبول کریں، جیسے بھی ہوں۔\n• نیند، کھانے اور پانی کا خیال رکھیں۔\n• ان لوگوں کے ساتھ وقت گزاریں جو آپ کو سکون دیتے ہیں۔',
      en: '• Accept your feelings, whatever they are.\n• Look after sleep, food and water.\n• Spend time with people who comfort you.',
    },
  },
  {
    id: 'parent',
    title: { ps: 'د مور یا پلار له لاسه ورکول', ur: 'والدین کو کھونا', en: 'Losing a parent' },
    body: {
      ps: 'د مور یا پلار مرګ داسې احساس راکوي لکه د ژوند بنسټ چې ولړزېږي، په هر عمر کې چې یاست. کېدای شي په کورنۍ کې نوي مسؤلیتونه هم درباندې راشي. دا طبیعي ده چې د دوی مشورې، غږ یا شتون مو یاد شي.',
      ur: 'والدین کی وفات ایسا محسوس ہو سکتی ہے جیسے زندگی کی بنیاد ہل گئی ہو، چاہے آپ کسی بھی عمر کے ہوں۔ گھر میں نئی ذمہ داریاں بھی آ سکتی ہیں۔ ان کی نصیحت، آواز یا موجودگی کو یاد کرنا فطری ہے۔',
      en: 'Losing a parent can feel like the ground has shifted, at any age. New responsibilities in the family may also fall on you. It is natural to miss their advice, their voice and their presence.',
    },
    tips: {
      ps: '• ټول مسؤلیتونه په یوځل مه اخلئ. مرسته وغواړئ.\n• د دوی یادونه ژوندۍ وساتئ: کیسې، عکسونه، د دوی ښې عادتونه.\n• له وروڼو، خویندو یا خپلوانو سره خپل احساسات شریک کړئ.',
      ur: '• ساری ذمہ داریاں ایک ساتھ نہ اٹھائیں۔ مدد مانگیں۔\n• ان کی یاد زندہ رکھیں: کہانیاں، تصاویر، ان کی اچھی عادتیں۔\n• بہن بھائیوں یا رشتہ داروں سے اپنے احساسات بانٹیں۔',
      en: '• Do not take on every responsibility at once. Ask for help.\n• Keep their memory alive: stories, photos, their good habits.\n• Share your feelings with siblings or relatives.',
    },
  },
  {
    id: 'spouse-child',
    title: { ps: 'د ژوند ملګري یا ماشوم له لاسه ورکول', ur: 'شریکِ حیات یا بچے کو کھونا', en: 'Losing a spouse or child' },
    body: {
      ps: 'د ژوند ملګري یا ماشوم مرګ له تر ټولو سختو تجربو څخه دی. غم ښايي ډېر ژور او اوږد وي. ورځني ژوند، کور او راتلونکی ټول بدل ښکاري. تاسو په دې درد کې یوازې نه یاست، او مرسته غوښتل کمزوري نه ده.',
      ur: 'شریکِ حیات یا بچے کی وفات سب سے مشکل تجربات میں سے ہے۔ غم بہت گہرا اور طویل ہو سکتا ہے۔ روزمرہ زندگی، گھر اور مستقبل سب بدلا ہوا لگتا ہے۔ آپ اس درد میں اکیلے نہیں، اور مدد مانگنا کمزوری نہیں۔',
      en: 'Losing a spouse or a child is among the hardest experiences in life. Grief may be very deep and long. Daily life, home and the future can all feel changed. You are not alone in this pain, and asking for help is not weakness.',
    },
    tips: {
      ps: '• ځان ته اجازه ورکړئ چې ژاړئ او ارام وکړئ.\n• لویې پرېکړې (لکه کور بدلول) ورو او له مشورې سره وکړئ.\n• که پاتې ماشومان لرئ، د هغوی لپاره هم ملاتړ ومومئ.\n• د ډاکټر یا مشاور سره خبرې ډېره مرسته کولی شي.',
      ur: '• خود کو رونے اور آرام کرنے کی اجازت دیں۔\n• بڑے فیصلے (جیسے گھر بدلنا) آہستہ اور مشورے سے کریں۔\n• اگر دوسرے بچے ہیں تو ان کے لیے بھی سہارا ڈھونڈیں۔\n• ڈاکٹر یا کونسلر سے بات بہت مددگار ہو سکتی ہے۔',
      en: '• Allow yourself to cry and to rest.\n• Make big decisions (like moving house) slowly and with advice.\n• If you have other children, find support for them too.\n• Talking to a doctor or counsellor can help a lot.',
    },
  },
  {
    id: 'loneliness',
    title: { ps: 'له مرګ وروسته یوازیتوب', ur: 'وفات کے بعد تنہائی', en: 'Loneliness after bereavement' },
    body: {
      ps: 'د تعزیې ورځو وروسته، خلک بېرته خپلو ژوندونو ته ستنیږي، خو ستاسو غم دوام لري. په دې وخت کې یوازیتوب ډېر احساسېدای شي.',
      ur: 'تعزیت کے دنوں کے بعد لوگ اپنی زندگیوں میں لوٹ جاتے ہیں، لیکن آپ کا غم جاری رہتا ہے۔ اس وقت تنہائی بہت محسوس ہو سکتی ہے۔',
      en: 'After the days of condolence, people return to their own lives, but your grief continues. Loneliness can feel strongest at this time.',
    },
    tips: {
      ps: '• یو یا دوه باوري کسان وټاکئ او منظم ورسره اړیکه ونیسئ.\n• کوچنۍ ورځنۍ لړۍ جوړه کړئ: ګرځېدل، چای، د ګاونډي لیدل.\n• که یوازیتوب ډېر سخت شي، له ډاکټر سره خبرې وکړئ.',
      ur: '• ایک دو قابلِ اعتماد لوگ چنیں اور ان سے باقاعدہ رابطہ رکھیں۔\n• چھوٹا سا روزمرہ معمول بنائیں: چہل قدمی، چائے، پڑوسی سے ملنا۔\n• اگر تنہائی بہت بڑھ جائے تو ڈاکٹر سے بات کریں۔',
      en: '• Choose one or two trusted people and keep in regular touch.\n• Build a small daily routine: a walk, tea, visiting a neighbour.\n• If loneliness becomes very heavy, talk to a doctor.',
    },
  },
  {
    id: 'memories',
    title: { ps: 'له سختو یادونو سره', ur: 'مشکل یادوں کے ساتھ', en: 'Dealing with difficult memories' },
    body: {
      ps: 'ځینې یادونه، لکه د مرګ شېبه یا روغتون، بیا بیا ذهن ته راځي. دا ډېر ځله د وخت په تېرېدو کمیږي. که ډېرې ناڅاپي، ډارونکې وي یا خوب مو خرابوي، دا د مرستې نښه ده.',
      ur: 'کچھ یادیں، جیسے وفات کا لمحہ یا ہسپتال، بار بار ذہن میں آتی ہیں۔ یہ اکثر وقت کے ساتھ کم ہو جاتی ہیں۔ اگر یہ بہت اچانک، خوفناک ہوں یا نیند خراب کریں تو یہ مدد لینے کی نشانی ہے۔',
      en: 'Some memories, like the moment of death or the hospital, can return again and again. They often ease with time. If they are sudden, frightening or disturb your sleep, that is a sign to seek help.',
    },
    tips: {
      ps: '• کله چې سخته یاده راشي، خپل شاوخوا ته پام وکړئ: پنځه شیان چې وینئ، څلور چې اورئ.\n• ښې یادونې هم ولیکئ.\n• د "لیکونه چې ما هېڅکله ونه لېږل" برخه وکاروئ.',
      ur: '• جب مشکل یاد آئے تو اردگرد پر دھیان دیں: پانچ چیزیں جو دیکھیں، چار جو سنیں۔\n• اچھی یادیں بھی لکھیں۔\n• "وہ خط جو میں نے نہیں بھیجے" استعمال کریں۔',
      en: '• When a hard memory comes, notice your surroundings: five things you can see, four you can hear.\n• Write down good memories too.\n• Try "Letters I Never Sent".',
    },
  },
  {
    id: 'anniversaries',
    title: { ps: 'کلیزې او ځانګړې ورځې', ur: 'برسی اور خاص دن', en: 'Coping with anniversaries' },
    body: {
      ps: 'د مرګ کلیزه، اخترونه، د زوکړې ورځې یا د کورنۍ غونډې کېدای شي غم بېرته تازه کړي. دا طبیعي ده، حتی کلونه وروسته.',
      ur: 'برسی، عید، سالگرہ یا خاندانی تقریبات غم کو دوبارہ تازہ کر سکتی ہیں۔ یہ فطری ہے، چاہے برسوں گزر جائیں۔',
      en: 'The anniversary of a death, Eid, birthdays or family gatherings can bring grief back. This is natural, even years later.',
    },
    tips: {
      ps: '• مخکې له مخکې پلان جوړ کړئ: دا ورځ چېرته او له چا سره تېروئ؟\n• د یادونې یو ساده کار وکړئ: د هغوی خوښه خواړه، یو مهربان کار د هغوی په نوم.\n• ځان ته اجازه ورکړئ چې خپه شئ.',
      ur: '• پہلے سے منصوبہ بنائیں: یہ دن کہاں اور کس کے ساتھ گزاریں گے؟\n• یاد کا کوئی سادہ کام کریں: ان کا پسندیدہ کھانا، ان کے نام پر کوئی نیکی۔\n• خود کو اداس ہونے کی اجازت دیں۔',
      en: '• Plan ahead: where and with whom will you spend the day?\n• Do something simple to remember them: their favourite food, a kind act in their name.\n• Give yourself permission to feel sad.',
    },
  },
  {
    id: 'supporting',
    title: { ps: 'د غمجن خپلوان ملاتړ', ur: 'غمزدہ رشتہ دار کا ساتھ', en: 'Supporting a grieving family member' },
    body: {
      ps: 'تاسو اړتیا نه لرئ چې سم ټکي ووایئ. شتون، اورېدل او عملي مرسته ډېر ارزښت لري.',
      ur: 'آپ کو صحیح الفاظ کہنے کی ضرورت نہیں۔ ساتھ ہونا، سننا اور عملی مدد بہت قیمتی ہے۔',
      en: 'You do not need to find the perfect words. Being there, listening and practical help mean a lot.',
    },
    tips: {
      ps: '• د مړي نوم واخلئ او یادونې یې شریکې کړئ.\n• عملي مرسته وکړئ: خواړه، ماشومانو ته پاملرنه، کاغذي کارونه.\n• "ژر به ښه شې" مه وایئ. ووایئ: "زه دلته یم".\n• څو اونۍ او میاشتې وروسته هم ترې خبر واخلئ.',
      ur: '• مرحوم کا نام لیں اور ان کی یادیں بانٹیں۔\n• عملی مدد کریں: کھانا، بچوں کی دیکھ بھال، کاغذی کام۔\n• "جلد ٹھیک ہو جاؤ گے" نہ کہیں۔ کہیں: "میں یہاں ہوں"۔\n• ہفتوں اور مہینوں بعد بھی حال پوچھتے رہیں۔',
      en: '• Say the name of the person who died and share memories.\n• Offer practical help: food, childcare, paperwork.\n• Avoid “you will be fine soon”. Say “I am here”.\n• Keep checking in weeks and months later.',
    },
  },
  {
    id: 'professional',
    title: { ps: 'کله مسلکي مرستې ته اړتیا ده', ur: 'کب پیشہ ورانہ مدد ضروری ہے', en: 'When grief needs professional support' },
    body: {
      ps: 'ډېری خلک د وخت او ملاتړ سره د غم سره ژوند کول زده کوي. خو ځینې وختونه مسلکي مرسته اړینه ده.',
      ur: 'زیادہ تر لوگ وقت اور سہارے کے ساتھ غم کے ساتھ جینا سیکھ لیتے ہیں۔ لیکن کبھی کبھی پیشہ ورانہ مدد ضروری ہوتی ہے۔',
      en: 'Most people, with time and support, learn to live with grief. But sometimes professional help is needed.',
    },
    tips: {
      ps: 'له ډاکټر یا رواني ماهر سره خبرې وکړئ که:\n• میاشتې وروسته هم ورځنی ژوند نشئ کولی.\n• ډېره ګناه یا ناهیلي احساسوئ.\n• خوب یا خوراک په ډېره اندازه بدل شوی.\n• د ځان د زیان یا مرګ فکرونه درته راځي. په دې حالت کې همدا اوس بیړنۍ مرسته وغواړئ.',
      ur: 'ڈاکٹر یا ماہرِ نفسیات سے بات کریں اگر:\n• مہینوں بعد بھی روزمرہ زندگی نہیں چلا پا رہے۔\n• بہت زیادہ احساسِ جرم یا ناامیدی ہے۔\n• نیند یا کھانا بہت بدل گیا ہے۔\n• خود کو نقصان پہنچانے یا مرنے کے خیالات آتے ہیں۔ اس صورت میں ابھی فوری مدد لیں۔',
      en: 'Talk to a doctor or psychologist if:\n• months later you still cannot manage daily life.\n• you feel intense guilt or hopelessness.\n• your sleep or eating has changed a lot.\n• you have thoughts of harming yourself or of dying. In that case, get urgent help now.',
    },
  },
];

export const LETTER_PROMPTS: L[] = [
  { ps: 'هغه څه چې کاش ما درته ویلي وای...', ur: 'کاش میں نے آپ سے کہا ہوتا...', en: 'I wish I had told you...' },
  { ps: 'زه دې ډېر یادوم کله چې...', ur: 'مجھے آپ کی سب سے زیادہ یاد تب آتی ہے جب...', en: 'I miss you most when...' },
  { ps: 'زما خوښه یاده له تا سره...', ur: 'آپ کے ساتھ میری سب سے پیاری یاد...', en: 'My favourite memory of you is...' },
  { ps: 'له هغه وخته چې ته لاړې، ما زده کړل...', ur: 'آپ کے جانے کے بعد میں نے سیکھا...', en: 'Since you have been gone, I have learned...' },
  { ps: 'زه غواړم پوه شې چې...', ur: 'میں چاہتا/چاہتی ہوں کہ آپ جانیں...', en: 'I want you to know that...' },
];
