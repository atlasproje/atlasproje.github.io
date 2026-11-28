import { createContext, useContext, useEffect } from 'react';
import { translations } from '../types/i18n';
import type { Language, TranslationDict } from '../types/i18n';
import { useRouter } from '../lib/router';


interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof TranslationDict) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// The language comes from the URL (/ = Turkish, /en = English), so every
// language version has its own address that search engines can index.
export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { route, navigate } = useRouter();
  const language = route.lang;

  const setLanguage = (lang: Language) => {
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* storage blocked */
    }
    navigate({ ...route, lang });
  };

  const t = (key: keyof TranslationDict): string => {
    const dict = translations[language] || translations['tr'];
    return dict[key] || String(key);
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
