import { Orbit, LayoutDashboard } from "lucide-react";
import { useBackground } from "../../i18n/useBackground";
import { useLanguage } from "../../i18n/useLanguage";

interface BackgroundToggleProps {
  className?: string;
}

export default function BackgroundToggle({ className = "" }: BackgroundToggleProps) {
  const { mode, toggleBackground } = useBackground();
  const { t } = useLanguage();
  const is3d = mode === "3d";

  return (
    <button
      type="button"
      onClick={toggleBackground}
      className={`group inline-flex min-h-10 items-center gap-2 rounded-full border border-brand/25 bg-surface/40 px-3 py-1.5 text-sm font-bold text-secondary backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/45 hover:bg-brand/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand motion-reduce:transform-none ${className}`}
      aria-label={t.background.ariaLabel}
    >
      <span
        className={`rounded-full p-1 transition-colors ${
          is3d ? "bg-brand text-portfolio" : "bg-transparent text-brand"
        }`}
        aria-hidden="true"
      >
        <Orbit className="h-4 w-4" />
      </span>
      <span
        className={`rounded-full px-2 py-0.5 transition-colors ${
          is3d ? "bg-brand text-portfolio" : "text-secondary"
        }`}
      >
        3D
      </span>
      <span
        className={`rounded-full p-1 transition-colors ${
          !is3d ? "bg-brand text-portfolio" : "bg-transparent text-brand"
        }`}
        aria-hidden="true"
      >
        <LayoutDashboard className="h-4 w-4" />
      </span>
      <span
        className={`rounded-full px-2 py-0.5 transition-colors ${
          !is3d ? "bg-brand text-portfolio" : "text-secondary"
        }`}
      >
        2D
      </span>
      <span className="sr-only" aria-live="polite">
        {`${t.background.changeStatus} ${is3d ? t.background.mode3d : t.background.mode2d}`}
      </span>
    </button>
  );
}