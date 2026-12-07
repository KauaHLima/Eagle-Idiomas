const ALLOWED_WHATSAPP_HOSTS = new Set([
  "wa.me",
  "api.whatsapp.com",
]);

/**
 * Monta de forma segura um link oficial do WhatsApp com texto codificado via encodeURIComponent.
 * Garante protocolo https: e domínio oficial para prevenir injeção de URLs (OWASP).
 */
export function buildWhatsAppUrl(baseHref: string, customMessage?: string): string {
  const parsed = new URL(baseHref);

  if (parsed.protocol !== "https:" || !ALLOWED_WHATSAPP_HOSTS.has(parsed.hostname)) {
    throw new Error(`URL de WhatsApp inválida ou não permitida: ${baseHref}`);
  }

  const cleanBase = `${parsed.origin}${parsed.pathname}`;

  if (customMessage && customMessage.trim().length > 0) {
    return `${cleanBase}?text=${encodeURIComponent(customMessage.trim())}`;
  }

  return cleanBase;
}
