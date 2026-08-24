"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Testimonials() {
  const { dictionary } = useLanguage();

  return (
    <section className="bg-navy/5 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-heading text-3xl text-navy">{dictionary.testimonials.title}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dictionary.testimonials.items.map((item) => (
            <blockquote key={item.name} className="rounded-lg bg-white p-6 shadow-sm">
              <p className="text-sm italic text-navy/80">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-4 text-sm font-semibold text-navy">
                {item.name} — <span className="font-normal text-navy/60">{item.location}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
