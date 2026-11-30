import { siteConfig } from "@/config/site";

/** Нормализует номер получателя: только цифры, международный формат. */
export function normalizeWhatsAppDestination(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("8")) {
    return `7${digits.slice(1)}`;
  }
  if (digits.length === 10 && digits.startsWith("7")) {
    return `7${digits}`;
  }
  return digits;
}

/**
 * Ссылка на чат с владельцем (номер из siteConfig), не с телефоном из формы.
 * Формат api.whatsapp.com надёжнее открывается в мобильном WhatsApp.
 */
export function buildWhatsAppUrl(
  message: string = siteConfig.whatsappMessage,
  destination: string = siteConfig.whatsappNumber,
): string {
  const phone = normalizeWhatsAppDestination(destination);
  const text = encodeURIComponent(message);
  return `https://api.whatsapp.com/send?phone=${phone}&text=${text}`;
}
