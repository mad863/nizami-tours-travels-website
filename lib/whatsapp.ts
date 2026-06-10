import { business } from "@/data/business";

export const normalizePhoneNumber = (value: string) => value.replace(/[^\d]/g, "");
export const hasPhoneNumber = (value = business.phone) => normalizePhoneNumber(value).length >= 10;
export const hasWhatsappNumber = (value = business.whatsapp) => normalizePhoneNumber(value).length >= 10;
export const phoneHref = (value = business.phone) => `tel:+${normalizePhoneNumber(value)}`;

export const whatsappUrl = (message = business.defaultWhatsappMessage) =>
  hasWhatsappNumber()
    ? `https://wa.me/${normalizePhoneNumber(business.whatsapp)}?text=${encodeURIComponent(message)}`
    : "/contact#booking";

export const bookingMessage = (details: Record<string, string>) => {
  const lines = [
    "Hi Nizami Tours And Travels, I need a taxi in Goa.",
    ...Object.entries(details)
      .filter(([, value]) => value.trim().length > 0)
      .map(([key, value]) => `${key}: ${value}`)
  ];

  return lines.join("\n");
};
