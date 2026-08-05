import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { translations, supportedLanguages } from "../data/translations";
import type { Language } from "../data/translations";
import { LanguageContext } from "./languageStateContext";

function getInitialLanguage(): Language {
  if (typeof window === "undefined") return "es";

  try {
    const savedLanguage = window.localStorage.getItem("portfolio-language");
    if (supportedLanguages.includes(savedLanguage as Language)) {
      return savedLanguage as Language;
    }
  } catch {
    return "es";
  }

  return "es";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translations[language].meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", translations[language].meta.description);

    try {
      window.localStorage.setItem("portfolio-language", language);
    } catch {
      // La preferencia es progresiva; si el navegador bloquea storage, el sitio sigue funcionando.
    }
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage((current) => (current === "es" ? "en" : "es")),
      t: translations[language],
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}