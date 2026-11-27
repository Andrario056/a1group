import { Link } from "react-router-dom";
import { IconArrowUpRight, IconCreditCard, IconShieldCheck } from "@tabler/icons-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { InfoCard } from "@/components/common/InfoCard";
import { Seo } from "@/components/common/Seo";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { CatalogBoundary } from "@/components/catalog/CatalogBoundary";
import { useService } from "@/hooks/useCatalog";
import { asset } from "@/lib/asset";

const heroStats = [
  { value: "100%", label: "Equidad en el cobro" },
  { value: "-40%", label: "Menos fugas y desperdicio" },
  { value: "24/7", label: "Control del suministro" },
] as const;

/**
 * Página de SISA: explica el problema, la solución, el proceso de uso
 * y los beneficios para la comunidad.
 */
export function SolucionesAguaPage() {
  const { data: sisa, isLoading, error, refetch } = useService("sisa");

  if (isLoading || error || !sisa) {
    return <CatalogBoundary isLoading={isLoading} error={error} onRetry={refetch} />;
  }

  return (
    <>
      <Seo
        title="SISA · Agua inteligente"
        description="SISA mide el consumo de agua por apartamento y permite un cobro prepago justo en condominios. Conoce cómo funciona."
      />

      <PageHero
        breadcrumbs={[{ label: "SISA" }]}
        eyebrow={sisa.eyebrow}
        title={
          <>
            El agua de tu condominio, <span className="text-primary">medida con precisión.</span>
          </>
        }
        description={sisa.description}
        actions={
          <>
            <Button asChild className="h-10 px-4">
              <Link to="/cotizar?servicio=sisa">
                Cotizar SISA
                <IconArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-10 px-4">
              <a href="#como-funciona">Ver cómo funciona</a>
            </Button>
          </>
        }
        stats={heroStats}
        media={
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border/70 bg-[#f6f8fa] p-2 shadow-sm dark:bg-muted">
              <img
                src={asset("/images/producto-medidor-sisa.jpg")}
                alt="Medidor inteligente SISA con pantalla de consumo y válvula integrada"
                className="aspect-[4/3] w-full rounded-xl object-contain"
                loading="eager"
              />
            </div>
            <div className="absolute right-4 bottom-4 flex items-center gap-3 rounded-xl border border-border/70 bg-background/95 px-3.5 py-2.5 shadow-lg backdrop-blur">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-accent text-primary">
                <IconCreditCard className="size-4.5" />
              </span>
              <div>
                <p className="text-[0.65rem] font-medium tracking-wide text-muted-foreground uppercase">
                  Tarjeta prepago
                </p>
                <p className="text-sm font-semibold">Recarga y control</p>
              </div>
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="container-page space-y-8">
          <SectionHeader
            eyebrow={sisa.problem.eyebrow}
            title={sisa.problem.title}
            description={sisa.problem.description}
            align="center"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {sisa.problem.items.map((item) => (
              <InfoCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/25">
        <div className="container-page section">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="overflow-hidden rounded-2xl border border-border/70 bg-card p-2 shadow-sm">
              <img
                src={asset("/images/sistema-bombeo.jpg")}
                alt="Sistema de bombeo y medición de agua en un condominio"
                className="aspect-[4/3] w-full rounded-xl object-cover"
                loading="lazy"
              />
            </div>

            <div className="space-y-6">
              <SectionHeader
                eyebrow="La respuesta de A1 Group"
                title="Un modelo prepago, simple y transparente"
                description="SISA traslada la lógica de una recarga móvil al suministro de agua. Cada propietario decide cuánto compra y ve su consumo en tiempo real."
              />
              <ul className="space-y-4">
                {sisa.pillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <li key={pillar.title} className="flex gap-3.5">
                      <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-background text-primary ring-1 ring-border">
                        <Icon className="size-4.5" stroke={1.8} />
                      </span>
                      <div>
                        <h3 className="font-heading text-sm font-semibold">{pillar.title}</h3>
                        <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                          {pillar.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <Button asChild className="h-10 px-4">
                <Link to="/contacto">
                  Quiero implementarlo en mi edificio
                  <IconArrowUpRight data-icon="inline-end" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="section">
        <div className="container-page space-y-10">
          <SectionHeader
            eyebrow="Cómo funciona"
            title="Cuatro pasos, sin intermediarios"
            description="El control del agua pasa de la administración a cada propietario, con un proceso claro y auditable."
            align="center"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sisa.steps.map((step) => {
              const Icon = step.icon;
              return (
                <Card key={step.number} className="relative h-full gap-0 py-0">
                  <CardContent className="space-y-3 p-5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex size-9 items-center justify-center rounded-lg bg-accent text-primary">
                        <Icon className="size-4.5" stroke={1.8} />
                      </span>
                      <span className="font-heading text-xs font-bold tracking-widest text-muted-foreground/50">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="font-heading text-sm font-semibold">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <p className="flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
            <IconShieldCheck className="size-4 text-primary" />
            Instalación certificada, capacitación y soporte continuo de A1 Group.
          </p>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/25">
        <div className="container-page section">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <SectionHeader
              eyebrow="Valor para la comunidad"
              title="Lo que cambia cuando el agua se mide bien"
              description="La transparencia reduce conflictos, protege la reserva común y devuelve tiempo a la administración."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {sisa.benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="rounded-xl border border-border/60 bg-background p-4"
                  >
                    <Icon className="size-5 text-primary" stroke={1.8} />
                    <h3 className="mt-2.5 font-heading text-sm font-semibold">{benefit.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-12 space-y-5">
            <SectionHeader
              eyebrow="¿Para quién es SISA?"
              title="Se adapta a la escala de tu inmueble"
              align="center"
            />
            <div className="flex flex-wrap justify-center gap-2.5">
              {sisa.audiences.map((audience) => {
                const Icon = audience.icon;
                return (
                  <span
                    key={audience.label}
                    className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background px-3.5 py-2 text-xs font-medium text-muted-foreground"
                  >
                    <Icon className="size-4 text-primary" />
                    {audience.label}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Lleva SISA a tu condominio"
        description="Coordinamos una inspección técnica para revisar tuberías, acometidas y la mejor configuración para tu edificio."
        primaryLabel="Solicitar inspección SISA"
        primaryHref="/cotizar?servicio=sisa"
        note="Diagnóstico sin compromiso"
      />
    </>
  );
}
