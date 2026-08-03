import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function ResponsiveAccordion({
  id,
  title,
  icon: IconComponent,
  isOpen,
  onToggle,
  children,
  className = ""
}) {
  const shouldReduceMotion = useReducedMotion();

  const headerId = `${id}-header`;
  const panelId = `${id}-panel`;

  return (
    <div className={`border border-soft rounded-xl bg-surface/30 overflow-hidden ${className}`}>
      <button
        type="button"
        id={headerId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="w-full p-4 flex items-center justify-between gap-3 text-left bg-surface/50 hover:bg-surface-elevated/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-xl"
      >
        <div className="flex items-center gap-3">
          {IconComponent && (
            <div className="w-8 h-8 rounded-lg bg-brand/10 border border-brand/20 flex items-center justify-center text-brand shrink-0" aria-hidden="true">
              <IconComponent className="w-4 h-4" />
            </div>
          )}
          <span className="font-semibold text-primary text-sm sm:text-base">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <ChevronDown
            className={`w-5 h-5 text-secondary transition-transform duration-300 ${
              isOpen ? "rotate-180 text-brand" : ""
            } ${shouldReduceMotion ? "transition-none" : ""}`}
            aria-hidden="true"
          />
        </div>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={headerId}
        hidden={!isOpen}
        className={!isOpen ? "hidden" : "block"}
      >
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
          animate={shouldReduceMotion ? {} : { opacity: 1, height: "auto" }}
          exit={shouldReduceMotion ? {} : { opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="p-4 sm:p-5 border-t border-soft bg-portfolio/30"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
