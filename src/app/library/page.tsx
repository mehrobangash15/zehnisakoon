'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';

type Topic = 'depression' | 'anxiety' | 'ptsd' | 'stigma' | 'sleep' | 'anger';

export default function LibraryPage() {
  const { t, dir, lang } = useLanguage();
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);

  const topics: { key: Topic; icon: string; titleKey: string }[] = [
    { key: 'depression', icon: '😞', titleKey: 'libDepression' },
    { key: 'anxiety', icon: '😰', titleKey: 'libAnxiety' },
    { key: 'ptsd', icon: '💔', titleKey: 'libPTSD' },
    { key: 'stigma', icon: '🤫', titleKey: 'libStigma' },
    { key: 'sleep', icon: '😴', titleKey: 'sleep' },
    { key: 'anger', icon: '😤', titleKey: 'anger' },
  ];

  const content: Record<Topic, { title: Record<string, string>; sections: { heading: Record<string, string>; body: Record<string, string> }[] }> = {
    depression: {
      title: { ps: 'اداسی او ناامیدی', ur: 'اداسی اور ناامیدی', en: 'Sadness & Feeling Low' },
      sections: [
        {
          heading: { ps: 'دا څه ده؟', ur: 'یہ کیا ہے؟', en: 'What is it?' },
          body: {
            ps: 'کله ناکله هر څوک خفه کیږي. مګر کله چې دا اداسی ډیره اوږده وي، او هیڅ شی ښه نه احساسیږي، نو دا یوه ستونزه ده. دا خپله غلطي نه ده — دا یو ناروغي ده چې علاج لري.',
            ur: 'کبھی کبھار ہر کوئی اداس ہوتا ہے۔ لیکن جب یہ اداسی بہت لمبی ہو، اور کوئی چیز اچھی نہ لگے، تو یہ ایک مسئلہ ہے۔ یہ آپ کی غلطی نہیں — یہ ایک بیماری ہے جس کا علاج ہو سکتا ہے۔',
            en: 'Everyone feels sad sometimes. But when the sadness lasts a very long time and nothing feels good anymore, it is a problem. It is not your fault — it is an illness that can be treated.',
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
            ps: '✓ د چا سره خبرې وکړئ\n✓ هره ورځ لږ تګ راتګ وکړئ\n✓ ځان سره مهربانه اوسئ\n✓ ماهر سره خبرې وکړئ — مرسته شته',
            ur: '✓ کسی سے بات کریں\n✓ ہر روز تھوڑا چلیں پھریں\n✓ اپنے ساتھ مہربان رہیں\n✓ ماہر سے بات کریں — مدد موجود ہے',
            en: '✓ Talk to someone\n✓ Walk a little every day\n✓ Be kind to yourself\n✓ Talk to an expert — help is available',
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
            ps: 'لږه پریشاني عادي ده. مګر کله چې تاسو ډیر ویریږئ، زړه تیزیږي، او د تنفس ستونزه شي — نو دا د پریشانۍ ناروغي ده. دا عام ده او علاج لري.',
            ur: 'تھوڑی فکر عام ہے۔ لیکن جب بہت زیادہ ڈر لگے، دل تیز دھڑکے، اور سانس مشکل ہو — تو یہ پریشانی کی بیماری ہے۔ یہ عام ہے اور علاج ہو سکتا ہے۔',
            en: 'A little worry is normal. But when you feel very scared, your heart beats fast, and it is hard to breathe — that is an anxiety problem. It is common and can be treated.',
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
            ps: '✓ ورو سانس واخلئ\n✓ د ۵-۴-۳-۲-۱ تمرین وکړئ\n✓ لږ تګ راتګ وکړئ\n✓ چای یا قهوه کم کړئ\n✓ ماهر سره خبرې وکړئ',
            ur: '✓ آہستہ سانس لیں\n✓ ۵-۴-۳-۲-۱ کی مشق کریں\n✓ تھوڑا چلیں پھریں\n✓ چائے یا کافی کم کریں\n✓ ماہر سے بات کریں',
            en: '✓ Breathe slowly\n✓ Do the 5-4-3-2-1 exercise\n✓ Walk a little\n✓ Drink less tea or coffee\n✓ Talk to an expert',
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
            ps: 'کله چې یو ډیر بد واقعه شي (سیلاب، زلزله، تاوتریخوالی) — وروسته یې بد یادونه راځي، ویره راځي، او خوب خرابیږي. دا عادي غبرګون دی. مرسته شته.',
            ur: 'جب کوئی بہت بری واقعہ ہو (سیلاب، زلزلہ، تشدد) — اس کے بعد بری یادیں آتی ہیں، ڈر لگتا ہے، اور نیند خراب ہوتی ہے۔ یہ عام ردعمل ہے۔ مدد موجود ہے۔',
            en: 'When something very bad happens (flood, earthquake, violence) — afterwards bad memories come back, you feel scared, and sleep gets bad. This is a normal reaction. Help is available.',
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
            ps: 'ډیری خلک فکر کوي چې د دماغي ناروغۍ خبره کول شرم ده. دا غلط ده. دماغي ناروغي هم د بدن ناروغي ده — لکه چې تبه درلودل شرم نه ده.',
            ur: 'بہت سے لوگ سوچتے ہیں کہ ذہنی بیماری کی بات کرنا شرم ہے۔ یہ غلط ہے۔ ذہنی بیماری بھی جسم کی بیماری ہے — جیسے بخار ہونا شرم نہیں ہے۔',
            en: 'Many people think talking about mental illness is shameful. This is wrong. Mental illness is also a body illness — just like having a fever is not shameful.',
          },
        },
        {
          heading: { ps: 'رښتیا', ur: 'حقیقت', en: 'The Truth' },
          body: {
            ps: '• دماغي ناروغي عام ده — هر ۳ کسانو کې ۱ تجربه کوي\n• دا ستاسو غلطي نه ده\n• دا ضعیفي نه ده — دا تکلیف ده\n• علاج شته\n• مرسته غوښتل شجاعت ده',
            ur: '• ذہنی بیماری عام ہے — ہر ۳ میں سے ۱ شخص کو ہوتی ہے\n• یہ آپ کی غلطی نہیں ہے\n• یہ کمزوری نہیں — یہ تکلیف ہے\n• علاج ہو سکتا ہے\n• مدد مانگنا بہادری ہے',
            en: '• Mental illness is common — 1 in 3 people experience it\n• It is not your fault\n• It is not weakness — it is a difficulty\n• It can be treated\n• Asking for help is bravery',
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
            ps: '✓ ورو ۱۰ پورې وشمیرئ\n✓ هغه ځای پریږدئ\n✓ ژوره سانس واخلئ\n✓ د دمبلو تمرین وکړئ\n✓ خبرې وکړئ — ضرب مه وهئ',
            ur: '✓ آہستہ ۱۰ تک گنیں\n✓ وہ جگہ چھوڑ دیں\n✓ گہری سانس لیں\n✓ ورزش کریں\n✓ بات کریں — مارنا نہیں',
            en: '✓ Count slowly to 10\n✓ Leave that place\n✓ Take deep breaths\n✓ Exercise\n✓ Talk it out — do not hit',
          },
        },
      ],
    },
  };

  if (activeTopic) {
    const c = content[activeTopic];
    return (
      <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
        <PageHeader titleKey="menuLibrary" />

        <div className="mt-4">
          <h2 className="text-2xl font-bold text-emerald-800 mb-4">
            {topics.find(t => t.key === activeTopic)?.icon} {c.title[lang] || c.title.en}
          </h2>

          {c.sections.map((sec, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-sm mb-4">
              <h3 className="text-lg font-bold text-gray-800 mb-2">{sec.heading[lang] || sec.heading.en}</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{sec.body[lang] || sec.body.en}</p>
            </div>
          ))}

          <button
            onClick={() => setActiveTopic(null)}
            className="block w-full text-center bg-emerald-100 text-emerald-700 py-4 rounded-xl text-lg font-medium mt-4"
          >
            ← {lang === 'ps' ? 'واپس' : lang === 'ur' ? 'واپس' : 'Back'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuLibrary" />

      <p className="text-gray-600 mt-4 mb-6 text-center">
        {lang === 'ps' ? 'په ساده ژبه معلومات — پوه شئ او ځان ته پام وکړئ' : lang === 'ur' ? 'آسان زبان میں معلومات — سمجھیں اور اپنا خیال رکھیں' : 'Information in simple words — understand and take care of yourself'}
      </p>

      <div className="space-y-3">
        {topics.map((topic) => (
          <button
            key={topic.key}
            onClick={() => setActiveTopic(topic.key)}
            className="w-full text-start bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4 hover:bg-purple-50 active:scale-[0.98] transition-all"
          >
            <span className="text-3xl">{topic.icon}</span>
            <span className="text-lg font-bold text-gray-800">
              {content[topic.key].title[lang] || content[topic.key].title.en}
            </span>
          </button>
        ))}
      </div>

      {/* Link to research section */}
      <a
        href="/library/research"
        className="block mt-6 text-center bg-indigo-100 text-indigo-700 py-4 rounded-xl text-lg font-medium"
      >
        🔬 {t('menuResearch' as any)}
      </a>
    </div>
  );
}
