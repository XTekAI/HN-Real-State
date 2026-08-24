"use client";

import { useState } from "react";
import { properties } from "@/data/properties";
import { filterProperties, type PropertyFilter } from "@/lib/filterProperties";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { PropertyCard } from "@/components/PropertyCard";

const FILTERS: PropertyFilter[] = ["todos", "terreno", "casa"];

export function PropertyGrid() {
  const { dictionary } = useLanguage();
  const [filter, setFilter] = useState<PropertyFilter>("todos");
  const visibleProperties = filterProperties(properties, filter);

  const filterLabel = (f: PropertyFilter) =>
    f === "todos" ? dictionary.properties.filters.all : dictionary.properties.filters[f];

  return (
    <section id="propiedades" className="bg-navy/5 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-heading text-3xl text-navy">{dictionary.properties.title}</h2>
        <div className="mt-6 flex justify-center gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === f ? "bg-navy text-white" : "border border-navy/20 bg-white text-navy"
              }`}
            >
              {filterLabel(f)}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
