import { Link } from "react-router-dom";
import { IconArrowUpRight, IconCheck, IconEye, IconMapPin, IconTarget } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { InfoCard } from "@/components/common/InfoCard";
import { Seo } from "@/components/common/Seo";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { SocialFeed } from "@/components/sections/SocialFeed";
import { empresa } from "@/content/empresa";
import { coverageZones } from "@/content/site";
import { asset } from "@/lib/asset";

const approach = [
  "Escuchamos a la administración y revisamos el estado real del inmueble.",
  "Proponemos solo lo que el proyecto necesita, con alternativas claras.",
  "Acompañamos la instalación y dejamos el sistema funcionando.",
] as const;

/**
 * Página institucional: propósito, valores, cobertura y enfoque de trabajo.
 */
export function EmpresaPage() {
  return (
    <>
      <Seo
        title="Empresa"
        description="Conoce A1 Group: ingeniería, gerencia de inmuebles y soluciones de agua y energía en Margarita y Venezuela."
      />

      <PageHero
        breadcrumbs={[{ label: "Empresa" }]}
        eyebrow={empresa.eyebrow}
        title={
          <>
            Ingeniería y gerencia para que tu inmueble{" "}
            <span className="text-primary">funcione mejor.</span>
          </>
        }
        description={empresa.description}
        actions={
          <>
            <Button asChild className="h-10 px-4">
              <Link to="/contacto">
                Hablar con el equipo
                <IconArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-10 px-4">
              <Link to="/sisa">Conocer SISA</Link>
            </Button>
          </>
        }
        stats={empresa.milestones}
        media={
          <div className="overflow-hidden rounded-2xl border border-border/70 bg-card p-2 shadow-sm">
            <img
              src={asset("/images/equipo.jpg")}
              alt="Equipo de A1 Group en una reunión de trabajo"
              className="aspect-[4/3] w-full rounded-xl object-cover"
              loading="eager"
            />
          </div>
        }
      />

      <section className="section">
        <div className="container-page grid gap-4 md:grid-cols-2">
          <Card className="gap-0 border-border/60 py-0">
            <CardContent className="p-6 sm:p-8">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
                <IconTarget className="size-5" stroke={1.8} />
              </span>
              <h2 className="mt-5 font-heading text-lg font-semibold">Nuestra misión</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {empresa.mission}
              </p>
            </CardContent>
          </Card>
          <Card className="gap-0 border-border/60 py-0">
            <CardContent className="p-6 sm:p-8">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
                <IconEye className="size-5" stroke={1.8} />
              </span>
              <h2 className="mt-5 font-heading text-lg font-semibold">Nuestra visión</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{empresa.vision}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/25">
        <div className="container-page section">
          <SectionHeader
            eyebrow="Lo que nos define"
            title="Cuatro principios, una misma forma de trabajar"
            description="No se trata solo de instalar equipos: se trata de que la comunidad recupere confianza en su administración."
            align="center"
            className="mb-10"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {empresa.values.map((value) => (
              <InfoCard
                key={value.title}
                icon={value.icon}
                title={value.title}
                description={value.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div className="order-2 overflow-hidden rounded-2xl border border-border/70 bg-card p-2 shadow-sm lg:order-1">
            <img
              src={asset("/images/reunion.jpg")}
              alt="Reunión de planificación de proyectos de A1 Group"
              className="aspect-[4/3] w-full rounded-xl object-cover"
              loading="lazy"
            />
          </div>
          <div className="order-1 space-y-5 lg:order-2">
            <SectionHeader
              eyebrow="Nuestro enfoque"
              title="Diagnóstico honesto, solución a medida"
              description="Cada inmueble es distinto. Por eso empezamos por entender cómo funciona antes de proponer cambios."
            />
            <ul className="space-y-3">
              {approach.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <IconCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <SocialFeed />

      <section className="border-y border-border/60 bg-muted/25">
        <div className="container-page section">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <SectionHeader
                eyebrow="Cobertura"
                title="Sede operativa en Margarita, proyectos en toda Venezuela"
                description="Nuestro equipo técnico se desplaza según el alcance del proyecto. La logística y los tiempos se definen en la propuesta."
              />
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {coverageZones.map((zone) => (
                  <li
                    key={zone}
                    className="flex items-center gap-2 rounded-lg border border-border/60 bg-background px-3 py-2.5 text-sm text-muted-foreground"
                  >
                    <IconMapPin className="size-4 shrink-0 text-primary" />
                    {zone}
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border/70 bg-card p-2 shadow-sm">
              <img
                src={asset("/images/margarita-bahia.jpg")}
                alt="Vista aérea de la bahía de Isla de Margarita, sede operativa de A1 Group"
                className="aspect-[4/3] w-full rounded-xl object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Construyamos una mejor experiencia para tu comunidad"
        description="Agua y energía bien gestionadas se traducen en cuentas claras, menos conflictos y un inmueble que conserva su valor."
        primaryLabel="Solicitar cotización"
        secondaryLabel="Conocer soluciones"
        secondaryHref="/soluciones-electricas"
      />
    </>
  );
}
