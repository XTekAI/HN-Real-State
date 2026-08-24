export type PropertyType = "terreno" | "casa";

export type Property = {
  id: string;
  tipo: PropertyType;
  titulo: string;
  ubicacion: string;
  precio: string;
  area: string;
  descripcion: string;
  imagen?: string;
};

export const properties: Property[] = [
  {
    id: "p1",
    tipo: "terreno",
    titulo: "Terreno con vista al valle",
    ubicacion: "Comayagua, Honduras",
    precio: "$18,000",
    area: "800 m²",
    descripcion: "Terreno plano, ideal para construir, acceso a calle pavimentada.",
  },
  {
    id: "p2",
    tipo: "casa",
    titulo: "Casa de 3 habitaciones",
    ubicacion: "Tegucigalpa, Honduras",
    precio: "$85,000",
    area: "3 hab / 2 baños",
    descripcion: "Casa moderna en residencial cerrado con seguridad 24/7.",
  },
  {
    id: "p3",
    tipo: "terreno",
    titulo: "Terreno frente a carretera",
    ubicacion: "La Ceiba, Honduras",
    precio: "$25,000",
    area: "1,200 m²",
    descripcion: "Excelente para uso comercial o residencial, cerca de la playa.",
  },
  {
    id: "p4",
    tipo: "casa",
    titulo: "Casa familiar con patio",
    ubicacion: "San Pedro Sula, Honduras",
    precio: "$120,000",
    area: "4 hab / 3 baños",
    descripcion: "Amplia casa familiar con patio grande y garaje para 2 carros.",
  },
  {
    id: "p5",
    tipo: "terreno",
    titulo: "Terreno rural con río",
    ubicacion: "Danlí, Honduras",
    precio: "$12,000",
    area: "5,000 m²",
    descripcion: "Terreno rural ideal para finca o retiro, con acceso a río.",
  },
  {
    id: "p6",
    tipo: "casa",
    titulo: "Casa nueva de un nivel",
    ubicacion: "Choluteca, Honduras",
    precio: "$65,000",
    area: "2 hab / 2 baños",
    descripcion: "Construcción nueva, lista para habitar, en zona residencial tranquila.",
  },
];
