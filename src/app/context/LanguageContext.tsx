import React, { createContext, useContext, useState, useCallback } from 'react';
import { translations, LangCode } from '../i18n/translations';

interface LanguageContextType {
  lang: LangCode;
  setLang: (l: LangCode) => void;
  t: (key: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'EN',
  setLang: () => {},
  t: (key, fallback) => fallback ?? key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LangCode>(() => {
    try {
      const saved = localStorage.getItem('sf_lang') as LangCode | null;
      return saved || 'EN';
    } catch {
      return 'EN';
    }
  });

  const handleSetLang = useCallback((l: LangCode) => {
    setLang(l);
    try { localStorage.setItem('sf_lang', l); } catch {}
  }, []);

  const t = useCallback((key: string, fallback?: string): string => {
    const entry = translations[key];
    if (!entry) return fallback ?? key;
    return entry[lang] ?? entry['EN'] ?? fallback ?? key;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang: handleSetLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
