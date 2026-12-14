'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import BrandMark from '@/components/BrandMark';

export default function NotFound() {
  const { tr, dir } = useLanguage();
  return (
    <div dir={dir} className="max-w-xl mx-auto px-5 py-16 text-center">
      <BrandMark className="w-16 h-16 mx-auto mb-4" />
      <h1 className="text-2xl font-extrabold text-ocean-700">{tr({ ps: 'دا پاڼه ونه موندل شوه', ur: 'یہ صفحہ نہیں ملا', en: 'This page could not be found' })}</h1>
      <p className="text-gray-600 mt-2">{tr({ ps: 'ښايي پته غلطه وي یا پاڼه لېږدول شوې وي.', ur: 'شاید پتہ غلط ہے یا صفحہ منتقل ہو گیا ہے۔', en: 'The address may be wrong, or the page may have moved.' })}</p>
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        <Link href="/" className="btn btn-primary">{tr({ ps: 'کور پاڼې ته', ur: 'ہوم پیج پر جائیں', en: 'Go to the home page' })}</Link>
        <Link href="/crisis" className="btn bg-red-500 text-white">{tr({ ps: 'بیړنۍ مرسته', ur: 'فوری مدد', en: 'Urgent help' })}</Link>
      </div>
    </div>
  );
}
