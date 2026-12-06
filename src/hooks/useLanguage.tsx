import { useLanguage } from '../context/LanguageContext';
import { type Lang } from '../i18n/dictionary';

export function useLang() {
  const ctx = useLanguage();
  return {
    lang: ctx.language as Lang,
    setLang: (l: Lang) => ctx.setLanguage(l),
    toggleLang: ctx.toggleLang,
    isFading: ctx.isFading,
  };
}

export { LanguageProvider } from '../context/LanguageContext';
