import {
  IconBatteryCharging,
  IconCircuitResistor,
  IconDroplet,
  IconEngine,
  IconPlug,
} from "@tabler/icons-react";
import { asset } from "@/lib/asset";

export type ProductCategory = {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: typeof IconDroplet;
  image: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  availability: string;
  badge?: string;
  featured?: boolean;
  specs: ProductSpec[];
  includes: string[];
};

export const categories: ProductCategory[] = [
  {
    slug: "medidores",
    name: "Medidores de agua",
    shortName: "Medidores",
    description: "Medición mecánica y prepago para controlar el consumo por unidad con precisión.",
    icon: IconDroplet,
    image: asset("/images/producto-medidor-sisa.jpg"),
  },
  {
    slug: "generacion",
    name: "Generadores y plantas",
    shortName: "Generación",
    description:
      "Equipos portátiles y plantas estacionarias para mantener la operación durante una falla.",
    icon: IconEngine,
    image: asset("/images/producto-planta-20kva.jpg"),
  },
  {
    slug: "inverter",
    name: "Sistemas inverter",
    shortName: "Inverter",
    description:
      "Respaldo silencioso con baterías y transferencia automática para espacios esenciales.",
    icon: IconBatteryCharging,
    image: asset("/images/producto-inverter-3kw.jpg"),
  },
  {
    slug: "proteccion",
    name: "Protección y transferencia",
    shortName: "Protección",
    description:
      "Breakers y conmutadores certificados para proteger circuitos y alternar fuentes de energía.",
    icon: IconCircuitResistor,
    image: asset("/images/producto-breakers.jpg"),
  },
  {
    slug: "cableado",
    name: "Cableado eléctrico",
    shortName: "Cableado",
    description:
      "Conductores de cobre y accesorios normados para acometidas e instalaciones seguras.",
    icon: IconPlug,
    image: asset("/images/producto-cable.jpg"),
  },
];

