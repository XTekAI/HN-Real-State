"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Hero() {
  const { dictionary, locale } = useLanguage();
  const whatsappHref = buildWhatsAppLink(
    locale === "es" ? "Hola, quiero información sobre propiedades" : "Hi, I'd like information about properties"
  );

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center bg-[#13315C] text-center text-white">
      <div className="absolute inset-0 bg-navy/60" aria-hidden />
      <div className="relative z-10 mx-auto max-w-2xl px-6 py-24">
        <h1 className="font-heading text-4xl leading-tight md:text-5xl">{dictionary.hero.headline}</h1>
        <p className="mt-4 text-lg text-white/90">{dictionary.hero.subheadline}</p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#propiedades"
            className="rounded bg-gold px-6 py-3 font-semibold text-navy transition hover:opacity-90"
          >
            {dictionary.hero.ctaPrimary}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-navy"
          >
            {dictionary.hero.ctaWhatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
