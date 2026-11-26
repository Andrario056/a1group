/**
 * Datos institucionales y de contacto de A1 Group.
 * Fuente única de verdad para la información que se repite en todo el sitio.
 */
export const site = {
  name: "A1 Group",
  legalName: "A1 Group Gerencia de Inmuebles, C.A.",
  tagline: "Gerencia integral de inmuebles",
  description:
    "Medición inteligente de agua con SISA y soluciones eléctricas de respaldo para condominios, comercios e industrias en Venezuela.",
  phone: "+58 424 833 0870",
  phoneHref: "tel:+584248330870",
  whatsappHref: "https://wa.me/584248330870",
  email: "a1groupca1@gmail.com",
  emailHref: "mailto:a1groupca1@gmail.com",
  schedule: "Lunes a viernes · 8:00 AM a 5:00 PM",
  location: "Isla de Margarita, Nueva Esparta",
  coverage: "Nueva Esparta y toda Venezuela",
  responseTime: "Menos de 24 horas hábiles",
} as const;

export const stats = [
  { value: "100%", label: "Consumo medido" },
  { value: "+45", label: "Condominios atendidos" },
  { value: "24/7", label: "Soporte y respaldo" },
] as const;

export const brands = ["Rotoplas", "Helvex", "Honeywell", "Urrea", "Truper"] as const;

export const coverageZones = [
  "Isla de Margarita",
  "Nueva Esparta",
  "Lechería y Anzoátegui",
  "Caracas y Gran Caracas",
] as const;
