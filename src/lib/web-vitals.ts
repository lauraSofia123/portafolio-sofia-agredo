import { onLCP, onCLS, onINP, onTTFB, onFCP } from "web-vitals";
import type { Metric } from "web-vitals";

/**
 * Registra las Web Vitals y las envía al Receptor de Analytics configurado.
 * Por defecto solo las muestra en consola en modo producción.
 */
export function reportWebVitals() {
  const handler = (metric: Metric) => {
    // Punto de integración: reemplazar por envío a Plausible/GA4/umami,
    // o a un endpoint propio. Ejemplo:
    //   navigator.sendBeacon("/api/vitals", JSON.stringify(metric));

    if (import.meta.env.DEV) return;

    console.debug(`[web-vitals] ${metric.name}: ${metric.value}`, metric);
  };

  onCLS(handler);
  onFCP(handler);
  onINP(handler);
  onLCP(handler);
  onTTFB(handler);
}