import { Globe2 } from "lucide-react";
import { useLanguage } from "../../i18n/useLanguage";

interface LanguageToggleProps {
  className?: string;
}

export default function LanguageToggle({ className = "" }: LanguageToggleProps) {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className={`group inline-flex min-h-10 items-center gap-2 rounded-full border border-brand/25 bg-surface/40 px-3 py-1.5 text-sm font-bold text-secondary backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/45 hover:bg-brand/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand motion-reduce:transform-none ${className}`}
      aria-label={t.language.ariaLabel}
    >
      <Globe2 className="h-4 w-4 text-brand" aria-hidden="true" />
      <span
        className={`rounded-full px-2 py-0.5 transition-colors ${
          language === "es" ? "bg-brand text-portfolio" : "text-secondary"
        }`}
      >
        ES
      </span>
      <span className="text-soft" aria-hidden="true">
        /
      </span>
      <span
        className={`rounded-full px-2 py-0.5 transition-colors ${
          language === "en" ? "bg-brand text-portfolio" : "text-secondary"
        }`}
      >
        EN
      </span>
      <span className="sr-only" aria-live="polite">
        {`${t.language.changeStatus} ${language === "es" ? "español" : "english"}`}
      </span>
    </button>
  );
}