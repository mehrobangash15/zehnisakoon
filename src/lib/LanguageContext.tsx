'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, t, translations } from './translations';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof typeof translations) => string;
  dir: 'rtl' | 'ltr';
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'ur',
  setLang: () => {},
  t: (key) => key,
  dir: 'rtl',
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('ur');

  useEffect(() => {
    const saved = localStorage.getItem('zs-lang') as Language | null;
    if (saved && ['ps', 'ur', 'en'].includes(saved)) {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('zs-lang', newLang);
  };

  const dir = lang === 'en' ? 'ltr' : 'rtl';

  const translate = (key: keyof typeof translations) => t(key, lang);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translate, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
