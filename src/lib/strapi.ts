/**
 * Cliente tipado de la API de Strapi v5 (cms/).
 * Las respuestas v5 traen los atributos planos; las URLs de media son
 * relativas al CMS y se resuelven aquí contra VITE_STRAPI_URL.
 */

export const STRAPI_URL = (
  (import.meta.env.VITE_STRAPI_URL as string | undefined) ?? "http://localhost:1337"
).replace(/\/$/, "");

export type StrapiMedia = {
  id: number;
  documentId: string;
  url: string;
  alternativeText: string | null;
  width: number | null;
  height: number | null;
};

export type StrapiCategory = {
  documentId: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  image: StrapiMedia | null;
};

export type StrapiSpec = { id: number; label: string; value: string };

export type StrapiProduct = {
  documentId: string;
  slug: string;
  name: string;
  price: number;
  description: string;
  availability: string;
  badge: string | null;
  featured: boolean;
  specs: StrapiSpec[];
  includes: string[];
  image: StrapiMedia | null;
  gallery: StrapiMedia[];
  category: StrapiCategory | null;
};

export type StrapiFeature = {
  id: number;
  icon: string;
  title: string;
  description: string;
  tag: string | null;
};

export type StrapiStep = {
  id: number;
  number: string;
  title: string;
  description: string;
  icon: string;
};

export type StrapiAudience = { id: number; icon: string; label: string };

export type StrapiProblem = {
  id: number;
  eyebrow: string | null;
  title: string;
  description: string;
  items: StrapiFeature[];
};

export type StrapiService = {
  documentId: string;
  slug: string;
  name: string;
  eyebrow: string | null;
  title: string;
  description: string;
  problem: StrapiProblem | null;
  pillars: StrapiFeature[];
  steps: StrapiStep[];
  benefits: StrapiFeature[];
  audiences: StrapiAudience[];
  services: StrapiFeature[];
  reasons: StrapiFeature[];
};

/** Resuelve una URL de media de Strapi a una URL absoluta utilizable en <img>. */
export function mediaUrl(media: StrapiMedia | null | undefined, fallback = ""): string {
  if (!media?.url) return fallback;
  return media.url.startsWith("http") ? media.url : `${STRAPI_URL}${media.url}`;
}

export const CATEGORY_POPULATE = "populate=image";
export const PRODUCT_POPULATE =
  "populate[image]=true&populate[gallery]=true&populate[specs]=true&populate[category][populate][image]=true";
export const SERVICE_POPULATE =
  "populate[problem][populate][items]=true&populate[pillars]=true&populate[steps]=true&populate[benefits]=true&populate[audiences]=true&populate[services]=true&populate[reasons]=true";

const cache = new Map<string, Promise<unknown>>();

/** GET con caché en memoria por sesión; los errores invalidan la entrada. */
export function strapiGet<T>(path: string): Promise<T> {
  const cached = cache.get(path);
  if (cached) return cached as Promise<T>;

  const request = fetch(`${STRAPI_URL}/api${path}`).then(async (res) => {
    if (!res.ok) {
      throw new Error(`Strapi ${path} respondió ${res.status}`);
    }
    return (await res.json()) as T;
  });

  cache.set(path, request);
  request.catch(() => cache.delete(path));
  return request;
}
