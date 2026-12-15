'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import ReviewNotice from '@/components/ReviewNotice';
import { GENERAL_HELP, WHO } from '@/data/articles';

type Topic = 'depression' | 'anxiety' | 'ptsd' | 'stigma' | 'sleep' | 'anger';

/** Genuine sources for each topic (WHO fact sheets and guides). */
const LIBRARY_REFS: Partial<Record<Topic, { label: string; url: string }[]>> = {
  depression: [WHO.depression, WHO.thinkingHealthy],
  anxiety: [WHO.anxiety, WHO.selfHelp],
  ptsd: [WHO.emergencies, WHO.pmplus],
  stigma: [WHO.disorders],
  sleep: [WHO.adolescents],
  anger: [WHO.selfHelp],
};

const topicIcons: Record<Topic, React.ReactNode> = {
  depression: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
    </svg>
  ),
  anxiety: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><line x1="8" y1="15" x2="16" y2="15"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
    </svg>
  ),
  ptsd: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  ),
  stigma: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  sleep: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  ),
  anger: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><path d="M7.5 8l2 1.5"/><path d="M16.5 8l-2 1.5"/>
    </svg>
  ),
};

const topicGradients: Record<Topic, string> = {
  depression: 'from-ocean-400 to-ocean-600',
  anxiety: 'from-sunset-400 to-sunset-600',
  ptsd: 'from-lavender-400 to-lavender-600',
  stigma: 'from-lavender-400 to-lavender-600',
  sleep: 'from-ocean-500 to-ocean-700',
  anger: 'from-sunset-400 to-sunset-600',
};

