import {
  type Language,
  type TranslationSet,
  translations,
} from "@/data/translations";
import { useCallback, useState } from "react";

const LANGUAGE_STORAGE_KEY = "bt-portfolio-language";

function getInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored && stored in translations) {
      return stored as Language;
    }
  } catch {
    // SSR or storage unavailable
  }
  return "en";
}

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Storage unavailable
    }
  }, []);

  const t: TranslationSet = translations[language];

  return { language, setLanguage, t };
}
