import { createElement } from "react";
import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  children?: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  href?: string;
  download?: boolean | string;
  icon?: LucideIcon;
  onClick?: MouseEventHandler<HTMLElement>;
  target?: string;
  rel?: string;
  "aria-label"?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  href,
  className = "",
  icon: Icon,
  ...props
}: ButtonProps) {
  const baseStyles =
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm sm:text-base font-bold tracking-[0.01em] transition-all duration-300 w-full sm:w-auto whitespace-nowrap hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio motion-reduce:transform-none motion-reduce:transition-none";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "border border-brand/70 bg-gradient-to-r from-brand to-cyan-300 text-portfolio shadow-[0_16px_36px_rgba(56,189,248,0.18)] hover:from-cyan-300 hover:to-brand hover:border-cyan-200 hover:shadow-[0_20px_46px_rgba(56,189,248,0.26)]",
    secondary:
      "border border-accent/70 bg-transparent text-primary shadow-[0_14px_34px_rgba(45,212,191,0.08)] hover:bg-accent/10 hover:border-accent hover:text-primary hover:shadow-[0_14px_34px_rgba(45,212,191,0.12)]",
    ghost: "border border-transparent bg-transparent text-secondary hover:text-primary hover:bg-surface-elevated",
  };

  const Component = href ? "a" : "button";
  const styles = `${baseStyles} ${variants[variant]} ${className}`;

  return createElement(
    Component,
    { href, className: styles, ...props } as HTMLAttributes<HTMLElement>,
    <>
      {children}
      {Icon && (
        <Icon
          className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transform-none"
          aria-hidden="true"
        />
      )}
    </>
  );
}