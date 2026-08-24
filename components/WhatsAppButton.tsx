"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function WhatsAppButton() {
  const { locale } = useLanguage();
  const href = buildWhatsAppLink(
    locale === "es" ? "Hola, me interesa una propiedad en Honduras" : "Hi, I'm interested in a property in Honduras"
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-2xl shadow-lg transition hover:opacity-90"
    >
      💬
    </a>
  );
}
