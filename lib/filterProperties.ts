import type { Property, PropertyType } from "@/data/properties";

export type PropertyFilter = "todos" | PropertyType;

export function filterProperties(properties: Property[], filter: PropertyFilter): Property[] {
  if (filter === "todos") {
    return properties;
  }
  return properties.filter((property) => property.tipo === filter);
}
