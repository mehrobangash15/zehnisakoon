'use client';

import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';

export default function ResearchPage() {
  const { dir, lang } = useLanguage();

  const sectionIcons = [
    // Pakistani Research
    <svg key="pk" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>
    </svg>,
    // International Research
    <svg key="int" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>,
    // Recovery Stories
    <svg key="rec" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>,
  ];

  const sectionGradients = [
    'from-calm-400 to-calm-600',
    'from-ocean-400 to-ocean-600',
    'from-lavender-400 to-lavender-600',
  ];

  const sections = [
    {
      title: { ps: 'د پاکستان تحقیق', ur: 'پاکستانی تحقیق', en: 'Pakistani Research' },
      articles: [
        {
          title: { ps: 'د خیبرپښتونخوا دماغي صحت', ur: 'خیبرپختونخوا کی ذہنی صحت', en: 'Mental Health in KP' },
          summary: {
            ps: 'د KP په ۳۴٪ خلکو کې دماغي ستونزې شته. یوازې ۱۲۲ ماهران دي د ۴ کروړ خلکو لپاره.',
            ur: 'KP میں ۳۴٪ لوگوں کو ذہنی مسائل ہیں۔ صرف ۱۲۲ ماہرین ہیں ۴ کروڑ لوگوں کے لیے۔',
            en: '34% of KP people have mental health problems. Only 122 specialists for 40 million people.',
          },
          source: 'WHO Pakistan / KP Health Department',
        },
        {
          title: { ps: 'سوچ صحتمند پروګرام', ur: 'سوچ صحتمند پروگرام', en: 'Thinking Healthy Programme' },
          summary: {
            ps: 'دا پروګرام پاکستان کې جوړ شوی. مورو ته مرسته کوي چې خپل فکرونه ښه کړي. دنیا کې کارول کیږي.',
            ur: 'یہ پروگرام پاکستان میں بنایا گیا۔ ماؤں کی مدد کرتا ہے اپنی سوچ بہتر کرنے میں۔ دنیا بھر میں استعمال ہوتا ہے۔',
            en: 'This program was made in Pakistan. It helps mothers improve their thinking patterns. It is used worldwide.',
          },
          source: 'Prof. Atif Rahman — WHO Endorsed',
        },
        {
          title: { ps: 'سیلاب او دماغي صحت', ur: 'سیلاب اور ذہنی صحت', en: 'Floods and Mental Health' },
          summary: {
            ps: 'د ۲۰۲۲ سیلاب وروسته، ۷۰٪ متاثره خلکو کې د پریشانۍ او اداسۍ نښې لیدل شوې.',
            ur: '۲۰۲۲ کے سیلاب کے بعد، ۷۰٪ متاثرہ لوگوں میں پریشانی اور اداسی کی نشانیاں دیکھی گئیں۔',
            en: 'After the 2022 floods, 70% of affected people showed signs of anxiety and depression.',
          },
          source: 'UNICEF Pakistan 2023',
        },
      ],
    },
    {
      title: { ps: 'نړیوال تحقیق', ur: 'عالمی تحقیق', en: 'International Research' },
      articles: [
        {
          title: { ps: 'WHO mhGAP', ur: 'WHO mhGAP', en: 'WHO mhGAP Programme' },
          summary: {
            ps: 'د نړیوالې روغتیا سازمان پروګرام چې عام ډاکټرانو ته زده کوي چې دماغي ناروغو ته مرسته وکړي.',
            ur: 'عالمی صحت تنظیم کا پروگرام جو عام ڈاکٹروں کو سکھاتا ہے کہ ذہنی مریضوں کی مدد کریں۔',
            en: 'WHO programme that trains regular doctors to help mental health patients.',
          },
          source: 'World Health Organization',
        },
        {
          title: { ps: 'PM+ پروګرام', ur: 'PM+ پروگرام', en: 'PM+ Programme' },
          summary: {
            ps: 'دا پروګرام ثابتوي چې ۵ ناستې کولی شي د پریشانۍ او اداسۍ ته مرسته وکړي. پاکستان کې آزمایل شوی.',
            ur: 'یہ پروگرام ثابت کرتا ہے کہ ۵ ملاقاتیں پریشانی اور اداسی میں مدد کر سکتی ہیں۔ پاکستان میں آزمایا گیا۔',
            en: 'This programme proves 5 sessions can help with anxiety and depression. Tested in Pakistan.',
          },
          source: 'WHO Problem Management Plus',
        },
        {
          title: { ps: 'ټیکنالوجي او دماغي صحت', ur: 'ٹیکنالوجی اور ذہنی صحت', en: 'Technology & Mental Health' },
          summary: {
            ps: 'تحقیق ښیي چې موبایل ایپس کولی شي د دماغي صحت مرسته ته رسیدلو کې مرسته وکړي، خاصکر هغه ځایونو کې چې ماهران نه شته.',
            ur: 'تحقیق بتاتی ہے کہ موبائل ایپس ذہنی صحت کی مدد تک پہنچنے میں مدد کر سکتی ہیں، خاص طور پر جہاں ماہرین نہیں ہیں۔',
            en: 'Research shows mobile apps can help people access mental health support, especially where there are no specialists.',
          },
          source: 'The Lancet Psychiatry 2023',
        },
      ],
    },
    {
      title: { ps: 'د بیا رغیدلو کیسې', ur: 'صحت یابی کی کہانیاں', en: 'Recovery Stories' },
      articles: [
        {
          title: { ps: 'احمد — پریشانۍ ته غالب شو', ur: 'احمد — پریشانی پر قابو پایا', en: 'Ahmad — Overcame Anxiety' },
          summary: {
            ps: '"زه ډیر ویریدم. مګر کله چې ماهر سره خبرې وکړې او تمرینونه زده کړل، نن زه ښه یم. مرسته غوښتل شرم نه ده."',
            ur: '"میں بہت ڈرتا تھا۔ لیکن جب ماہر سے بات کی اور مشقیں سیکھیں، آج میں ٹھیک ہوں۔ مدد مانگنا شرم نہیں ہے۔"',
            en: '"I was very scared. But when I talked to a specialist and learned exercises, today I am fine. Asking for help is not shameful."',
          },
          source: lang === 'ps' ? 'د سوات — ۲۸ کلن' : lang === 'ur' ? 'سوات سے — ۲۸ سال' : 'From Swat — Age 28',
        },
        {
          title: { ps: 'فاطمه — اداسۍ وروسته', ur: 'فاطمہ — اداسی کے بعد', en: 'Fatima — After Depression' },
          summary: {
            ps: '"د ماشوم زیږون وروسته زه ډیره خفه وم. سوچ صحتمند پروګرام ما ته مرسته وکړه. اوس زه نورو مورو ته هم مرسته کوم."',
            ur: '"بچے کی پیدائش کے بعد میں بہت اداس تھی۔ سوچ صحتمند پروگرام نے میری مدد کی۔ اب میں دوسری ماؤں کی بھی مدد کرتی ہوں۔"',
            en: '"After my baby was born I was very sad. The Thinking Healthy Programme helped me. Now I help other mothers too."',
          },
          source: lang === 'ps' ? 'د پیښور — ۳۲ کلنه' : lang === 'ur' ? 'پشاور سے — ۳۲ سال' : 'From Peshawar — Age 32',
        },
        {
          title: { ps: 'علي — د سیلاب وروسته', ur: 'علی — سیلاب کے بعد', en: 'Ali — After the Floods' },
          summary: {
            ps: '"سیلاب وروسته زما بد خوبونه راتلل. مرسته وموندله. ورو ورو ښه شوم. تاسو هم کولی شئ."',
            ur: '"سیلاب کے بعد مجھے برے خواب آتے تھے۔ مدد ملی۔ آہستہ آہستہ ٹھیک ہوا۔ آپ بھی ہو سکتے ہیں۔"',
            en: '"After the floods I had bad dreams. I got help. Slowly I got better. You can too."',
          },
          source: lang === 'ps' ? 'د ډیر اسمائیل خان — ۴۵ کلن' : lang === 'ur' ? 'ڈیرہ اسمٰعیل خان سے — ۴۵ سال' : 'From D.I. Khan — Age 45',
        },
      ],
    },
  ];

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuResearch" />

      <p className="text-gray-400 mt-4 mb-6 text-center animate-fade-in">
        {lang === 'ps' ? 'د دماغي صحت تحقیق او بیا رغیدلو کیسې' : lang === 'ur' ? 'ذہنی صحت کی تحقیق اور صحت یابی کی کہانیاں' : 'Mental health research and recovery stories'}
      </p>

      {sections.map((section, si) => (
        <div key={si} className="mb-8 animate-fade-in">
          {/* Section header */}
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${sectionGradients[si]} flex items-center justify-center text-white shadow-md`}>
              {sectionIcons[si]}
            </div>
            <h2 className="text-xl font-bold text-gray-800">
              {section.title[lang] || section.title.en}
            </h2>
          </div>

          <div className="space-y-3 stagger-children">
            {section.articles.map((article, ai) => (
              <div key={ai} className="glass-card rounded-2xl p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {article.title[lang] || article.title.en}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-3">
                  {article.summary[lang] || article.summary.en}
                </p>
                <div className="flex items-center gap-2 text-sm text-calm-600">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                  </svg>
                  {article.source}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
