import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  elevated?: boolean;
  interactive?: boolean;
}

export default function Card({
  children,
  className = "",
  elevated = false,
  interactive = false,
}: CardProps) {
  const baseStyles = "rounded-2xl border border-soft overflow-hidden transition-all duration-300";
  const bgStyles = elevated ? "bg-surface-elevated shadow-lg" : "bg-surface shadow-sm";
  const interactiveStyles = interactive
    ? "hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:border-brand/30"
    : "";

  return (
    <div className={`${baseStyles} ${bgStyles} ${interactiveStyles} ${className}`}>
      {children}
    </div>
  );
}