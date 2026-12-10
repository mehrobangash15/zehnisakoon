'use client';

import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';

export default function ProfessionalPage() {
  const { t, dir, lang } = useLanguage();

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuProfessional" />

      {/* Hero section */}
      <div className="mt-6 bg-sky-50 border-2 border-sky-200 rounded-2xl p-6 text-center">
        <div className="text-5xl mb-3">👨‍⚕️</div>
        <h2 className="text-xl font-bold text-sky-800 mb-2">
          {lang === 'ps' ? 'د ماهر سره خبرې وکړئ' : lang === 'ur' ? 'ماہر سے بات کریں' : 'Talk to an Expert'}
        </h2>
        <p className="text-sky-600 leading-relaxed">
          {lang === 'ps'
            ? 'ماهر ډاکټران او ذهني روغتیا مشاوران چمتو دي چې تاسو سره خبرې وکړي — پخپله ژبه.'
            : lang === 'ur'
              ? 'ماہر ڈاکٹر اور ذہنی صحت مشیر تیار ہیں آپ سے بات کرنے کے لیے — آپ کی اپنی زبان میں۔'
              : 'Expert doctors and mental health counselors are ready to talk to you — in your own language.'}
        </p>
      </div>

      {/* Features list */}
      <div className="space-y-3 mt-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm flex items-start gap-3">
          <span className="text-2xl mt-1">📱</span>
          <div>
            <h3 className="font-bold text-gray-800">
              {lang === 'ps' ? 'آنلاین ملاقات' : lang === 'ur' ? 'آنلائن ملاقات' : 'Online Appointment'}
            </h3>
            <p className="text-sm text-gray-600">
              {lang === 'ps' ? 'له کور نه ویډیو کال ته — کومه سفر ته اړتیا نشته' : lang === 'ur' ? 'گھر سے ویڈیو کال — کہیں جانے کی ضرورت نہیں' : 'Video call from home — no need to travel'}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm flex items-start gap-3">
          <span className="text-2xl mt-1">🔒</span>
          <div>
            <h3 className="font-bold text-gray-800">
              {lang === 'ps' ? 'بشپړ رازداري' : lang === 'ur' ? 'مکمل رازداری' : 'Complete Privacy'}
            </h3>
            <p className="text-sm text-gray-600">
              {lang === 'ps' ? 'ستاسو خبرې به بشپړ خفیه وي' : lang === 'ur' ? 'آپ کی بات مکمل طور پر خفیہ رہے گی' : 'Your conversations will be completely private'}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm flex items-start gap-3">
          <span className="text-2xl mt-1">💬</span>
          <div>
            <h3 className="font-bold text-gray-800">
              {lang === 'ps' ? 'پښتو او اردو' : lang === 'ur' ? 'پشتو اور اردو' : 'Pashto & Urdu'}
            </h3>
            <p className="text-sm text-gray-600">
              {lang === 'ps' ? 'خپله ژبه کې خبرې وکړئ' : lang === 'ur' ? 'اپنی زبان میں بات کریں' : 'Talk in your own language'}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm flex items-start gap-3">
          <span className="text-2xl mt-1">💰</span>
          <div>
            <h3 className="font-bold text-gray-800">
              {lang === 'ps' ? 'کم خرچ' : lang === 'ur' ? 'کم خرچ' : 'Affordable'}
            </h3>
            <p className="text-sm text-gray-600">
              {lang === 'ps' ? 'روپیو ۳۰۰ — ۵۰۰ فیس — د لومړي ناستې وړیا' : lang === 'ur' ? '۳۰۰ — ۵۰۰ روپے فیس — پہلی ملاقات مفت' : 'Rs. 300-500 fee — first session free'}
            </p>
          </div>
        </div>
      </div>

      {/* Coming soon badge */}
      <div className="mt-8 bg-amber-50 border-2 border-amber-200 rounded-2xl p-5 text-center">
        <div className="text-3xl mb-2">🚧</div>
        <h3 className="font-bold text-amber-800 mb-1">
          {lang === 'ps' ? 'ژر راځي' : lang === 'ur' ? 'جلد آ رہا ہے' : 'Coming Soon'}
        </h3>
        <p className="text-amber-700 text-sm">
          {lang === 'ps'
            ? 'د ماهرانو سره آنلاین ملاقات ژر شروع کیږي. ابه د بیړنۍ مرستې لپاره ۱۱۶۶ ته زنګ وهئ.'
            : lang === 'ur'
              ? 'ماہرین سے آنلائن ملاقات جلد شروع ہو گی۔ ابھی ہنگامی مدد کے لیے ۱۱۶۶ پر کال کریں۔'
              : 'Online appointments with experts coming soon. For now, call 1166 for immediate help.'}
        </p>
      </div>

      {/* For professionals */}
      <div className="mt-6 bg-white rounded-2xl p-5 shadow-sm border-2 border-sky-100">
        <h3 className="font-bold text-sky-800 mb-2 flex items-center gap-2">
          <span>🩺</span>
          {lang === 'ps' ? 'ماهرانو لپاره' : lang === 'ur' ? 'ماہرین کے لیے' : 'For Professionals'}
        </h3>
        <p className="text-sm text-gray-600 mb-3">
          {lang === 'ps'
            ? 'ایا تاسو ډاکټر یا مشاور یاست؟ زموږ سره یوځای شئ او خپلو ناروغانو سره آنلاین خبرې وکړئ.'
            : lang === 'ur'
              ? 'کیا آپ ڈاکٹر یا مشیر ہیں؟ ہمارے ساتھ شامل ہوں اور اپنے مریضوں سے آنلائن بات کریں۔'
              : 'Are you a doctor or counselor? Join us and talk to your patients online.'}
        </p>
        <div className="bg-sky-50 rounded-xl p-3 text-center text-sky-700 text-sm font-medium">
          {lang === 'ps' ? 'رجسٹریشن ژر شروع کیږي' : lang === 'ur' ? 'رجسٹریشن جلد شروع ہو گی' : 'Registration opening soon'}
        </div>
      </div>

      {/* Quick crisis link */}
      <a
        href="/crisis"
        className="block mt-6 text-center bg-red-100 text-red-700 py-4 rounded-xl text-lg font-medium"
      >
        🆘 {lang === 'ps' ? 'بیړنۍ مرسته ته اړتیا لرئ؟' : lang === 'ur' ? 'ہنگامی مدد چاہیے؟' : 'Need emergency help?'}
      </a>
    </div>
  );
}
