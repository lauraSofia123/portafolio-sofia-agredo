import type { ReactNode } from "react";

export type BadgeVariant = "blue" | "teal" | "green" | "red" | "orange" | "neutral";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export default function Badge({ children, variant = "blue", className = "" }: BadgeProps) {
  const variants: Record<BadgeVariant, string> = {
    blue: "bg-brand/10 text-brand border border-brand/20",
    teal: "bg-accent/10 text-accent border border-accent/20",
    green: "bg-emerald-400/10 text-emerald-300 border border-emerald-400/25",
    red: "bg-rose-400/10 text-rose-300 border border-rose-400/25",
    orange: "bg-orange-400/10 text-orange-300 border border-orange-400/25",
    neutral: "bg-surface-elevated text-secondary border border-soft",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}