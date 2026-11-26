import { useEffect } from "react";
import { site } from "@/content/site";

type SeoProps = {
  title?: string;
  description?: string;
};

const DEFAULT_TITLE = "A1 Group · Agua y energía para tu inmueble";

/**
 * Actualiza el título y la descripción del documento sin añadir
 * dependencias externas de gestión de metadatos.
 */
export function Seo({ title, description }: SeoProps) {
  useEffect(() => {
    document.title = title ? `${title} · A1 Group` : DEFAULT_TITLE;

    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (meta) {
      meta.content = description ?? site.description;
    }
  }, [title, description]);

  return null;
}
