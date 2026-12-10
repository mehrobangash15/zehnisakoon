'use client';

import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';

export default function ProfessionalPage() {
  const { t, dir, lang } = useLanguage();

  const features = [
    {
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
        </svg>
      ),
      gradient: 'from-ocean-400 to-ocean-600',
      title: { ps: 'آنلاین ملاقات', ur: 'آنلائن ملاقات', en: 'Online Appointment' },
      desc: { ps: 'له کور نه ویډیو کال ته — کومه سفر ته اړتیا نشته', ur: 'گھر سے ویڈیو کال — کہیں جانے کی ضرورت نہیں', en: 'Video call from home — no need to travel' },
    },
    {
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      ),
      gradient: 'from-calm-400 to-calm-600',
      title: { ps: 'بشپړ رازداري', ur: 'مکمل رازداری', en: 'Complete Privacy' },
      desc: { ps: 'ستاسو خبرې به بشپړ خفیه وي', ur: 'آپ کی بات مکمل طور پر خفیہ رہے گی', en: 'Your conversations will be completely private' },
    },
    {
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      ),
      gradient: 'from-lavender-400 to-lavender-600',
      title: { ps: 'پښتو او اردو', ur: 'پشتو اور اردو', en: 'Pashto & Urdu' },
      desc: { ps: 'خپله ژبه کې خبرې وکړئ', ur: 'اپنی زبان میں بات کریں', en: 'Talk in your own language' },
    },
    {
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      ),
      gradient: 'from-sunset-400 to-sunset-600',
      title: { ps: 'کم خرچ', ur: 'کم خرچ', en: 'Affordable' },
      desc: { ps: 'روپیو ۳۰۰ — ۵۰۰ فیس — د لومړي ناستې وړیا', ur: '۳۰۰ — ۵۰۰ روپے فیس — پہلی ملاقات مفت', en: 'Rs. 300-500 fee — first session free' },
    },
  ];

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuProfessional" />

      {/* Hero */}
      <div className="glass-card rounded-3xl p-6 mt-4 text-center animate-fade-in bg-gradient-to-br from-ocean-50 to-lavender-50">
        <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-ocean-400 to-lavender-500 items-center justify-center text-white shadow-lg shadow-ocean-400/30 mb-4">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        </div>
        <h2 className="text-xl font-bold bg-gradient-to-r from-ocean-700 to-lavender-600 bg-clip-text text-transparent mb-2">
          {lang === 'ps' ? 'د ماهر سره خبرې وکړئ' : lang === 'ur' ? 'ماہر سے بات کریں' : 'Talk to an Expert'}
        </h2>
        <p className="text-gray-500 leading-relaxed">
          {lang === 'ps'
            ? 'ماهر ډاکټران او ذهني روغتیا مشاوران چمتو دي چې تاسو سره خبرې وکړي — پخپله ژبه.'
            : lang === 'ur'
              ? 'ماہر ڈاکٹر اور ذہنی صحت مشیر تیار ہیں آپ سے بات کرنے کے لیے — آپ کی اپنی زبان میں۔'
              : 'Expert doctors and mental health counselors are ready to talk to you — in your own language.'}
        </p>
      </div>

      {/* Features */}
      <div className="space-y-3 mt-5 stagger-children">
        {features.map((f, i) => (
          <div key={i} className="glass-card rounded-2xl p-5 flex items-start gap-4">
            <div className={`flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center text-white shadow-md`}>
              {f.icon}
            </div>
            <div>
              <h3 className="font-bold text-gray-800">
                {f.title[lang] || f.title.en}
              </h3>
              <p className="text-sm text-gray-500 mt-0.5">
                {f.desc[lang] || f.desc.en}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Coming soon */}
      <div className="mt-6 glass-card rounded-3xl p-6 text-center animate-fade-in bg-gradient-to-br from-sunset-50 to-amber-50 border border-sunset-100/60">
        <div className="inline-flex w-12 h-12 rounded-xl bg-gradient-to-br from-sunset-400 to-amber-500 items-center justify-center text-white shadow-md mb-3">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
        </div>
        <h3 className="font-bold text-sunset-700 mb-1">
          {lang === 'ps' ? 'ژر راځي' : lang === 'ur' ? 'جلد آ رہا ہے' : 'Coming Soon'}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          {lang === 'ps'
            ? 'د ماهرانو سره آنلاین ملاقات ژر شروع کیږي. ابه د بیړنۍ مرستې لپاره ۱۱۶۶ ته زنګ وهئ.'
            : lang === 'ur'
              ? 'ماہرین سے آنلائن ملاقات جلد شروع ہو گی۔ ابھی ہنگامی مدد کے لیے ۱۱۶۶ پر کال کریں۔'
              : 'Online appointments with experts coming soon. For now, call 1166 for immediate help.'}
        </p>
      </div>

      {/* For professionals */}
      <div className="mt-5 glass-card rounded-2xl p-5 border border-ocean-100/60 animate-fade-in">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ocean-400 to-ocean-600 flex items-center justify-center text-white shadow-md">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
            </svg>
          </div>
          <h3 className="font-bold text-ocean-700">
            {lang === 'ps' ? 'ماهرانو لپاره' : lang === 'ur' ? 'ماہرین کے لیے' : 'For Professionals'}
          </h3>
        </div>
        <p className="text-sm text-gray-500 mb-3">
          {lang === 'ps'
            ? 'ایا تاسو ډاکټر یا مشاور یاست؟ زموږ سره یوځای شئ او خپلو ناروغانو سره آنلاین خبرې وکړئ.'
            : lang === 'ur'
              ? 'کیا آپ ڈاکٹر یا مشیر ہیں؟ ہمارے ساتھ شامل ہوں اور اپنے مریضوں سے آنلائن بات کریں۔'
              : 'Are you a doctor or counselor? Join us and talk to your patients online.'}
        </p>
        <div className="bg-gradient-to-r from-ocean-50 to-ocean-100 rounded-xl p-3 text-center text-ocean-600 text-sm font-medium">
          {lang === 'ps' ? 'رجسٹریشن ژر شروع کیږي' : lang === 'ur' ? 'رجسٹریشن جلد شروع ہو گی' : 'Registration opening soon'}
        </div>
      </div>

      {/* Crisis link */}
      <a
        href="/crisis"
        className="flex items-center justify-center gap-3 mt-6 bg-gradient-to-r from-red-400 to-rose-500 text-white py-4 rounded-2xl text-lg font-bold shadow-lg shadow-red-400/30 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
      >
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72"/>
        </svg>
        {lang === 'ps' ? 'بیړنۍ مرسته ته اړتیا لرئ؟' : lang === 'ur' ? 'ہنگامی مدد چاہیے؟' : 'Need emergency help?'}
      </a>
    </div>
  );
}
