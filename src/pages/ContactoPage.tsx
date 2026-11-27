import { Link } from "react-router-dom";
import { IconArrowUpRight, IconCheck, IconMail, IconPhone } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Seo } from "@/components/common/Seo";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageHero } from "@/components/sections/PageHero";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";

const tips = [
  "Nombre del condominio o empresa",
  "Cantidad de unidades o locales",
  "Servicio que necesitas resolver",
] as const;

/**
 * Página de contacto: canales directos, formulario y respuestas rápidas.
 */
export function ContactoPage() {
  return (
    <>
      <Seo
        title="Contacto"
        description="Habla con el equipo de A1 Group: teléfono, correo y formulario para consultas de agua, energía y proyectos."
      />

      <PageHero
        breadcrumbs={[{ label: "Contacto" }]}
        eyebrow="Atención directa"
        title={
          <>
            Conversemos sobre lo que <span className="text-primary">tu inmueble necesita.</span>
          </>
        }
        description="Estamos disponibles para consultas técnicas, selección de equipos y coordinación de inspecciones en Margarita y el resto del país."
        actions={
          <>
            <Button asChild className="h-10 px-4">
              <a href={site.phoneHref}>
                <IconPhone data-icon="inline-start" />
                Llamar ahora
              </a>
            </Button>
            <Button asChild variant="outline" className="h-10 px-4">
              <a href={site.emailHref}>
                <IconMail data-icon="inline-start" />
                Escribir correo
              </a>
            </Button>
          </>
        }
        media={
          <div className="overflow-hidden rounded-2xl border border-border/70 bg-card p-2 shadow-sm">
            <img
              src={asset("/images/contacto-control.jpg")}
              alt="Equipo de A1 Group monitoreando sistemas desde una sala de control"
              className="aspect-[4/3] w-full rounded-xl object-cover"
              loading="eager"
            />
          </div>
        }
      />

      <section className="section-tight">
        <div className="container-page">
          <ContactChannels />
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/25">
        <div className="container-page section">
          <div className="grid items-start gap-6 lg:grid-cols-[1.45fr_0.85fr]">
            <ContactForm />

            <aside className="space-y-4">
              <Card className="gap-0 py-0">
                <CardContent className="space-y-3 p-6">
                  <h2 className="font-heading text-base font-semibold">
                    Para agilizar tu consulta
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Incluye estos datos y podremos orientarte con mayor precisión desde el primer
                    mensaje.
                  </p>
                  <ul className="space-y-2.5 pt-1">
                    {tips.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <IconCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <div className="rounded-xl border border-border/60 bg-background p-4 text-xs leading-relaxed text-muted-foreground">
                Atendemos en {site.location} y coordinamos proyectos en toda Venezuela.{" "}
                {site.schedule}.
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <FaqSection
            items={faqs}
            limit={4}
            action={
              <Button asChild variant="outline" className="h-9">
                <Link to="/preguntas-frecuentes">
                  Ver todas
                  <IconArrowUpRight data-icon="inline-end" />
                </Link>
              </Button>
            }
          />
        </div>
      </section>

      <CtaBand
        title="Da el siguiente paso con tu inmueble"
        description="Solicita una inspección técnica y revisamos el estado de tu sistema de agua o eléctrico, sin compromiso."
        primaryLabel="Solicitar cotización"
        secondaryLabel="Conocer SISA"
        secondaryHref="/sisa"
        note="Coordinamos la visita con tu administración"
      />
    </>
  );
}
