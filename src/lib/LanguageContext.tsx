'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Language, t as translate, translations } from './translations';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof typeof translations) => string;
  dir: 'rtl' | 'ltr';
  isReady: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'ur',
  setLang: () => {},
  t: (key) => translate(key, 'ur'),
  dir: 'rtl',
  isReady: false,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('ur');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('zs-lang') as Language | null;
    if (saved && ['ps', 'ur', 'en'].includes(saved)) {
      setLangState(saved);
    }
    setIsReady(true);
  }, []);

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('zs-lang', newLang);
    // Update html attributes for RTL/LTR
    document.documentElement.lang = newLang === 'ps' ? 'ps' : newLang === 'ur' ? 'ur' : 'en';
    document.documentElement.dir = newLang === 'en' ? 'ltr' : 'rtl';
  }, []);

  // Set initial html attributes
  useEffect(() => {
    document.documentElement.lang = lang === 'ps' ? 'ps' : lang === 'ur' ? 'ur' : 'en';
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
  }, [lang]);

  const dir = lang === 'en' ? 'ltr' : 'rtl';

  const t = useCallback((key: keyof typeof translations) => translate(key, lang), [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir, isReady }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
