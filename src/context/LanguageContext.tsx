import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';
import { translations, TranslationDict } from '../lib/i18n';

interface LanguageContextType {
  language: Language;
  lang: Language;
  setLanguage: (lang: Language) => void;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  isFading: boolean;
  t: TranslationDict;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEYS = ['portfolio_lang', 'mudil_portfolio_lang', 'portfolio-lang'];

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      for (const key of STORAGE_KEYS) {
        const saved = localStorage.getItem(key);
        if (saved === 'en' || saved === 'id') return saved as Language;
      }
    } catch {
      // Fallback
    }
    return 'id'; // default to Indonesian as in reference, or 'en'
  });

  const [isFading, setIsFading] = useState(false);

  const setLanguage = (nextLang: Language) => {
    if (nextLang === language) return;

    setIsFading(true);
    setTimeout(() => {
      setLanguageState(nextLang);
      try {
        for (const key of STORAGE_KEYS) {
          localStorage.setItem(key, nextLang);
        }
        document.documentElement.lang = nextLang;
      } catch {
        // Ignore
      }
      requestAnimationFrame(() => {
        setIsFading(false);
      });
    }, 200);
  };

  const toggleLang = () => {
    setLanguage(language === 'en' ? 'id' : 'en');
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value: LanguageContextType = {
    language,
    lang: language,
    setLanguage,
    setLang: setLanguage,
    toggleLang,
    isFading,
    t: translations[language],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
