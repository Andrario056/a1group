import { Link } from "react-router-dom";
import { IconArrowUpRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/common/Seo";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageHero } from "@/components/sections/PageHero";
import { faqs, sisaFaqs } from "@/content/faqs";

/**
 * Preguntas frecuentes: resuelve dudas sobre SISA, inspecciones y
 * equipos antes de solicitar una cotización.
 */
export function PreguntasFrecuentesPage() {
  return (
    <>
      <Seo
        title="Preguntas frecuentes"
        description="Dudas sobre SISA, medición de agua, instalaciones eléctricas, inspecciones y cotizaciones de A1 Group."
      />

      <PageHero
        breadcrumbs={[{ label: "Preguntas frecuentes" }]}
        eyebrow="Ayuda"
        title={
          <>
            Respuestas claras antes de <span className="text-primary">dar el siguiente paso.</span>
          </>
        }
        description="Reunimos las consultas más comunes de propietarios, juntas de condominio y administradores."
      />

      <section className="section">
        <div className="container-page">
          <FaqSection
            items={sisaFaqs}
            eyebrow="Sistema Inteligente SISA"
            title="Suministro de agua prepago, sin sorpresas"
            description="Resolvemos las dudas más comunes de propietarios y juntas de condominio sobre el funcionamiento, el cobro y la equidad del sistema SISA."
            action={
              <Button asChild variant="outline" className="h-9">
                <Link to="/sisa">
                  Conocer SISA
                  <IconArrowUpRight data-icon="inline-end" />
                </Link>
              </Button>
            }
          />
        </div>
      </section>

      <section className="section-tight border-t border-border/60">
        <div className="container-page">
          <FaqSection
            items={faqs}
            eyebrow="Servicios y cotizaciones"
            title="Todo lo que suelen preguntarnos"
            description="Si tu caso es particular, el equipo técnico puede revisarlo contigo."
            action={
              <Button asChild variant="outline" className="h-9">
                <Link to="/contacto">
                  Hacer una consulta
                  <IconArrowUpRight data-icon="inline-end" />
                </Link>
              </Button>
            }
          />
        </div>
      </section>

      <CtaBand
        title="¿Listo para resolver tu caso?"
        description="Solicita una inspección técnica o comparte tu proyecto con nuestro equipo comercial."
        primaryLabel="Solicitar cotización"
        secondaryLabel="Ir a contacto"
        secondaryHref="/contacto"
      />
    </>
  );
}
