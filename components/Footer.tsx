"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const CONTACT_PHONE_DISPLAY = "+504 9999-9999";
const CONTACT_EMAIL = "contacto@hnrealstate.com";

export function Footer() {
  const { dictionary, locale } = useLanguage();
  const whatsappHref = buildWhatsAppLink(locale === "es" ? "Hola, tengo una pregunta" : "Hi, I have a question");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy px-6 py-10 text-sm text-white/80">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
        <span className="font-heading text-lg text-gold">HN Real State</span>
        <div>
          <p className="font-semibold text-white">{dictionary.footer.contactTitle}</p>
          <p>{CONTACT_PHONE_DISPLAY}</p>
          <p>{CONTACT_EMAIL}</p>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="text-gold underline">
            WhatsApp
          </a>
        </div>
        <p className="text-xs text-white/50">
          © {year} HN Real State. {dictionary.footer.rights}
        </p>
      </div>
    </footer>
  );
}
