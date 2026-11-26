import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";

const sections: LegalSection[] = [
  {
    title: "Qué son las cookies",
    paragraphs: [
      "Las cookies son pequeños archivos que un sitio guarda en tu navegador para recordar información entre visitas. También existen tecnologías similares, como el almacenamiento local, que cumplen funciones parecidas.",
    ],
  },
  {
    title: "Uso en este sitio",
    paragraphs: [
      "Actualmente el sitio utiliza almacenamiento local del navegador para recordar tu preferencia de tema claro u oscuro. Esta información permanece en tu dispositivo y no se envía a nuestros servidores.",
      "No utilizamos cookies de publicidad, perfilado ni seguimiento entre sitios.",
    ],
  },
  {
    title: "Cookies necesarias",
    paragraphs: [
      "Las funciones esenciales del sitio pueden requerir el uso de tecnologías de almacenamiento para mantener la experiencia de navegación. Sin ellas, algunas preferencias podrían restablecerse en cada visita.",
    ],
  },
  {
    title: "Cómo gestionarlas",
    paragraphs: [
      "Puedes eliminar o bloquear las cookies y el almacenamiento local desde la configuración de tu navegador. Ten en cuenta que algunas preferencias podrían dejar de conservarse.",
      "La preferencia de tema puede restablecerse eliminando los datos del sitio en tu navegador.",
    ],
  },
  {
    title: "Actualizaciones",
    paragraphs: [
      "Si en el futuro incorporamos herramientas de medición o servicios externos, actualizaremos esta política y, cuando corresponda, solicitaremos tu consentimiento.",
    ],
  },
];

/**
 * Política de cookies y almacenamiento local.
 */
export function CookiesPage() {
  return (
    <LegalPage
      title="Política de cookies"
      description="Información sobre el uso de cookies y almacenamiento local en el sitio de A1 Group."
      updatedAt="Noviembre de 2026"
      sections={sections}
    />
  );
}
