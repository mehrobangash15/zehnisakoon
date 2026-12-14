'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Language, t as translate, TranslationKey } from './translations';

/** A piece of text in all three languages. */
export type L = { ps: string; ur: string; en: string };

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: TranslationKey | string) => string;
  /** Pick the current language from an inline {ps, ur, en} object */
  tr: (text: L) => string;
  dir: 'rtl' | 'ltr';
  isReady: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'ur',
  setLang: () => {},
  t: (key) => translate(key, 'ur'),
  tr: (text) => text.ur,
  dir: 'rtl',
  isReady: false,
});

function applyHtmlAttrs(lang: Language) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('ur');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('zs-lang') as Language | null;
      if (saved && ['ps', 'ur', 'en'].includes(saved)) {
        setLangState(saved);
      }
    } catch {
      /* storage blocked: keep default */
    }
    setIsReady(true);
  }, []);

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
    try { localStorage.setItem('zs-lang', newLang); } catch { /* ignore */ }
    applyHtmlAttrs(newLang);
  }, []);

  useEffect(() => {
    applyHtmlAttrs(lang);
    // The head script hid the page while the saved language loads; show it now that it is applied
    if (isReady) document.documentElement.classList.remove('zs-lang-pending');
  }, [lang, isReady]);

  const dir = lang === 'en' ? 'ltr' : 'rtl';
  const t = useCallback((key: TranslationKey | string) => translate(key, lang), [lang]);
  const tr = useCallback((text: L) => text[lang] || text.en, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tr, dir, isReady }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
