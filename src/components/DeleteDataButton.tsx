'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { deleteAllLocalData } from '@/lib/storage';
import Icon from './Icon';

/** Two-step delete (no browser pop-up) that wipes everything ZehniSakoon saved on this device. */
export default function DeleteDataButton() {
  const { tr } = useLanguage();
  const [step, setStep] = useState<'idle' | 'confirm' | 'done'>('idle');

  async function confirm() {
    await deleteAllLocalData(true);
    setStep('done');
  }

  if (step === 'done') {
    return (
      <p role="status" className="rounded-2xl bg-calm-50 border border-calm-200 p-4 text-calm-800 font-semibold">
        {tr({ ps: 'ستاسو ټول معلومات له دې وسیلې پاک شول.', ur: 'آپ کا تمام ڈیٹا اس ڈیوائس سے حذف ہو گیا۔', en: 'All your data has been deleted from this device.' })}
      </p>
    );
  }

  if (step === 'confirm') {
    return (
      <div className="rounded-2xl bg-red-50 border border-red-100 p-4" role="alertdialog" aria-labelledby="del-q">
        <p id="del-q" className="text-red-700 font-semibold mb-3">
          {tr({
            ps: 'ډاډه یاست؟ ستاسو د مزاج یادښتونه، ډایري (کوډ شوې هم)، لیکونه، باغ، د لوبو پرمختګ، یادونې، د ډاکټر د لیدنې یادښتونه او ټاکل شوې ولسوالۍ به د تل لپاره پاک شي. دا بېرته نه راګرځي. یوازې ستاسو ژبه او د ایپ آفلاین نسخه (چې شخصي معلومات نه لري) پاتې کیږي.',
            ur: 'کیا آپ کو یقین ہے؟ آپ کی موڈ ڈائری، جرنل (انکرپٹ شدہ بھی)، خطوط، باغ، گیمز کی پیش رفت، یاد دہانیاں، ڈاکٹر کی ملاقات کے نوٹس اور منتخب ضلع ہمیشہ کے لیے حذف ہو جائیں گے۔ یہ واپس نہیں آ سکتا۔ صرف آپ کی زبان اور ایپ کی آف لائن کاپی (جس میں ذاتی ڈیٹا نہیں) باقی رہیں گی۔',
            en: 'Are you sure? Your mood diary, journal (including an encrypted one), letters, garden, game progress, reminders, doctor-visit notes and chosen district will be deleted for good. This cannot be undone. Only your language choice and the offline copy of the app (which holds no personal data) are kept.',
          })}
        </p>
        <div className="flex gap-2">
          <button data-testid="delete-all-yes" onClick={confirm} className="bg-red-500 hover:bg-red-600 text-white rounded-2xl px-5 py-2.5 font-bold">
            {tr({ ps: 'هو، ټول پاک کړئ', ur: 'ہاں، سب حذف کریں', en: 'Yes, delete everything' })}
          </button>
          <button onClick={() => setStep('idle')} className="bg-white border border-[#e4e6dd] text-ocean-700 rounded-full px-5 py-2.5 font-bold">
            {tr({ ps: 'نه', ur: 'نہیں', en: 'Cancel' })}
          </button>
        </div>
      </div>
    );
  }

  return (
    <button data-testid="delete-all" onClick={() => setStep('confirm')} className="inline-flex items-center gap-2 bg-white border border-red-200 text-red-600 rounded-full px-5 py-3 font-bold hover:bg-red-50">
      <Icon name="trash" className="w-5 h-5" />
      {tr({ ps: 'زما ټول معلومات پاک کړئ', ur: 'میرا تمام ڈیٹا حذف کریں', en: 'Delete all my data' })}
    </button>
  );
}
