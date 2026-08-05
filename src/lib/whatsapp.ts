/**
 * Construye el enlace de WhatsApp con mensaje pre-codificado.
 */
export function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}