export default function LibraryPage() {
  const { t, tr, dir, lang } = useLanguage();
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);

  // Open a topic straight from a link such as /library#sleep
  useEffect(() => {
    const open = () => {
      const h = window.location.hash.replace('#', '') as Topic;
      setActiveTopic(h && h in topicIcons ? h : null);
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);

  const topics: { key: Topic; titleKey: string }[] = [
    { key: 'depression', titleKey: 'libDepression' },
    { key: 'anxiety', titleKey: 'libAnxiety' },
    { key: 'ptsd', titleKey: 'libPTSD' },
    { key: 'stigma', titleKey: 'libStigma' },
    { key: 'sleep', titleKey: 'sleep' },
    { key: 'anger', titleKey: 'anger' },
  ];

  const content: Record<Topic, { title: Record<string, string>; sections: { heading: Record<string, string>; body: Record<string, string> }[] }> = {
    depression: {
      title: { ps: 'اداسی او ناامیدی', ur: 'اداسی اور ناامیدی', en: 'Sadness & Feeling Low' },
      sections: [
        {
          heading: { ps: 'دا څه ده؟', ur: 'یہ کیا ہے؟', en: 'What is it?' },
          body: {
            ps: 'کله ناکله هر څوک خفه کیږي. خو که خپګان یا له شیانو د خوند ورکېدل د دوو اونیو یا ډېر وخت لپاره اکثره ورځې دوام وکړي او ورځنی ژوند ګران کړي، کېدای شي دا خفګان (ډیپریشن) وي. دا ستاسو ګناه یا کمزوري نه ده، او درملنه یې شته.',
            ur: 'کبھی کبھار ہر کوئی اداس ہوتا ہے۔ لیکن اگر اداسی یا چیزوں میں دلچسپی ختم ہونا دو ہفتے یا زیادہ تک اکثر دن رہے اور روزمرہ زندگی مشکل بنا دے، تو یہ ڈپریشن ہو سکتا ہے۔ یہ آپ کی غلطی یا کمزوری نہیں، اور اس کا علاج موجود ہے۔',
            en: 'Everyone feels sad sometimes. But when low mood or loss of interest lasts most days for two weeks or more and makes daily life hard, it may be depression. It is not your fault or a weakness, and it can be treated.',
          },
        },
        {
          heading: { ps: 'نښې', ur: 'نشانیاں', en: 'Signs' },
          body: {
            ps: '• ټول وخت خفه احساس\n• د خوب ستونزې\n• د خوراک نه خوښول\n• هیڅ شی ته دل نه کول\n• ډیر ستړی احساس\n• پخپل ځان کې بد فکرونه',
            ur: '• ہر وقت اداس محسوس کرنا\n• نیند میں مسئلہ\n• کھانے کا دل نہ کرنا\n• کسی چیز میں دل نہ لگنا\n• بہت تھکاوٹ\n• اپنے بارے میں برے خیالات',
            en: '• Feeling sad all the time\n• Trouble sleeping\n• Not wanting to eat\n• Not interested in anything\n• Feeling very tired\n• Bad thoughts about yourself',
          },
        },
        {
          heading: { ps: 'څه کولی شئ؟', ur: 'کیا کر سکتے ہیں؟', en: 'What can you do?' },
          body: {
            ps: '✓ د چا سره خبرې وکړئ\n✓ هره ورځ یو کوچنی کار وکړئ چې پخوا مو ورته ارزښت ورکاوه، که څه هم زړه مو نه غواړي\n✓ هره ورځ لږ تګ راتګ وکړئ\n✓ کله چې سخت فکرونه راشي، ځان وپوښتئ: ایا دا په بشپړه توګه رښتیا دي؟ زما ملګري به څه ویل؟\n✓ ماهر سره خبرې وکړئ — مرسته شته\n✓ که د ژوند پای ته رسولو فکرونه لرئ، همدا اوس مرسته وغواړئ (۱۱۲۲)',
            ur: '✓ کسی سے بات کریں\n✓ روزانہ کوئی ایک چھوٹا کام کریں جو پہلے آپ کے لیے اہم تھا، چاہے دل نہ چاہے\n✓ ہر روز تھوڑا چلیں پھریں\n✓ جب سخت خیالات آئیں تو خود سے پوچھیں: کیا یہ پوری طرح سچ ہے؟ میرا دوست کیا کہتا؟\n✓ ماہر سے بات کریں — مدد موجود ہے\n✓ اگر زندگی ختم کرنے کے خیالات ہوں تو ابھی مدد لیں (۱۱۲۲)',
            en: '✓ Talk to someone\n✓ Do one small thing each day that used to matter to you, even if you do not feel like it\n✓ Walk a little every day\n✓ When harsh thoughts come, ask: is this completely true? What would I tell a friend?\n✓ Talk to an expert — help is available\n✓ If you have thoughts of ending your life, get help now (1122)',
          },
        },
      ],
    },
    anxiety: {
      title: { ps: 'پریشاني او ویره', ur: 'پریشانی اور ڈر', en: 'Worry & Fear' },
      sections: [
        {
          heading: { ps: 'دا څه ده؟', ur: 'یہ کیا ہے؟', en: 'What is it?' },
          body: {
            ps: 'لږه اندېښنه عادي ده او بدن مو له خطر څخه ساتي. خو که اندېښنه یا وېره ډېره شي، کنټرول یې ګران وي، ډېر وخت دوام وکړي او ورځنی ژوند خراب کړي، کېدای شي د اندېښنې ستونزه وي. زړه درزېدل او چټکه ساه د بدن د خطر زنګ نښې دي. دا عام دي او درملنه لري.',
            ur: 'تھوڑی فکر عام ہے اور جسم کو خطرے سے بچاتی ہے۔ لیکن اگر فکر یا ڈر بہت زیادہ ہو، قابو میں نہ آئے، لمبے عرصے تک رہے اور روزمرہ زندگی متاثر کرے، تو یہ پریشانی (اینگزائٹی) کا مسئلہ ہو سکتا ہے۔ دل تیز دھڑکنا اور تیز سانس جسم کے خطرے کے الارم کی نشانیاں ہیں۔ یہ عام ہے اور علاج ہو سکتا ہے۔',
            en: 'A little worry is normal and helps keep us safe. But when worry or fear is strong, hard to control, lasts a long time and gets in the way of daily life, it may be an anxiety problem. A racing heart and fast breathing are the body’s alarm system. Anxiety problems are common and can be treated.',
          },
        },
        {
          heading: { ps: 'نښې', ur: 'نشانیاں', en: 'Signs' },
          body: {
            ps: '• ټول وخت فکرمند\n• زړه تیز ټکان\n• لاسونه ولړزیږي\n• خوب نه راځي\n• ناڅاپي ویره\n• پېټ خرابیږي',
            ur: '• ہر وقت فکر مند\n• دل تیز دھڑکنا\n• ہاتھ کانپنا\n• نیند نہ آنا\n• اچانک ڈر لگنا\n• پیٹ خراب ہونا',
            en: '• Worrying all the time\n• Heart beating fast\n• Hands shaking\n• Cannot sleep\n• Sudden fear\n• Stomach problems',
          },
        },
        {
          heading: { ps: 'څه کولی شئ؟', ur: 'کیا کر سکتے ہیں؟', en: 'What can you do?' },
          body: {
            ps: '✓ ورو او په آرامۍ ساه واخلئ\n✓ د ۵-۴-۳-۲-۱ تمرین وکړئ\n✓ له هغو شیانو چې ترې ډډه کوئ، ورو ورو او په کوچنیو ګامونو مخ شئ\n✓ لږ تګ راتګ وکړئ\n✓ چای یا قهوه کم کړئ\n✓ ماهر سره خبرې وکړئ',
            ur: '✓ آہستہ اور آرام سے سانس لیں\n✓ ۵-۴-۳-۲-۱ کی مشق کریں\n✓ جن چیزوں سے آپ بچتے ہیں، ان کا سامنا آہستہ آہستہ چھوٹے قدموں میں کریں\n✓ تھوڑا چلیں پھریں\n✓ چائے یا کافی کم کریں\n✓ ماہر سے بات کریں',
            en: '✓ Breathe slowly and comfortably\n✓ Do the 5-4-3-2-1 exercise\n✓ Face things you avoid gradually, in small steps\n✓ Walk a little\n✓ Drink less tea or coffee\n✓ Talk to an expert',
          },
        },
      ],
    },
    ptsd: {
      title: { ps: 'د صدمې وروسته', ur: 'صدمے کے بعد', en: 'After a Bad Experience' },
      sections: [
        {
          heading: { ps: 'دا څه ده؟', ur: 'یہ کیا ہے؟', en: 'What is it?' },
          body: {
            ps: 'کله چې یو ډیر بد واقعه شي (سیلاب، زلزله، تاوتریخوالی) — وروسته یې بد یادونه راځي، ویره راځي، او خوب خرابیږي. دا عام غبرګونونه دي. که له یوې میاشتې زیات دوام وکړي یا ورځنی ژوند ګران کړي، مرسته شته.',
            ur: 'جب کوئی بہت بری واقعہ ہو (سیلاب، زلزلہ، تشدد) — اس کے بعد بری یادیں آتی ہیں، ڈر لگتا ہے، اور نیند خراب ہوتی ہے۔ یہ عام ردعمل ہیں۔ اگر یہ ایک ماہ سے زیادہ رہیں یا روزمرہ زندگی مشکل بنائیں تو مدد موجود ہے۔',
            en: 'When something very bad happens (flood, earthquake, violence) — afterwards bad memories come back, you feel scared, and sleep gets bad. These are common reactions. If they last more than a month or make daily life hard, help is available.',
          },
        },
        {
          heading: { ps: 'نښې', ur: 'نشانیاں', en: 'Signs' },
          body: {
            ps: '• بد یادونه بیا بیا راځي\n• د شپې بد خوبونه\n• د هغه ځای یا خلکو څخه ډډه\n• ناڅاپي ویره\n• ته غوسه',
            ur: '• بری یادیں بار بار آتی ہیں\n• رات کو برے خواب\n• اس جگہ یا لوگوں سے بچنا\n• اچانک ڈر\n• غصہ آنا',
            en: '• Bad memories keep coming back\n• Bad dreams at night\n• Avoiding that place or people\n• Sudden fear\n• Getting angry easily',
          },
        },
        {
          heading: { ps: 'څه کولی شئ؟', ur: 'کیا کر سکتے ہیں؟', en: 'What can you do?' },
          body: {
            ps: '✓ د باور کس سره خبرې وکړئ\n✓ خپل ځان ته وخت ورکړئ\n✓ د سکون تمرینونه وکړئ\n✓ ماهر مرسته غوښتل شرم نه ده',
            ur: '✓ کسی بھروسے والے سے بات کریں\n✓ اپنے آپ کو وقت دیں\n✓ سکون کی مشقیں کریں\n✓ ماہر سے مدد مانگنا شرم نہیں ہے',
            en: '✓ Talk to someone you trust\n✓ Give yourself time\n✓ Do calming exercises\n✓ Asking for expert help is not shameful',
          },
        },
      ],
    },
    stigma: {
      title: { ps: 'شرم او بدنامي', ur: 'شرم اور بدنامی', en: 'Shame & Stigma' },
      sections: [
        {
          heading: { ps: 'دا څه ده؟', ur: 'یہ کیا ہے؟', en: 'What is it?' },
          body: {
            ps: 'ډیری خلک فکر کوي چې د دماغي ناروغۍ خبره کول شرم ده. دا غلط ده. ذهني روغتیا ستونزې هم د روغتیا ستونزې دي، لکه نورې ناروغۍ. مرستې ته اړتیا شرم نه ده.',
            ur: 'بہت سے لوگ سوچتے ہیں کہ ذہنی بیماری کی بات کرنا شرم ہے۔ یہ غلط ہے۔ ذہنی صحت کے مسائل بھی صحت کے مسائل ہیں، دوسری بیماریوں کی طرح۔ مدد کی ضرورت ہونا شرم کی بات نہیں۔',
            en: 'Many people think talking about mental illness is shameful. This is wrong. Mental health problems are health problems, like any other illness. Needing help is nothing to be ashamed of.',
          },
        },
        {
          heading: { ps: 'رښتیا', ur: 'حقیقت', en: 'The Truth' },
          body: {
            ps: '• ذهني ستونزې عامې دي — د نړیوال روغتیا سازمان په وینا، په ۲۰۱۹ کې په نړۍ کې هر ۸ کسانو کې ۱ له ذهني ناروغۍ سره ژوند کاوه\n• دا ستاسو غلطي نه ده\n• دا ضعیفي نه ده — دا تکلیف ده\n• علاج شته\n• مرسته غوښتل شجاعت ده',
            ur: '• ذہنی مسائل عام ہیں — عالمی ادارۂ صحت کے مطابق ۲۰۱۹ میں دنیا میں ہر ۸ میں سے ۱ شخص کسی ذہنی بیماری کے ساتھ جی رہا تھا\n• یہ آپ کی غلطی نہیں ہے\n• یہ کمزوری نہیں — یہ تکلیف ہے\n• علاج ہو سکتا ہے\n• مدد مانگنا بہادری ہے',
            en: '• Mental health conditions are common — WHO estimates that in 2019, 1 in 8 people worldwide were living with a mental disorder\n• It is not your fault\n• It is not weakness — it is a difficulty\n• It can be treated\n• Asking for help is bravery',
          },
        },
      ],
    },
    sleep: {
      title: { ps: 'خوب', ur: 'نیند', en: 'Sleep' },
      sections: [
        {
          heading: { ps: 'ښه خوب ولې مهم دی؟', ur: 'اچھی نیند کیوں ضروری ہے؟', en: 'Why is good sleep important?' },
          body: {
            ps: 'خوب ستاسو دماغ ته آرام ورکوي. که خوب نه وي، فکر، پریشاني او ناراحتي زیاتیږي.',
            ur: 'نیند آپ کے دماغ کو آرام دیتی ہے۔ اگر نیند نہ ہو تو فکر، پریشانی اور ناراحتی بڑھتی ہے۔',
            en: 'Sleep gives your brain rest. Without sleep, worry, anxiety and sadness increase.',
          },
        },
        {
          heading: { ps: 'د ښه خوب لارې', ur: 'اچھی نیند کے طریقے', en: 'Tips for better sleep' },
          body: {
            ps: '✓ هره شپه په یو وخت بستره ته لاړ شئ\n✓ فون بند کړئ\n✓ تیاره تاریکه خونه\n✓ د ویده کیدو مخکې سانس تمرین وکړئ',
            ur: '✓ ہر رات ایک وقت پر سونے جائیں\n✓ فون بند کریں\n✓ اندھیرا کمرہ\n✓ سونے سے پہلے سانس کی مشق کریں',
            en: '✓ Go to bed at the same time every night\n✓ Turn off your phone\n✓ Dark room\n✓ Do breathing exercise before sleeping',
          },
        },
      ],
    },
    anger: {
      title: { ps: 'غوسه', ur: 'غصہ', en: 'Anger' },
      sections: [
        {
          heading: { ps: 'دا څه ده؟', ur: 'یہ کیا ہے؟', en: 'What is it?' },
          body: {
            ps: 'غوسه یو عادي احساس دی. مګر کله چې غوسه بیا بیا راشي او کنټرول نه شي، نو ستونزه جوړیږي.',
            ur: 'غصہ ایک عام احساس ہے۔ لیکن جب غصہ بار بار آئے اور قابو نہ ہو، تو مسئلہ بنتا ہے۔',
            en: 'Anger is a normal feeling. But when anger comes again and again and you cannot control it, it becomes a problem.',
          },
        },
        {
          heading: { ps: 'څه کولی شئ؟', ur: 'کیا کر سکتے ہیں؟', en: 'What can you do?' },
          body: {
            ps: '✓ ورو ۱۰ پورې وشمیرئ\n✓ هغه ځای پریږدئ\n✓ ورو ساه واخلئ\n✓ لږ ورزش وکړئ\n✓ خبرې وکړئ — ضرب مه وهئ',
            ur: '✓ آہستہ ۱۰ تک گنیں\n✓ وہ جگہ چھوڑ دیں\n✓ آہستہ سانس لیں\n✓ ورزش کریں\n✓ بات کریں — مارنا نہیں',
            en: '✓ Count slowly to 10\n✓ Leave that place\n✓ Breathe slowly\n✓ Exercise\n✓ Talk it out — do not hit',
          },
        },
      ],
    },
  };

  if (activeTopic) {
    const c = content[activeTopic];
    const gradient = topicGradients[activeTopic];
    return (
      <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
        <PageHeader titleKey="menuLibrary" />

        <div className="mt-4 animate-fade-in">
          {/* Topic header */}
          <div className="glass-card rounded-3xl p-6 mb-5 text-center">
            <div className={`inline-flex w-14 h-14 rounded-2xl bg-lavender-100 items-center justify-center text-ocean-700 mb-3`}>
              {topicIcons[activeTopic]}
            </div>
            <h2 className="text-2xl font-bold text-ocean-700">
              {c.title[lang] || c.title.en}
            </h2>
          </div>

          <ReviewNotice area="articles" updated="2026-12-15" />

          {/* Sections */}
          <div className="space-y-4 stagger-children">
            {c.sections.map((sec, i) => (
              <div key={i} className="glass-card rounded-2xl p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{sec.heading[lang] || sec.heading.en}</h3>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{sec.body[lang] || sec.body.en}</p>
              </div>
            ))}
            <div className="rounded-2xl bg-sunset-100/60 border border-sunset-200 p-5">
              <h3 className="text-lg font-bold text-gray-800 mb-2">{tr({ ps: 'کله مسلکي مرسته وغواړو', ur: 'پیشہ ورانہ مدد کب لیں', en: 'When to seek professional support' })}</h3>
              <p className="text-gray-700 leading-relaxed">{tr(GENERAL_HELP)}</p>
            </div>
            {LIBRARY_REFS[activeTopic] && (
              <div className="glass-card rounded-2xl p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{tr({ ps: 'سرچینې', ur: 'حوالہ جات', en: 'Sources' })}</h3>
                <ul className="text-sm space-y-1" dir="ltr" lang="en">
                  {LIBRARY_REFS[activeTopic].map((r) => <li key={r.url}><a className="underline text-ocean-700" href={r.url} target="_blank" rel="noopener noreferrer">{r.label}</a></li>)}
                </ul>
              </div>
            )}
          </div>

          <button
            onClick={() => { setActiveTopic(null); history.replaceState(null, '', '/library'); }}
            className="flex items-center justify-center gap-2 w-full mt-5 glass-card text-calm-600 py-4 rounded-2xl text-lg font-medium transition-all"
          >
            <svg className={`w-5 h-5 ${dir === 'rtl' ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
            </svg>
            {lang === 'ps' ? 'واپس' : lang === 'ur' ? 'واپس' : 'Back'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuLibrary" />

      <p className="text-gray-400 mt-4 mb-6 text-center animate-fade-in">
        {lang === 'ps' ? 'په ساده ژبه معلومات — پوه شئ او ځان ته پام وکړئ' : lang === 'ur' ? 'آسان زبان میں معلومات — سمجھیں اور اپنا خیال رکھیں' : 'Information in simple words — understand and take care of yourself'}
      </p>

      <div className="space-y-3 stagger-children">
        {topics.map((topic) => (
          <button
            key={topic.key}
            onClick={() => { setActiveTopic(topic.key); history.replaceState(null, '', `#${topic.key}`); window.scrollTo(0, 0); }}
            className="w-full text-start glass-card rounded-2xl p-5 flex items-center gap-4 active:scale-[0.98] transition-all duration-200 group"
          >
            <div className={`flex-shrink-0 w-12 h-12 rounded-2xl bg-lavender-100 flex items-center justify-center text-ocean-700 transition-shadow`}>
              {topicIcons[topic.key]}
            </div>
            <span className="text-lg font-bold text-gray-800 flex-1">
              {content[topic.key].title[lang] || content[topic.key].title.en}
            </span>
            <svg className={`w-5 h-5 text-gray-500 group-hover:text-calm-500 transition-colors ${dir === 'rtl' ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        ))}
      </div>

      {/* Research link */}
      <a
        href="/library/research"
        className="flex items-center justify-center gap-3 mt-6 bg-ocean-700 hover:bg-ocean-800 text-white py-4 rounded-full text-lg font-bold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        {t('menuResearch')}
      </a>
    </div>
  );
}
