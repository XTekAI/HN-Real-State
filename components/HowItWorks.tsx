"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function HowItWorks() {
  const { dictionary } = useLanguage();

  return (
    <section id="proceso" className="bg-white px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center font-heading text-3xl text-navy">{dictionary.howItWorks.title}</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2">
          {dictionary.howItWorks.steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold font-semibold text-navy">
                {index + 1}
              </span>
              <div>
                <h3 className="font-heading text-lg text-navy">{step.title}</h3>
                <p className="mt-1 text-sm text-navy/70">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
