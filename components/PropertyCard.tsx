"use client";

import Image from "next/image";
import type { Property } from "@/data/properties";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function PropertyCard({ property }: { property: Property }) {
  const { dictionary } = useLanguage();
  const badgeLabel =
    property.tipo === "terreno" ? dictionary.contact.interestOptions.terreno : dictionary.contact.interestOptions.casa;

  return (
    <article className="overflow-hidden rounded-lg border border-navy/10 bg-white shadow-sm">
      {property.imagen ? (
        <div className="relative h-40 w-full bg-navy/10">
          <Image
            src={property.imagen}
            alt={property.titulo}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="flex h-40 items-center justify-center bg-navy/10 text-sm text-navy/50">
          {dictionary.properties.placeholderImage}
        </div>
      )}
      <div className="p-4">
        <span className="inline-block rounded bg-gold/20 px-2 py-1 text-xs font-semibold text-navy">
          {badgeLabel}
        </span>
        <h3 className="mt-2 font-heading text-lg text-navy">{property.titulo}</h3>
        <p className="text-sm text-navy/70">{property.ubicacion}</p>
        <p className="mt-2 text-sm text-navy/70">{property.area}</p>
        <p className="mt-2 text-lg font-semibold text-navy">{dictionary.properties.priceOnRequest}</p>
      </div>
    </article>
  );
}
