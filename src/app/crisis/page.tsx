'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';

export default function CrisisPage() {
  const { t, dir, lang } = useLanguage();

  const helplines = [
    {
      name: 'Humraaz Helpline',
      number: '1166',
      desc: lang === 'ps' ? 'د ذهني روغتیا مرستې لاین' : lang === 'ur' ? 'ذہنی صحت مدد لائن' : 'Mental health helpline',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      ),
    },
    {
      name: 'Emergency',
      number: '1122',
      desc: lang === 'ps' ? 'بیړنۍ مرسته (Rescue 1122)' : lang === 'ur' ? 'ایمرجنسی امداد (Rescue 1122)' : 'Emergency rescue (1122)',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
        </svg>
      ),
    },
    {
      name: 'Rozan Helpline',
      number: '0800-22444',
      desc: lang === 'ps' ? 'د مشاورت مرستې لاین' : lang === 'ur' ? 'مشاورت مدد لائن' : 'Counseling helpline',
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      ),
    },
  ];

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      <PageHeader titleKey="menuCrisis" />

      {/* Calming message */}
      <div className="glass-card rounded-3xl p-6 mb-6 text-center animate-fade-in border border-red-100/60">
        <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-red-400 to-rose-500 items-center justify-center text-white shadow-lg shadow-red-400/30 mb-4">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          {lang === 'ps' ? 'تاسو یوازې نه یاست' : lang === 'ur' ? 'آپ اکیلے نہیں ہیں' : 'You are not alone'}
        </h2>
        <p className="text-gray-500 leading-relaxed">
          {lang === 'ps' ? 'مرسته شتون لري. لاندې نمبرونو ته زنګ ووهئ' : lang === 'ur' ? 'مدد دستیاب ہے۔ نیچے دیے گئے نمبروں پر کال کریں' : 'Help is available. Call the numbers below'}
        </p>
      </div>

      {/* Helplines */}
      <div className="space-y-3 stagger-children">
        {helplines.map((h) => (
          <a
            key={h.number}
            href={`tel:${h.number}`}
            className="flex items-center gap-4 glass-card rounded-2xl p-5 hover:shadow-lg transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-red-400 to-rose-500 flex items-center justify-center text-white shadow-md">
              {h.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">{h.name}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{h.desc}</p>
            </div>
            <div className="flex-shrink-0 text-2xl font-bold text-red-500 tracking-wide" dir="ltr">
              {h.number}
            </div>
          </a>
        ))}
      </div>

      {/* Quick exercise link */}
      <div className="mt-8 text-center animate-fade-in">
        <p className="text-gray-400 text-sm mb-3">
          {lang === 'ps' ? 'د آرامۍ مشقې وکړئ' : lang === 'ur' ? 'آرام کی مشقیں کریں' : 'Try a calming exercise'}
        </p>
        <Link
          href="/exercises"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-ocean-400 to-ocean-600 text-white px-8 py-3.5 rounded-2xl font-bold shadow-lg shadow-ocean-400/30 hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="10"/>
            <path d="M8 12s1-3 4-3 4 3 4 3-1 3-4 3-4-3-4-3z"/>
          </svg>
          {lang === 'ps' ? 'سانس واخلئ' : lang === 'ur' ? 'سانس لیں' : 'Breathe'}
        </Link>
      </div>
    </div>
  );
}
