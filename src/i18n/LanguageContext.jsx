import { useEffect, useMemo, useState } from "react";
import { translations } from "../data/translations";
import { LanguageContext } from "./languageStateContext";

const supportedLanguages = ["es", "en"];

function getInitialLanguage() {
  if (typeof window === "undefined") return "es";

  try {
    const savedLanguage = window.localStorage.getItem("portfolio-language");
    if (supportedLanguages.includes(savedLanguage)) return savedLanguage;
  } catch {
    return "es";
  }

  return "es";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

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
