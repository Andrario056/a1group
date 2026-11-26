import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

const sections: LegalSection[] = [
  {
    title: "Objeto del sitio",
    paragraphs: [
      "Este sitio presenta los servicios de A1 Group en medición de agua, soluciones eléctricas y gerencia técnica de inmuebles. Su contenido es informativo y no sustituye una evaluación técnica presencial.",
    ],
  },
  {
    title: "Uso permitido",
    paragraphs: [
      "Puedes navegar el sitio y utilizar los formularios para solicitar información o cotizaciones. No está permitido:",
    ],
    bullets: [
      "Utilizar el sitio para fines ilícitos o contrarios a la buena fe.",
      "Intentar acceder a áreas restringidas o interferir con el funcionamiento del sitio.",
      "Reproducir contenido, marcas o imágenes sin autorización.",
    ],
  },
  {
    title: "Información y cotizaciones",
    paragraphs: [
      "Los precios publicados son referenciales, están expresados en dólares estadounidenses y pueden variar según disponibilidad, ubicación, condiciones del inmueble e impuestos aplicables.",
      "Una cotización formal solo adquiere validez cuando es emitida por el equipo comercial de A1 Group con las condiciones, alcance y vigencia correspondientes.",
    ],
  },
  {
    title: "Propiedad intelectual",
    paragraphs: [
      "La marca A1 Group, el nombre SISA y los elementos gráficos de este sitio pertenecen a sus titulares. Los nombres de terceros y marcas de equipos se utilizan únicamente con fines de identificación.",
    ],
  },
  {
    title: "Enlaces y servicios de terceros",
    paragraphs: [
      "El sitio puede incluir enlaces a plataformas externas, como servicios de correo o mensajería. No controlamos sus políticas ni el tratamiento de datos que realizan, por lo que recomendamos revisar sus condiciones.",
    ],
  },
  {
    title: "Limitación de responsabilidad",
    paragraphs: [
      "A1 Group procura mantener la información actualizada, pero no garantiza que el contenido esté libre de errores o interrupciones. Las decisiones tomadas a partir de la información del sitio deben confirmarse con una inspección técnica.",
    ],
  },
  {
    title: "Legislación aplicable",
    paragraphs: [
      `Estos términos se interpretan conforme a las leyes de la República Bolivariana de Venezuela. Cualquier controversia se resolverá en los tribunales competentes de ${site.location}.`,
    ],
  },
];

/**
 * Términos de servicio del sitio.
 */
export function TerminosPage() {
  return (
    <LegalPage
      title="Términos de servicio"
      description="Condiciones generales para el uso del sitio web y la solicitud de servicios de A1 Group."
      updatedAt="Noviembre de 2026"
      sections={sections}
    />
  );
}
