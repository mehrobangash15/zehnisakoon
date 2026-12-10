'use client';

import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';

export default function CrisisPage() {
  const { t, dir, lang } = useLanguage();

  const helplines = [
    {
      name: 'Humraaz',
      number: '1166',
      desc: lang === 'ps' ? 'د پاکستان دماغی صحت هیلپ لاین — ۲۴ ساعته، وړیا' : lang === 'ur' ? 'پاکستان کی ذہنی صحت ہیلپ لائن — ۲۴ گھنٹے، مفت' : 'Pakistan mental health helpline — 24 hours, free',
      emoji: '📞',
      color: 'bg-green-100 border-green-500',
    },
    {
      name: lang === 'ps' ? 'بیړنۍ مرسته' : lang === 'ur' ? 'ایمرجنسی' : 'Emergency',
      number: '1122',
      desc: lang === 'ps' ? 'ریسکیو ۱۱۲۲ — د بیړنۍ مرستې لپاره' : lang === 'ur' ? 'ریسکیو ۱۱۲۲ — ہنگامی مدد کے لیے' : 'Rescue 1122 — for emergencies',
      emoji: '🚑',
      color: 'bg-red-100 border-red-500',
    },
    {
      name: 'Rozan',
      number: '0800-22444',
      desc: lang === 'ps' ? 'د ښځو او ماشومانو حفاظت — وړیا کال' : lang === 'ur' ? 'خواتین اور بچوں کی حفاظت — مفت کال' : 'Women & children protection — free call',
      emoji: '🛡️',
      color: 'bg-purple-100 border-purple-500',
    },
  ];

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuCrisis" />

      <div className="mt-6 bg-red-50 border-2 border-red-300 rounded-2xl p-5 text-center mb-6">
        <div className="text-5xl mb-3">🆘</div>
        <h2 className="text-xl font-bold text-red-700 mb-2">
          {lang === 'ps' ? 'تاسو یوازې نه یاست' : lang === 'ur' ? 'آپ اکیلے نہیں ہیں' : 'You are not alone'}
        </h2>
        <p className="text-red-600">
          {lang === 'ps' ? 'که تاسو ډیر پریشانه یاست، مهربانی وکړئ اوس کال وکړئ' : lang === 'ur' ? 'اگر آپ بہت پریشان ہیں تو ابھی کال کریں' : 'If you are very worried, please call now'}
        </p>
      </div>

      <div className="space-y-4">
        {helplines.map((h) => (
          <a
            key={h.number}
            href={`tel:${h.number}`}
            className={`block rounded-2xl border-2 p-5 ${h.color} active:scale-[0.98] transition-all`}
          >
            <div className="flex items-center gap-4">
              <span className="text-4xl">{h.emoji}</span>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800">{h.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{h.desc}</p>
              </div>
              <div className="text-2xl font-bold text-emerald-700 direction-ltr" dir="ltr">
                {h.number}
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Calming message */}
      <div className="mt-8 bg-white rounded-2xl p-5 text-center shadow-sm">
        <div className="text-4xl mb-3">🌿</div>
        <p className="text-gray-700 leading-relaxed">
          {lang === 'ps'
            ? 'تنفس وکړئ. تاسو قوي یاست. دا وخت به تیر شي. مرسته شته.'
            : lang === 'ur'
              ? 'سانس لیں۔ آپ مضبوط ہیں۔ یہ وقت گزر جائے گا۔ مدد موجود ہے۔'
              : 'Breathe. You are strong. This time will pass. Help is available.'}
        </p>
      </div>

      {/* Quick breathing link */}
      <a
        href="/exercises"
        className="block mt-4 text-center bg-teal-100 text-teal-700 py-4 rounded-xl text-lg font-medium"
      >
        🌬️ {lang === 'ps' ? 'د سکون تمرین وکړئ' : lang === 'ur' ? 'سکون کی مشق کریں' : 'Do a calming exercise'}
      </a>
    </div>
  );
}
