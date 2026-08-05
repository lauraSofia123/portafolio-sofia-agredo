/**
 * Variantes responsive (srcset) para la imagen principal del Hero (LCP).
 * Generadas en build por vite-imagetools + sharp.
 * Anchos: 320 / 512 / 800 píxeles (el retrato se renderiza como máximo ~325px,
 * con 2x para pantallas HiDPI).
 */
import heroAvif from "./media/profile-hero.png?w=320;512;800&format=avif&as=srcset";
import heroWebp from "./media/profile-hero.png?w=320;512;800&format=webp&as=srcset";

/** srcset de atributos del Hero. Consulta: `sizes="(min-width: 1024px) 325px, (min-width: 640px) 315px, 74vw"`. */
export const heroImage = {
  avif: heroAvif,
  webp: heroWebp,
  // Fallback para navegadores sin AVIF/WebP (referencia al archivo público optimizado).
  fallback: "/images/profile/sofia-desarrolladora-portafolio-v2.webp",
  width: 1024,
  height: 1536,
  sizes: "(min-width: 1024px) 325px, (min-width: 640px) 315px, 74vw",
};