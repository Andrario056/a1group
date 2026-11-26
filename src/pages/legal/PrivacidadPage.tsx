import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

const sections: LegalSection[] = [
  {
    title: "Responsable del tratamiento",
    paragraphs: [
      `${site.legalName}, con sede operativa en ${site.location}, es responsable de los datos personales que recibe a través de este sitio web.`,
      `Para cualquier consulta relacionada con privacidad puedes escribir a ${site.email}.`,
    ],
  },
  {
    title: "Datos que recopilamos",
    paragraphs: [
      "Recopilamos únicamente la información que compartes de forma voluntaria en nuestros formularios de contacto y cotización:",
    ],
    bullets: [
      "Nombre y apellido.",
      "Teléfono, WhatsApp y correo electrónico.",
      "Nombre del condominio, empresa o inmueble.",
      "Ubicación y cantidad de unidades del proyecto.",
      "Detalles técnicos o requerimientos que decidas incluir en el mensaje.",
    ],
  },
  {
    title: "Finalidad del tratamiento",
    paragraphs: [
      "Utilizamos los datos para responder solicitudes, coordinar inspecciones técnicas, elaborar cotizaciones y dar seguimiento a proyectos solicitados por ti o por la administración de tu inmueble.",
      "No utilizamos tus datos para enviar publicidad no solicitada ni los compartimos con terceros ajenos a la prestación del servicio.",
    ],
  },
  {
    title: "Conservación y seguridad",
    paragraphs: [
      "Conservamos la información durante el tiempo necesario para atender la solicitud y las obligaciones que deriven de la relación comercial. Aplicamos medidas razonables para protegerla contra accesos no autorizados.",
    ],
  },
  {
    title: "Tus derechos",
    paragraphs: [
      "Puedes solicitar el acceso, la actualización, la corrección o la eliminación de tus datos personales escribiendo a nuestro correo de contacto.",
      "También puedes pedir que dejemos de contactarte en cualquier momento. Atenderemos la solicitud en un plazo razonable.",
    ],
  },
  {
    title: "Cambios en esta política",
    paragraphs: [
      "Podemos actualizar este documento para reflejar cambios en nuestros procesos o en la normativa aplicable. La fecha de última actualización se muestra al inicio de la página.",
    ],
  },
];

/**
 * Política de privacidad del sitio.
 */
export function PrivacidadPage() {
  return (
    <LegalPage
      title="Política de privacidad"
      description="Cómo tratamos la información que compartes cuando solicitas una cotización o te comunicas con A1 Group."
      updatedAt="Noviembre de 2026"
      sections={sections}
    />
  );
}
