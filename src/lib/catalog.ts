/**
 * Capa de datos del catálogo y servicios sobre Strapi.
 * Mapea los DTOs de la API al modelo de vista que ya usan las páginas
 * (iconos como componentes Tabler, imágenes como URLs absolutas).
 */
import {
  IconBatteryCharging,
  IconBolt,
  IconBuildingSkyscraper,
  IconBuildingStore,
  IconBulb,
  IconCircuitResistor,
  IconCreditCard,
  IconDroplet,
  IconEngine,
  IconEye,
  IconGauge,
  IconHeartHandshake,
  IconHome,
  IconPlug,
  IconScale,
  IconShieldCheck,
  IconTool,
  IconTransfer,
  IconWallet,
} from "@tabler/icons-react";
import type { Product, ProductCategory } from "@/content/catalogo";
import {
  CATEGORY_POPULATE,
  PRODUCT_POPULATE,
  SERVICE_POPULATE,
  mediaUrl,
  strapiGet,
  type StrapiCategory,
  type StrapiFeature,
  type StrapiProduct,
  type StrapiService,
} from "@/lib/strapi";

export type IconComponent = typeof IconDroplet;

const ICONS: Record<string, IconComponent> = {
  "battery-charging": IconBatteryCharging,
  bolt: IconBolt,
  "building-skyscraper": IconBuildingSkyscraper,
  "building-store": IconBuildingStore,
  bulb: IconBulb,
  "circuit-resistor": IconCircuitResistor,
  "credit-card": IconCreditCard,
  droplet: IconDroplet,
  engine: IconEngine,
  eye: IconEye,
  gauge: IconGauge,
  "heart-handshake": IconHeartHandshake,
  home: IconHome,
  plug: IconPlug,
  scale: IconScale,
  "shield-check": IconShieldCheck,
  tool: IconTool,
  transfer: IconTransfer,
  wallet: IconWallet,
};

export function resolveIcon(name: string): IconComponent {
  return ICONS[name] ?? IconDroplet;
}

export function toCategory(dto: StrapiCategory): ProductCategory {
  return {
    slug: dto.slug,
    name: dto.name,
    shortName: dto.shortName,
    description: dto.description,
    icon: resolveIcon(dto.icon),
    image: mediaUrl(dto.image),
  };
}

export function toProduct(dto: StrapiProduct): Product {
  return {
    slug: dto.slug,
    name: dto.name,
    category: dto.category?.slug ?? "",
    price: dto.price,
    image: mediaUrl(dto.image),
    description: dto.description,
    availability: dto.availability,
    badge: dto.badge ?? undefined,
    featured: dto.featured || undefined,
    specs: dto.specs.map(({ label, value }) => ({ label, value })),
    includes: dto.includes ?? [],
  };
}

export type ServiceFeatureView = {
  icon: IconComponent;
  title: string;
  description: string;
  tag?: string;
};

export type ServiceView = {
  slug: string;
  name: string;
  eyebrow?: string;
  title: string;
  description: string;
  problem: {
    eyebrow?: string;
    title: string;
    description: string;
    items: ServiceFeatureView[];
  };
  pillars: ServiceFeatureView[];
  steps: { number: string; title: string; description: string; icon: IconComponent }[];
  benefits: ServiceFeatureView[];
  audiences: { icon: IconComponent; label: string }[];
  services: ServiceFeatureView[];
  reasons: ServiceFeatureView[];
};

function toFeature(dto: StrapiFeature): ServiceFeatureView {
  return {
    icon: resolveIcon(dto.icon),
    title: dto.title,
    description: dto.description,
    tag: dto.tag ?? undefined,
  };
}

export function toService(dto: StrapiService): ServiceView {
  return {
    slug: dto.slug,
    name: dto.name,
    eyebrow: dto.eyebrow ?? undefined,
    title: dto.title,
    description: dto.description,
    problem: dto.problem
      ? {
          eyebrow: dto.problem.eyebrow ?? undefined,
          title: dto.problem.title,
          description: dto.problem.description,
          items: dto.problem.items.map(toFeature),
        }
      : { title: "", description: "", items: [] },
    pillars: dto.pillars.map(toFeature),
    steps: dto.steps.map((step) => ({
      number: step.number,
      title: step.title,
      description: step.description,
      icon: resolveIcon(step.icon),
    })),
    benefits: dto.benefits.map(toFeature),
    audiences: dto.audiences.map((audience) => ({
      icon: resolveIcon(audience.icon),
      label: audience.label,
    })),
    services: dto.services.map(toFeature),
    reasons: dto.reasons.map(toFeature),
  };
}

const SORT = "sort=createdAt:asc&pagination[pageSize]=100";

export async function fetchCategories(): Promise<ProductCategory[]> {
  const res = await strapiGet<{ data: StrapiCategory[] }>(
    `/categories?${CATEGORY_POPULATE}&${SORT}`,
  );
  return res.data.map(toCategory);
}

export async function fetchProducts(): Promise<Product[]> {
  const res = await strapiGet<{ data: StrapiProduct[] }>(`/products?${PRODUCT_POPULATE}&${SORT}`);
  return res.data.map(toProduct);
}

export async function fetchProductBySlug(slug: string): Promise<Product | undefined> {
  const res = await strapiGet<{ data: StrapiProduct[] }>(
    `/products?filters[slug][$eq]=${encodeURIComponent(slug)}&${PRODUCT_POPULATE}`,
  );
  return res.data[0] ? toProduct(res.data[0]) : undefined;
}

export async function fetchServiceBySlug(slug: string): Promise<ServiceView | undefined> {
  const res = await strapiGet<{ data: StrapiService[] }>(
    `/services?filters[slug][$eq]=${encodeURIComponent(slug)}&${SERVICE_POPULATE}`,
  );
  return res.data[0] ? toService(res.data[0]) : undefined;
}
