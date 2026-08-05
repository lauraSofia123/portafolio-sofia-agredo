/** Configuración global del sitio. */

const envUrl: string | undefined =
  typeof import.meta !== "undefined" ? import.meta.env?.VITE_SITE_URL : undefined;

export const site = {
  // TODO: reemplazar por el dominio de producción real de Sofía.
  url: envUrl || "https://sofia-agredo.vercel.app",
  name: "Sofia Agredo",
  role: "Software Developer",
  locale: "es_CO",
  ogImage: "/images/profile/sofia-desarrolladora-portafolio-v2.webp",
  twitter: "@sofiaagredo",
};

/** Convierte un path relativo en URL absoluta usando el dominio base. */
export function absoluteUrl(path = "/"): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Devuelve la URL absoluta de la imagen Open Graph (sin parámetros). */
export function absoluteOgImage(): string {
  return `${site.url}${site.ogImage}`;
}