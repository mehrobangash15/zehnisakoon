'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';

/** The same honest note under every game. */
export default function GameNote() {
  const { tr } = useLanguage();
  return (
    <p className="text-xs text-gray-500 leading-relaxed mt-6">
      {tr({
        ps: 'دا لوبې د آرامۍ، بوختیا او پاملرنې تمرین لپاره دي. دا طبي درملنه نه ده. که ځان په خطر کې احساسوئ، ',
        ur: 'یہ گیمز سکون، دلچسپی اور توجہ کی مشق کے لیے ہیں۔ یہ طبی علاج نہیں ہیں۔ اگر آپ خود کو خطرے میں محسوس کریں تو ',
        en: 'These games support relaxation, engagement and attention practice. They are not medical treatment. If you feel unsafe, ',
      })}
      <Link href="/crisis" className="underline text-red-600 font-semibold">{tr({ ps: 'بیړنۍ مرسته ترلاسه کړئ', ur: 'فوری مدد لیں', en: 'get urgent help' })}</Link>.
    </p>
  );
}
