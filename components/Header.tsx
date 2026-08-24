"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const NAV_LINKS = [
  { key: "propiedades", href: "#propiedades" },
  { key: "proceso", href: "#proceso" },
  { key: "nosotros", href: "#nosotros" },
  { key: "contacto", href: "#contacto" },
] as const;

export function Header() {
  const { dictionary, locale, toggleLocale } = useLanguage();
  const whatsappHref = buildWhatsAppLink(
    locale === "es" ? "Hola, me interesa una propiedad en Honduras" : "Hi, I'm interested in a property in Honduras"
  );

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-navy px-6 py-4 text-white">
      <span className="font-heading text-lg tracking-wide text-gold">HN Real State</span>
      <nav className="hidden gap-6 text-sm md:flex">
        {NAV_LINKS.map((link) => (
          <a key={link.key} href={link.href} className="hover:text-gold">
            {dictionary.nav[link.key]}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={toggleLocale}
          className="rounded border border-gold px-2 py-1 text-xs font-semibold text-gold"
          aria-label="Toggle language"
        >
          {dictionary.languageToggle.label}
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded bg-gold px-3 py-1 text-xs font-semibold text-navy"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
