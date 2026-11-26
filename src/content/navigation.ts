/**
 * Estructura de navegación del sitio.
 * Los enlaces del encabezado y del pie se construyen desde aquí.
 */
export type NavItem = {
  label: string;
  href: string;
};

export type FooterGroup = {
  title: string;
  links: NavItem[];
};

export const primaryNav: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "SISA", href: "/sisa" },
  { label: "Soluciones eléctricas", href: "/soluciones-electricas" },
  { label: "Catálogo", href: "/catalogo" },
  { label: "Empresa", href: "/empresa" },
  { label: "Contacto", href: "/contacto" },
];

export const footerGroups: FooterGroup[] = [
  {
    title: "Soluciones",
    links: [
      { label: "SISA · Agua inteligente", href: "/sisa" },
      { label: "Soluciones eléctricas", href: "/soluciones-electricas" },
      { label: "Catálogo de equipos", href: "/catalogo" },
      { label: "Cotizador", href: "/cotizar" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Quiénes somos", href: "/empresa" },
      { label: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
      { label: "Contacto", href: "/contacto" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Política de privacidad", href: "/legal/privacidad" },
      { label: "Términos de servicio", href: "/legal/terminos" },
      { label: "Política de cookies", href: "/legal/cookies" },
    ],
  },
];
