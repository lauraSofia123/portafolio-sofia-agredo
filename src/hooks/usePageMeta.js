import { useEffect, useMemo } from "react";

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  if (content) {
    el.setAttribute("content", content);
  }
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!href) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(jsonLdString) {
  const id = "json-ld-page";
  document.getElementById(id)?.remove();
  if (!jsonLdString) return;
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.id = id;
  script.textContent = jsonLdString;
  document.head.appendChild(script);
}

/**
 * Gestiona las meta etiquetas de la página actual (SEO, Open Graph, Twitter,
 * canonical y JSON-LD). Se llama una vez por vista.
 */
export function usePageMeta({
  title,
  description,
  image,
  url,
  type = "website",
  locale,
  twitterCard = "summary_large_image",
  jsonLd,
}) {
  const jsonLdKey = useMemo(() => (jsonLd ? JSON.stringify(jsonLd) : null), [jsonLd]);

  useEffect(() => {
    if (title) document.title = title;
    if (description) upsertMeta("name", "description", description);
    if (locale) upsertMeta("property", "og:locale", locale);

    const ogImage = image;
    upsertMeta("property", "og:title", title || document.title);
    upsertMeta("name", "twitter:title", title || document.title);
    upsertMeta("property", "og:description", description || "");
    upsertMeta("name", "twitter:description", description || "");
    upsertMeta("property", "og:image", ogImage || "");
    upsertMeta("name", "twitter:image", ogImage || "");
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", url || window.location.href);
    upsertMeta("name", "twitter:card", twitterCard);

    if (url) {
      upsertLink("canonical", url);
    }

    upsertJsonLd(jsonLdKey);
  }, [title, description, image, url, type, locale, twitterCard, jsonLdKey]);
}