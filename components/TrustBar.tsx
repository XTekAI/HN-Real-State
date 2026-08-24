"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function TrustBar() {
  const { dictionary } = useLanguage();

  return (
    <section id="nosotros" className="bg-white px-6 py-16">
      <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {dictionary.trustBar.items.map((item) => (
          <div key={item.title} className="text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy">
              ✓
            </div>
            <h3 className="font-heading text-lg text-navy">{item.title}</h3>
            <p className="mt-2 text-sm text-navy/70">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
