export const WHATSAPP_PHONE = "50499999999";

export function buildWhatsAppLink(message: string, phone: string = WHATSAPP_PHONE): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}
