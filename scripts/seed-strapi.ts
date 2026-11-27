/**
 * Seed de Strapi con el contenido actual del sitio.
 *
 * Uso: vpx scripts/seed-strapi.ts
 * Requiere STRAPI_URL y STRAPI_API_TOKEN en el .env raíz (token full-access).
 * Es idempotente: omite registros cuyo slug ya existe.
 */
process.loadEnvFile(new URL("../.env", import.meta.url));

import { readFile } from "node:fs/promises";
import path from "node:path";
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
import { categories, products } from "../src/content/catalogo.ts";
import { electrica, sisa } from "../src/content/soluciones.ts";

const BASE = process.env.STRAPI_URL ?? "http://localhost:1337";
const TOKEN = process.env.STRAPI_API_TOKEN;
if (!TOKEN) {
  console.error("Falta STRAPI_API_TOKEN en .env");
  process.exit(1);
}

type IconComponent = typeof IconDroplet;

const ICON_NAMES = new Map<IconComponent, string>([
  [IconBatteryCharging, "battery-charging"],
  [IconBolt, "bolt"],
  [IconBuildingSkyscraper, "building-skyscraper"],
  [IconBuildingStore, "building-store"],
  [IconBulb, "bulb"],
  [IconCircuitResistor, "circuit-resistor"],
  [IconCreditCard, "credit-card"],
  [IconDroplet, "droplet"],
  [IconEngine, "engine"],
  [IconEye, "eye"],
  [IconGauge, "gauge"],
  [IconHeartHandshake, "heart-handshake"],
  [IconHome, "home"],
  [IconPlug, "plug"],
  [IconScale, "scale"],
  [IconShieldCheck, "shield-check"],
  [IconTool, "tool"],
  [IconTransfer, "transfer"],
  [IconWallet, "wallet"],
]);

function iconName(icon: IconComponent): string {
  return ICON_NAMES.get(icon) ?? "droplet";
}

async function api<T>(route: string, body?: unknown, method = "POST"): Promise<T> {
  const res = await fetch(`${BASE}/api${route}`, {
    method,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`${method} ${route} → ${res.status}: ${await res.text()}`);
  }
  return (await res.json()) as T;
}

async function exists(collection: string, slug: string): Promise<boolean> {
  const res = await api<{ data: unknown[] }>(
    `/${collection}?filters[slug][$eq]=${encodeURIComponent(slug)}&pagination[pageSize]=1`,
    undefined,
    "GET",
  );
  return res.data.length > 0;
}

/** Sube una imagen de public/ a la Media Library y devuelve su id. */
async function uploadImage(publicPath: string): Promise<number> {
  const filePath = path.join(process.cwd(), "public", publicPath.replace(/^\//, ""));
  const buffer = await readFile(filePath);
  const form = new FormData();
  form.append("files", new Blob([buffer], { type: "image/jpeg" }), path.basename(filePath));
  const res = await fetch(`${BASE}/api/upload`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: form,
  });
  if (!res.ok) {
    throw new Error(`upload ${publicPath} → ${res.status}: ${await res.text()}`);
  }
  const [file] = (await res.json()) as Array<{ id: number }>;
  return file.id;
}

type Feature = { icon: IconComponent; title: string; description: string; tag?: string };

function feature(item: Feature) {
  return {
    icon: iconName(item.icon),
    title: item.title,
    description: item.description,
    ...(item.tag ? { tag: item.tag } : {}),
  };
}

async function seedCategories(): Promise<Map<string, string>> {
  const ids = new Map<string, string>();
  for (const category of categories) {
    if (await exists("categories", category.slug)) {
      console.log(`= categoría ${category.slug} (ya existe)`);
      const res = await api<{ data: Array<{ documentId: string }> }>(
        `/categories?filters[slug][$eq]=${category.slug}`,
        undefined,
        "GET",
      );
      ids.set(category.slug, res.data[0].documentId);
      continue;
    }
    const imageId = await uploadImage(category.image);
    const res = await api<{ data: { documentId: string } }>("/categories", {
      data: {
        slug: category.slug,
        name: category.name,
        shortName: category.shortName,
        description: category.description,
        icon: iconName(category.icon),
        image: imageId,
      },
    });
    ids.set(category.slug, res.data.documentId);
    console.log(`+ categoría ${category.slug}`);
  }
  return ids;
}

async function seedProducts(categoryIds: Map<string, string>) {
  for (const product of products) {
    if (await exists("products", product.slug)) {
      console.log(`= producto ${product.slug} (ya existe)`);
      continue;
    }
    const imageId = await uploadImage(product.image);
    await api("/products", {
      data: {
        slug: product.slug,
        name: product.name,
        category: categoryIds.get(product.category),
        price: product.price,
        image: imageId,
        description: product.description,
        availability: product.availability,
        badge: product.badge ?? null,
        featured: product.featured ?? false,
        specs: product.specs,
        includes: product.includes,
      },
    });
    console.log(`+ producto ${product.slug}`);
  }
}

async function seedServices() {
  const services = [
    {
      slug: "sisa",
      name: "SISA · Agua inteligente",
      eyebrow: sisa.eyebrow,
      title: sisa.title,
      description: sisa.description,
      problem: {
        eyebrow: sisa.problem.eyebrow,
        title: sisa.problem.title,
        description: sisa.problem.description,
        items: sisa.problem.items.map(feature),
      },
      pillars: sisa.pillars.map(feature),
      steps: sisa.steps.map((step) => ({
        number: step.number,
        title: step.title,
        description: step.description,
        icon: iconName(step.icon),
      })),
      benefits: sisa.benefits.map(feature),
      audiences: sisa.audiences.map((audience) => ({
        icon: iconName(audience.icon),
        label: audience.label,
      })),
    },
    {
      slug: "electrico",
      name: "Soluciones eléctricas",
      eyebrow: electrica.eyebrow,
      title: electrica.title,
      description: electrica.description,
      services: electrica.services.map(feature),
      reasons: electrica.reasons.map(feature),
    },
  ];

  for (const service of services) {
    if (await exists("services", service.slug)) {
      console.log(`= servicio ${service.slug} (ya existe)`);
      continue;
    }
    await api("/services", { data: service });
    console.log(`+ servicio ${service.slug}`);
  }
}

const categoryIds = await seedCategories();
await seedProducts(categoryIds);
await seedServices();
console.log("Seed completado.");
