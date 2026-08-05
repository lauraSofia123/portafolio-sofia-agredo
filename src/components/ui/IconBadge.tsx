import type { LucideIcon } from "lucide-react";

interface IconBadgeProps {
  icon: LucideIcon;
  size?: "md" | "lg";
  className?: string;
}

/**
 * Contenedor de icono con el estilo recurrente de las secciones
 * (fondo brand translúcido, borde y tamaño fijo).
 */
export default function IconBadge({ icon: Icon, size = "md", className = "" }: IconBadgeProps) {
  const sizes: Record<NonNullable<IconBadgeProps["size"]>, string> = {
    md: "w-10 h-10 rounded-lg",
    lg: "w-12 h-12 rounded-xl",
  };

  return (
    <div
      className={`${sizes[size]} bg-brand/10 border border-brand/20 flex items-center justify-center shrink-0 ${className}`}
    >
      <Icon className="w-5 h-5 text-brand" aria-hidden="true" />
    </div>
  );
}