export const products: Product[] = [
  {
    slug: "medidor-sisa-nfc",
    name: "Medidor Inteligente SISA NFC",
    category: "medidores",
    price: 85,
    image: asset("/images/producto-medidor-sisa.jpg"),
    description:
      "Medidor prepago con tarjeta electrónica y válvula automática. La solución A1 Group para medir y controlar el consumo de agua por apartamento.",
    availability: "Instalación con proyecto",
    badge: "Tecnología SISA",
    featured: true,
    specs: [
      { label: "Conexión", value: "NFC sin contacto" },
      { label: "Medición", value: "Digital, en litros" },
      { label: "Válvula", value: "Solenoide motorizada" },
      { label: "Alimentación", value: "Batería de larga duración" },
    ],
    includes: [
      "Medidor inteligente y tarjeta prepago",
      "Configuración inicial del sistema",
      "Capacitación a la administración",
      "Garantía y soporte A1 Group",
    ],
  },
  {
    slug: "medidor-agua-12",
    name: 'Medidor de Agua 1/2"',
    category: "medidores",
    price: 45,
    image: asset("/images/producto-medidor-12.jpg"),
    description:
      "Medidor mecánico de cuerpo metálico para acometidas residenciales. Lectura directa y bajo mantenimiento.",
    availability: "En stock",
    badge: "Más vendido",
    featured: true,
    specs: [
      { label: "Diámetro", value: '1/2"' },
      { label: "Cuerpo", value: "Latón" },
      { label: "Lectura", value: "Directa, analógica" },
      { label: "Uso", value: "Residencial" },
    ],
    includes: ["Medidor calibrado", "Empaques de instalación", "Ficha técnica"],
  },
  {
    slug: "medidor-agua-1",
    name: 'Medidor de Agua 1" de alto flujo',
    category: "medidores",
    price: 110,
    image: asset("/images/producto-medidor-1.jpg"),
    description:
      "Medidor de alto flujo para acometidas generales de edificios, áreas comunes y locales comerciales.",
    availability: "En stock",
    featured: true,
    specs: [
      { label: "Diámetro", value: '1"' },
      { label: "Caudal", value: "Alto flujo" },
      { label: "Cuerpo", value: "Hierro fundido" },
      { label: "Uso", value: "Comercial e industrial" },
    ],
    includes: ["Medidor calibrado", "Bridas y empaques", "Certificado de prueba"],
  },
  {
    slug: "generador-portatil-35-kw",
    name: "Generador portátil 3.5 kW",
    category: "generacion",
    price: 580,
    image: asset("/images/producto-generador-35kw.jpg"),
    description:
      "Generador a gasolina con arranque eléctrico para dar respuesta inmediata a cortes de energía en hogares y locales.",
    availability: "En stock",
    featured: true,
    specs: [
      { label: "Potencia", value: "3.5 kW" },
      { label: "Combustible", value: "Gasolina" },
      { label: "Arranque", value: "Manual y eléctrico" },
      { label: "Autonomía", value: "Hasta 8 horas" },
    ],
    includes: ["Generador", "Ruedas y manubrio", "Manual de operación"],
  },
  {
    slug: "planta-electrica-20-kva",
    name: "Planta eléctrica 20 kVA",
    category: "generacion",
    price: 4850,
    image: asset("/images/producto-planta-20kva.jpg"),
    description:
      "Planta estacionaria con cabina insonorizada para condominios, comercios e industrias que necesitan respaldo continuo.",
    availability: "Bajo pedido",
    badge: "Proyecto",
    specs: [
      { label: "Potencia", value: "20 kVA" },
      { label: "Combustible", value: "Diésel" },
      { label: "Cabina", value: "Insonorizada" },
      { label: "Fases", value: "Monofásica / trifásica" },
    ],
    includes: [
      "Planta con cabina",
      "Tablero de transferencia",
      "Puesta en marcha",
      "Plan de mantenimiento",
    ],
  },
  {
    slug: "sistema-inverter-3-kw",
    name: "Sistema inverter 3 kW",
    category: "inverter",
    price: 920,
    image: asset("/images/producto-inverter-3kw.jpg"),
    description:
      "Inversor de onda pura con cargador integrado y banco de baterías para un respaldo silencioso y sin combustibles.",
    availability: "En stock",
    featured: true,
    specs: [
      { label: "Potencia", value: "3 kW" },
      { label: "Onda", value: "Senoidal pura" },
      { label: "Baterías", value: "Ciclo profundo / litio" },
      { label: "Transferencia", value: "Automática" },
    ],
    includes: ["Inversor cargador", "Banco de baterías", "Kit de instalación"],
  },
  {
    slug: "breaker-termomagnetico-2x40",
    name: "Breaker termomagnético 2×40 A",
    category: "proteccion",
    price: 18.5,
    image: asset("/images/producto-breakers.jpg"),
    description:
      "Interruptor termomagnético de riel DIN para protección de circuitos residenciales y comerciales.",
    availability: "En stock",
    specs: [
      { label: "Amperaje", value: "2 × 40 A" },
      { label: "Montaje", value: "Riel DIN" },
      { label: "Certificación", value: "IEC / CE" },
      { label: "Uso", value: "Tableros de distribución" },
    ],
    includes: ["Breaker", "Ficha técnica"],
  },
  {
    slug: "transfer-breaker-63",
    name: "Transfer breaker automático 63 A",
    category: "proteccion",
    price: 75,
    image: asset("/images/producto-transfer.jpg"),
    description:
      "Conmutador automático que alterna entre la red pública y el sistema de respaldo sin intervención manual.",
    availability: "En stock",
    specs: [
      { label: "Corriente", value: "63 A" },
      { label: "Conmutación", value: "Automática" },
      { label: "Protección", value: "Contra retorno" },
      { label: "Aplicación", value: "Red / generador" },
    ],
    includes: ["Transfer breaker", "Diagrama de conexión", "Guía de instalación"],
  },
  {
    slug: "cable-thhn-10-awg",
    name: "Cable THHN 10 AWG · rollo 100 m",
    category: "cableado",
    price: 85,
    image: asset("/images/producto-cable.jpg"),
    description:
      "Conductor de cobre para acometidas y circuitos de fuerza, con aislamiento THHN para instalaciones normadas.",
    availability: "En stock",
    specs: [
      { label: "Calibre", value: "10 AWG" },
      { label: "Material", value: "100% cobre" },
      { label: "Presentación", value: "Rollo de 100 m" },
      { label: "Aislamiento", value: "THHN" },
    ],
    includes: ["Rollo de cable", "Certificado de calidad"],
  },
];

export function formatPrice(price: number): string {
  return `$${price.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} USD`;
}

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((product) => product.category === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.slug !== product.slug,
  );
  const others = products.filter(
    (item) => item.category !== product.category && item.slug !== product.slug,
  );
  return [...sameCategory, ...others].slice(0, limit);
}
