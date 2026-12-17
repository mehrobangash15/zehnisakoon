'use client';

import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Prose, { ProseSection } from '@/components/Prose';
import DeleteDataButton from '@/components/DeleteDataButton';

// Every statement here must match what the code actually does.
// If you change storage, encryption, caching or hosting, update this page
// and its "Last updated" date in the same change.
const SECTIONS: ProseSection[] = [
  {
    heading: { ps: 'لنډیز', ur: 'خلاصہ', en: 'In short' },
    body: {
      ps: '• نوم لیکنې یا حساب ته اړتیا نشته.\n• هر څه چې تاسو لیکئ یا ثبتوئ یوازې ستاسو د دې وسیلې په براوزر کې ساتل کیږي او زموږ سرور ته نه لېږل کیږي.\n• یوازې شخصي ډایري کوډ (انکرپټ) کېدای شي، او هغه هم یوازې کله چې تاسو PIN فعال کړئ. نور معلومات کوډ شوي نه دي.\n• موږ اعلانونه، د کارونې تعقیب (analytics)، کوکیز یا د تېروتنو راپور لېږونکي نه کاروو.\n• هر وخت کولی شئ خپل ټول معلومات پاک کړئ.',
      ur: '• رجسٹریشن یا اکاؤنٹ کی ضرورت نہیں۔\n• آپ جو کچھ لکھتے یا درج کرتے ہیں وہ صرف اس ڈیوائس کے براؤزر میں محفوظ ہوتا ہے اور ہمارے سرور پر نہیں بھیجا جاتا۔\n• صرف ذاتی جرنل انکرپٹ ہو سکتا ہے، اور وہ بھی تب جب آپ PIN آن کریں۔ باقی ڈیٹا انکرپٹ نہیں ہے۔\n• ہم اشتہارات، استعمال کی ٹریکنگ (analytics)، کوکیز یا ایرر رپورٹنگ سروس استعمال نہیں کرتے۔\n• آپ کسی بھی وقت اپنا تمام ڈیٹا حذف کر سکتے ہیں۔',
      en: '• No sign-up or account is needed.\n• Everything you write or record is stored only in this device’s browser and is not sent to our server.\n• Only the private journal can be encrypted, and only when you turn on its PIN. Other data is not encrypted.\n• We use no ads, no usage analytics, no cookies and no error-reporting service.\n• You can delete all your data at any time.',
    },
  },
  {
    heading: { ps: 'په دې وسیله کې څه ساتل کیږي', ur: 'اس ڈیوائس پر کیا محفوظ ہوتا ہے', en: 'What is stored on this device' },
    body: {
      ps: 'د براوزر په محلي ذخیره (localStorage) کې، یوازې کله چې تاسو دا برخې وکاروئ:\n• ژبه او ټاکل شوې ولسوالۍ\n• د مزاج ثبتونه (خوب، فشار، انرژي، لاملونه او یادښت)\n• شخصي ډایري (ساده متن، یا کوډ شوې که PIN فعال وي)\n• هغه لیکونه چې ما ونه لېږل (ساده متن)\n• د ډاکټر د لیدنې یادښتونه\n• د «زه څه کنټرولولی شم» تمرین\n• د ورځني فعالیت، لوبو، باغ او د فعالیتونو لیست\n• د یادونې وخت\nد ځان ارزونې ځوابونه هېڅ چېرې نه ساتل کیږي. موږ IndexedDB یا کوکیز نه کاروو.',
      ur: 'براؤزر کی مقامی اسٹوریج (localStorage) میں، صرف جب آپ یہ حصے استعمال کریں:\n• زبان اور منتخب ضلع\n• موڈ کے اندراجات (نیند، دباؤ، توانائی، وجوہات اور نوٹ)\n• ذاتی جرنل (سادہ متن، یا PIN آن ہو تو انکرپٹ شدہ)\n• وہ خطوط جو میں نے نہیں بھیجے (سادہ متن)\n• ڈاکٹر کی ملاقات کے نوٹس\n• «میں کیا کر سکتا ہوں» مشق\n• روزانہ سرگرمی، گیمز، باغ اور سرگرمیوں کی فہرست\n• یاد دہانی کا وقت\nخود جائزے کے جوابات کہیں محفوظ نہیں ہوتے۔ ہم IndexedDB یا کوکیز استعمال نہیں کرتے۔',
      en: 'In the browser’s local storage (localStorage), only when you use these parts of the app:\n• your language and chosen district\n• mood check-ins (sleep, stress, energy, factors and notes)\n• the private journal (plain text, or encrypted if the PIN is on)\n• “Letters I never sent” (plain text)\n• doctor-visit notes\n• the “What can I control” exercise\n• daily activity, games, garden and an activity list\n• your reminder time\nSelf-check answers are never saved. We do not use IndexedDB or cookies.',
    },
  },
  {
    heading: { ps: 'د PIN قلف او کوډ کول', ur: 'PIN لاک اور انکرپشن', en: 'PIN lock and encryption' },
    body: {
      ps: '• یوازې شخصي ډایري د PIN سره کوډ کېدای شي. د مزاج ثبتونه، لیکونه، یادښتونه او نور شیان کوډ شوي نه دي.\n• کوډ کول د براوزر Web Crypto په مرسته کیږي: AES-GCM (۲۵۶-bit). کیلي له ستاسو PIN څخه د PBKDF2-SHA-256 (۶۰۰،۰۰۰ ځله) او یو تصادفي مالګې (salt) په مرسته جوړېږي.\n• PIN او د هغه هېڅ نسخه نه ساتل کیږي.\n• کله چې ډایري قلف وي، د لیکنو ساده نسخه چېرته نه پاتې کیږي. ډایري د «همدا اوس قلف کړئ» سره، یا د ایپ له دوه دقیقو شاته پاتې کېدو وروسته، قلف کیږي.\n• محدودیت: که څوک ستاسو ټیلیفون او تخنیکي مهارت ولري، لنډ PIN اټکل کولی شي. اوږد PIN ډېر خوندي دی. که PIN هېر شي، ډایري بېرته نه شي راګرځېدای.',
      ur: '• صرف ذاتی جرنل PIN سے انکرپٹ ہو سکتا ہے۔ موڈ کے اندراجات، خطوط، نوٹس اور باقی چیزیں انکرپٹ نہیں ہیں۔\n• انکرپشن براؤزر کے Web Crypto سے ہوتی ہے: AES-GCM (۲۵۶-bit)۔ چابی آپ کے PIN سے PBKDF2-SHA-256 (۶ لاکھ مرتبہ) اور ایک تصادفی salt کے ذریعے بنتی ہے۔\n• PIN یا اس کی کوئی شکل محفوظ نہیں کی جاتی۔\n• جب جرنل لاک ہو تو تحریروں کی کوئی سادہ کاپی کہیں نہیں رہتی۔ جرنل «ابھی لاک کریں» سے، یا ایپ دو منٹ پس منظر میں رہنے کے بعد، لاک ہو جاتا ہے۔\n• حد: آپ کا فون اور تکنیکی مہارت رکھنے والا شخص مختصر PIN کا اندازہ لگا سکتا ہے۔ لمبا PIN زیادہ محفوظ ہے۔ PIN بھولنے پر جرنل واپس نہیں آ سکتا۔',
      en: '• Only the private journal can be encrypted with a PIN. Mood check-ins, letters, notes and everything else are not encrypted.\n• Encryption uses the browser’s Web Crypto: AES-GCM (256-bit). The key is derived from your PIN with PBKDF2-SHA-256 (600,000 rounds) and a random salt.\n• The PIN, and any form of it, is never stored.\n• While the journal is locked, no plain-text copy of your entries is kept anywhere. It locks when you tap “Lock now”, or after the app has been in the background for two minutes.\n• Limitation: someone with your phone and technical skill could guess a short PIN. A longer PIN is much safer. If you forget the PIN, the journal cannot be recovered.',
    },
  },
  {
    heading: { ps: 'آفلاین ذخیره', ur: 'آف لائن اسٹوریج', en: 'Offline storage' },
    body: {
      ps: 'د آفلاین کار لپاره، یو service worker د ایپ عامې پاڼې، انځورونه او کوډ ستاسو په وسیله کې ساتي (Cache Storage). په دې کې ستاسو شخصي معلومات نه شته، ځکه ستاسو لیکنې هېڅکله سرور ته نه ځي.',
      ur: 'آف لائن کام کے لیے ایک service worker ایپ کے عوامی صفحات، تصاویر اور کوڈ آپ کی ڈیوائس پر محفوظ کرتا ہے (Cache Storage)۔ اس میں آپ کا ذاتی ڈیٹا شامل نہیں ہوتا، کیونکہ آپ کی تحریریں کبھی سرور پر نہیں جاتیں۔',
      en: 'For offline use, a service worker keeps the app’s public pages, images and code on your device (Cache Storage). Your personal data is never part of this, because your writing never goes to a server.',
    },
  },
  {
    heading: { ps: 'شریک ټیلیفونونه او یادونې', ur: 'مشترکہ فون اور یاد دہانیاں', en: 'Shared phones and reminders' },
    body: {
      ps: 'که بل څوک هم ستاسو ټیلیفون کاروي، هغوی ښايي ستاسو ناکوډ شوي یادښتونه ولیدلی شي. د ټیلیفون قلف او د ډایري PIN وکاروئ، یا وروسته خپل معلومات پاک کړئ. یادونې یوازې «یوه نرمه یادونه» لیکي او هېڅ شخصي معلومات نه ښيي.',
      ur: 'اگر کوئی اور بھی آپ کا فون استعمال کرتا ہے تو وہ آپ کے غیر انکرپٹ نوٹس دیکھ سکتا ہے۔ فون کا لاک اور جرنل کا PIN استعمال کریں، یا بعد میں اپنا ڈیٹا حذف کریں۔ یاد دہانیوں میں صرف «ایک ہلکی یاد دہانی» لکھا ہوتا ہے، کوئی ذاتی معلومات نہیں۔',
      en: 'If someone else uses your phone, they may be able to see notes that are not encrypted. Use a phone lock and the journal PIN, or delete your data afterwards. Reminders only say “A gentle reminder” and never show personal details.',
    },
  },
  {
    heading: { ps: 'کوربه توب او نور خدمتونه', ur: 'ہوسٹنگ اور دیگر سروسز', en: 'Hosting and other services' },
    body: {
      ps: '• دا ویب پاڼه په Vercel کوربه ده. لکه د هرې ویب پاڼې په څېر، کوربه د پاڼو د راوړلو لپاره عادي تخنیکي معلومات (لکه IP پته او د براوزر ډول) ویني. ستاسو لیکنې هلته نه لېږل کیږي.\n• د دې لپاره چې پوه شي نوې نسخه شته که نه، ایپ له همدې ویب پاڼې یوازې د اوسنۍ نسخې شمېره غواړي. ستاسو په اړه هېڅ نه لېږل کیږي.\n• فونټونه او انځورونه له همدې ویب پاڼې راځي.\n• «اورېدل» برخه ستاسو د ټیلیفون خپل غږ (text-to-speech) کاروي. ځینې ټیلیفونونه دا کار آنلاین کوي.\n• که «په واټساپ ولېږئ» ووهئ، یوازې هغه پیغام چې تاسو یې وینئ واټساپ ته ځي.',
      ur: '• یہ ویب سائٹ Vercel پر ہوسٹ ہے۔ ہر ویب سائٹ کی طرح، ہوسٹ صفحات پہنچانے کے لیے عام تکنیکی معلومات (جیسے IP ایڈریس اور براؤزر کی قسم) دیکھتا ہے۔ آپ کی تحریریں وہاں نہیں بھیجی جاتیں۔\n• نیا ورژن آیا ہے یا نہیں، یہ جاننے کے لیے ایپ اسی ویب سائٹ سے صرف موجودہ ورژن نمبر پوچھتی ہے۔ آپ کے بارے میں کچھ نہیں بھیجا جاتا۔\n• فونٹس اور تصاویر اسی ویب سائٹ سے آتی ہیں۔\n• «سنیں» والا حصہ آپ کے فون کی اپنی آواز (text-to-speech) استعمال کرتا ہے۔ کچھ فون یہ کام آن لائن کرتے ہیں۔\n• اگر آپ «واٹس ایپ پر بھیجیں» دبائیں تو صرف وہی پیغام واٹس ایپ پر جاتا ہے جو آپ دیکھ رہے ہیں۔',
      en: '• This website is hosted on Vercel. As with any website, the host sees ordinary technical details (such as your IP address and browser type) to deliver pages. Your writing is never sent there.\n• To know whether a newer version exists, the app asks this website for its current version number. Nothing about you is sent.\n• Fonts and images come from this website itself.\n• “Listen” uses your phone’s own text-to-speech voice. Some phones do this online.\n• If you tap “Send on WhatsApp”, only the message you can see is passed to WhatsApp.',
    },
  },
  {
    heading: { ps: 'هغه څه چې موږ یې نه کوو', ur: 'ہم کیا نہیں کرتے', en: 'What we do not do' },
    body: {
      ps: '• ستاسو شخصي لیکنې مصنوعي ذهانت (AI) خدماتو ته نه لېږو.\n• ستاسو معلومات له کورنۍ، کارګمارونکي یا بل چا سره نه شریکوو.\n• اعلانونه، تعقیبونکي یا د تېروتنو راپورونه نه کاروو.',
      ur: '• ہم آپ کی ذاتی تحریریں کسی مصنوعی ذہانت (AI) سروس کو نہیں بھیجتے۔\n• ہم آپ کا ڈیٹا گھر والوں، آجر یا کسی اور سے شیئر نہیں کرتے۔\n• ہم اشتہارات، ٹریکرز یا ایرر رپورٹس استعمال نہیں کرتے۔',
      en: '• We do not send your personal writing to any AI service.\n• We do not share your data with family, employers or anyone else.\n• We do not use ads, trackers or error reports.',
    },
  },
  {
    heading: { ps: 'خپل معلومات پاکول', ur: 'اپنا ڈیٹا حذف کرنا', en: 'Deleting your data' },
    body: {
      ps: 'لاندې تڼۍ ټول هغه شخصي معلومات پاکوي چې ذهني سکون په دې براوزر کې ساتلي (ټول هغه توکي چې نوم یې په "zs-" پیلیږي)، یوازې ستاسو ژبه پاتې کیږي. د ایپ آفلاین نسخه پاتې کیږي ځکه شخصي معلومات نه لري. د نورو ویب پاڼو معلومات نه پاکیږي.',
      ur: 'نیچے والا بٹن وہ تمام ذاتی ڈیٹا حذف کرتا ہے جو ذہنی سکون نے اس براؤزر میں رکھا ہے (ہر وہ چیز جس کا نام "zs-" سے شروع ہو)، صرف آپ کی زبان باقی رہتی ہے۔ ایپ کی آف لائن کاپی باقی رہتی ہے کیونکہ اس میں ذاتی ڈیٹا نہیں۔ دوسری ویب سائٹس کا ڈیٹا حذف نہیں ہوتا۔',
      en: 'The button below deletes all personal data ZehniSakoon keeps in this browser (every item whose name starts with "zs-"), keeping only your language. The offline copy of the app stays because it holds no personal data. Other websites’ data is not touched.',
    },
  },
  {
    heading: { ps: 'راتلونکي خدمتونه', ur: 'آئندہ سروسز', en: 'Future services' },
    body: {
      ps: 'که وروسته داسې خدمتونه راشي چې سرور ته اړتیا لري (لکه له ماهر سره ملاقات)، موږ به مخکې له مخکې په ښکاره ووایو چې کوم معلومات اخیستل کیږي، ولې، او ستاسو اجازه به واخلو. دا پاڼه به هم تازه شي.',
      ur: 'اگر بعد میں ایسی سروسز آئیں جنہیں سرور کی ضرورت ہو (جیسے ماہر سے ملاقات)، تو ہم پہلے واضح بتائیں گے کہ کون سا ڈیٹا لیا جائے گا، کیوں، اور آپ کی اجازت لیں گے۔ یہ صفحہ بھی اپ ڈیٹ ہوگا۔',
      en: 'If services that need a server are added later (such as booking a professional), we will first explain clearly what data is collected and why, and ask for your consent. This page will be updated too.',
    },
  },
];

export default function PrivacyPage() {
  const { tr, dir } = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'محرمیت', ur: 'رازداری کی پالیسی', en: 'Privacy policy' }} />
      <Prose sections={SECTIONS} />
      <section className="glass-card rounded-2xl p-5 mt-4">
        <h2 className="text-lg font-bold text-ocean-700 mb-2">{tr({ ps: 'خپل معلومات پاک کړئ', ur: 'اپنا ڈیٹا حذف کریں', en: 'Delete your data' })}</h2>
        <p className="text-gray-600 mb-3">{tr({ ps: 'دا تڼۍ هر هغه څه پاکوي چې ذهني سکون په دې وسیله کې ساتلي.', ur: 'یہ بٹن وہ سب کچھ حذف کر دیتا ہے جو ذہنی سکون نے اس ڈیوائس پر محفوظ کیا ہے۔', en: 'This button removes everything ZehniSakoon has saved on this device.' })}</p>
        <DeleteDataButton />
      </section>
      <p className="text-xs text-gray-500 mt-4">{tr({ ps: 'وروستی تازه کول:', ur: 'آخری تجدید:', en: 'Last updated:' })} <span dir="ltr">2026-12-15</span></p>
    </div>
  );
}
