interface SectionGlowProps {
  circles?: string[];
}

/**
 * Fondo decorativo de sección: una capa absoluta con halos difuminados.
 * Cada círculo recibe su propia cadena de clases completa (posición, tamaño,
 * color y blur) para conservar el diseño exacto de cada sección.
 */
export default function SectionGlow({ circles = [] }: SectionGlowProps) {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none -z-10"
      aria-hidden="true"
    >
      {circles.map((circle, index) => (
        <div key={index} className={`absolute ${circle}`} />
      ))}
    </div>
  );
}