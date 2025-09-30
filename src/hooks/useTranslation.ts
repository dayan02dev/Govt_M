import { useState, useEffect } from 'react';

export type Language = 'en' | 'hi' | 'bn' | 'mr' | 'ta' | 'te' | 'gu';

interface TranslationData {
  [key: string]: any;
}

export const SUPPORTED_LANGUAGES: Language[] = ['en', 'hi', 'bn', 'mr', 'ta', 'te', 'gu'];
export const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'English',
  hi: 'हिंदी',
  bn: 'বাংলা',
  mr: 'मराठी',
  ta: 'தமிழ்',
  te: 'తెలుగు',
  gu: 'ગુજરાતી',
};

const translations: Record<Language, TranslationData> = {
  en: {},
  hi: {},
  bn: {},
  mr: {},
  ta: {},
  te: {},
  gu: {},
};

// Load translations once
const loadTranslations = async () => {
  try {
    const [enData, hiData, bnData, mrData, taData, teData, guData] = await Promise.all([
      import('../locales/en.json'),
      import('../locales/hi.json'),
      import('../locales/bn.json'),
      import('../locales/mr.json'),
      import('../locales/ta.json'),
      import('../locales/te.json'),
      import('../locales/gu.json'),
    ]);
    translations.en = enData.default;
    translations.hi = hiData.default;
    translations.bn = bnData.default;
    translations.mr = mrData.default;
    translations.ta = taData.default;
    translations.te = teData.default;
    translations.gu = guData.default;
  } catch (error) {
    console.error('Failed to load translations:', error);
  }
};
loadTranslations();

export const useTranslation = () => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language') as Language | null;
    return (saved && SUPPORTED_LANGUAGES.includes(saved)) ? saved : 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key: string): string => {
    const access = (lang: Language) => {
      const keys = key.split('.');
      let value: any = translations[lang];
      for (const k of keys) {
        value = value?.[k];
        if (value === undefined) break;
      }
      return value;
    };

    // Try current language, then fall back to English, else the key
    return access(language) ?? access('en') ?? key;
  };

  const switchLanguage = (lang: Language) => {
    if (SUPPORTED_LANGUAGES.includes(lang)) setLanguage(lang);
  };

  return { t, language, switchLanguage };
};
