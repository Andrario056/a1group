import { Link } from "react-router-dom";
import { IconArrowUpRight, IconCheck, IconShieldCheck } from "@tabler/icons-react";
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
  { value: "Carga", label: "Dimensionamiento técnico" },
  { value: "ATS", label: "Transferencia segura" },
  { value: "Local", label: "Soporte y repuestos" },
] as const;

/**
 * Página de soluciones eléctricas: servicios, enfoque técnico y
 * llamada a la acción para proyectos de respaldo.
 */
export function SolucionesElectricasPage() {
  const { data: electrica, isLoading, error, refetch } = useService("electrico");

  if (isLoading || error || !electrica) {
    return <CatalogBoundary isLoading={isLoading} error={error} onRetry={refetch} />;
  }

  return (
    <>
      <Seo
        title="Soluciones eléctricas"
        description="Generadores, plantas eléctricas, sistemas inverter, breakers y cableado para condominios, comercios e industrias."
      />

      <PageHero
        breadcrumbs={[{ label: "Soluciones eléctricas" }]}
        eyebrow={electrica.eyebrow}
        title={
          <>
            Energía confiable para que tu inmueble{" "}
            <span className="text-primary">no se detenga.</span>
          </>
        }
        description={electrica.description}
        actions={
          <>
            <Button asChild className="h-10 px-4">
              <Link to="/cotizar?servicio=electrico">
                Solicitar asesoría
                <IconArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-10 px-4">
              <Link to="/catalogo">Ver equipos</Link>
            </Button>
          </>
        }
        stats={heroStats}
        media={
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border/70 bg-card p-2 shadow-sm">
              <img
                src={asset("/images/tablero-electrico.jpg")}
                alt="Tablero eléctrico instalado por A1 Group"
                className="aspect-[4/3] w-full rounded-xl object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute right-4 bottom-4 flex items-center gap-2.5 rounded-xl border border-border/70 bg-background/95 px-3.5 py-2.5 shadow-lg backdrop-blur">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-accent text-primary">
                <IconShieldCheck className="size-4" />
              </span>
              <div>
                <p className="text-[0.65rem] font-medium tracking-wide text-muted-foreground uppercase">
                  Respaldo
                </p>
                <p className="text-xs font-semibold">Protección certificada</p>
              </div>
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="container-page space-y-8">
          <SectionHeader
            eyebrow="Equipos y servicios"
            title="La solución completa, no solo el equipo"
            description="Evaluamos la carga, seleccionamos el equipamiento y nos encargamos de la instalación y el mantenimiento."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {electrica.services.map((service) => (
              <InfoCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
              >
                <span className="inline-flex items-center gap-1.5 pt-1 text-[0.68rem] font-medium text-brand">
                  <IconCheck className="size-3.5" />
                  {service.tag}
                </span>
              </InfoCard>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/25">
        <div className="container-page section">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="order-2 overflow-hidden rounded-2xl border border-border/70 bg-card p-2 shadow-sm lg:order-1">
              <img
                src={asset("/images/ingeniero-electrico.jpg")}
                alt="Ingeniero de A1 Group revisando un tablero eléctrico"
                className="aspect-[4/3] w-full rounded-xl object-cover"
                loading="lazy"
              />
            </div>

            <div className="order-1 space-y-6 lg:order-2">
              <SectionHeader
                eyebrow="Cómo trabajamos"
                title="Primero entendemos la carga, después recomendamos"
                description="Cada inmueble tiene una demanda distinta. Un equipo sobredimensionado cuesta de más; uno insuficiente falla cuando más se necesita."
              />
              <ul className="space-y-4">
                {electrica.reasons.map((reason) => {
                  const Icon = reason.icon;
                  return (
                    <li key={reason.title} className="flex gap-3.5">
                      <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-background text-primary ring-1 ring-border">
                        <Icon className="size-4.5" stroke={1.8} />
                      </span>
                      <div>
                        <h3 className="font-heading text-sm font-semibold">{reason.title}</h3>
                        <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                          {reason.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <Button asChild variant="outline" className="h-9">
                <Link to="/contacto">
                  Hablar con un ingeniero
                  <IconArrowUpRight data-icon="inline-end" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="¿Necesitas dimensionar un sistema de respaldo?"
        description="Revisamos las acometidas, tableros y necesidades de tu condominio para proponer la planta o inversor adecuado."
        primaryLabel="Solicitar estudio de carga"
        primaryHref="/cotizar?servicio=electrico"
        note="Propuesta técnica sin compromiso"
      />
    </>
  );
}
