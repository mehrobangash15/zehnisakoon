'use client';

import { useLanguage } from '@/lib/LanguageContext';

export default function SkipLink() {
  const { tr } = useLanguage();
  return <a href="#main" className="skip-link">{tr({ ps: 'منځپانګې ته ورشئ', ur: 'مواد پر جائیں', en: 'Skip to content' })}</a>;
}
