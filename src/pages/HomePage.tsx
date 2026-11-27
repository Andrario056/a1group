import { Link } from "react-router-dom";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconBolt,
  IconCheck,
  IconDroplet,
  IconHeartHandshake,
  IconScale,
  IconShieldCheck,
} from "@tabler/icons-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/common/Seo";
import { BrandsStrip } from "@/components/sections/BrandsStrip";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { SocialFeed } from "@/components/sections/SocialFeed";
import { site, stats } from "@/content/site";
import { asset } from "@/lib/asset";

/** Ventajas que diferencian el acompañamiento de A1 Group. */
const advantages = [
  {
    icon: IconScale,
    title: "Medición justa",
    description:
      "Cada unidad paga por el agua que consume. Sin alícuotas ciegas ni cobros que castiguen al que ahorra.",
  },
  {
    icon: IconShieldCheck,
    title: "Continuidad operativa",
    description:
      "Respaldo eléctrico y proyectos dimensionados para que bombas, ascensores y áreas comunes sigan funcionando.",
  },
  {
    icon: IconHeartHandshake,
    title: "Soporte cercano",
    description:
      "Ingeniería local, mantenimiento y acompañamiento técnico antes, durante y después de la instalación.",
  },
];

/** Tarjeta de solución principal mostrada en la portada. */
function SolutionShowcase({
  icon: Icon,
  eyebrow,
  title,
  description,
  bullets,
  image,
  href,
  cta,
}: {
  icon: typeof IconDroplet;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  href: string;
  cta: string;
}) {
  return (
    <Card className="card-lift group gap-0 overflow-hidden py-0">
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="size-full object-cover transition duration-500 group-hover:scale-[1.02]"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[0.68rem] font-medium text-[#07283c] shadow-sm backdrop-blur">
          <Icon className="size-3.5 text-primary" />
          {eyebrow}
        </span>
      </div>
      <CardContent className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-heading text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
        <ul className="mt-4 space-y-2">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2 text-sm text-muted-foreground">
              <IconCheck className="mt-0.5 size-4 shrink-0 text-primary" />
              {bullet}
            </li>
          ))}
        </ul>
        <Link
          to={href}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand/80"
        >
          {cta}
          <IconArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </CardContent>
    </Card>
  );
}

/**
 * Página de inicio: presenta la propuesta de valor, las dos líneas
 * de solución y un cierre con llamada a la acción.
 */
export function HomePage() {
  return (
    <>
      <Seo description={site.description} />

      <PageHero
        eyebrow={site.tagline}
        title={
          <>
            Agua y energía <span className="text-primary">bajo control</span>, en un solo lugar.
          </>
        }
        description="Tecnología SISA para medir el consumo de agua y soluciones eléctricas para mantener tu condominio siempre operativo."
        actions={
          <>
            <Button asChild className="h-10 px-4">
              <Link to="/cotizar">
                Solicitar cotización
                <IconArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-10 px-4">
              <Link to="/sisa">Conocer SISA</Link>
            </Button>
          </>
        }
        stats={stats}
        media={
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border/70 bg-card p-2 shadow-sm">
              <img
                src={asset("/images/hero-medidor.jpg")}
                alt="Medidor inteligente SISA instalado en un condominio"
                className="aspect-[4/3] w-full rounded-xl object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-white/20 bg-[#07283c]/92 p-3.5 text-white shadow-lg backdrop-blur sm:left-auto sm:w-64">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Válvula activa
                </span>
                <IconDroplet className="size-4 text-primary" />
              </div>
              <p className="mt-2 font-heading text-lg font-bold">4.850 L disponibles</p>
              <p className="mt-0.5 text-[0.68rem] text-white/55">
                Consumo de hoy: 150 L · SISA Display
              </p>
            </div>
          </div>
        }
      />

      <BrandsStrip />

      <section className="section">
        <div className="container-page space-y-8">
          <SectionHeader
            eyebrow="Nuestras soluciones"
            title="Dos frentes, una misma forma de gestionar"
            description="Agua y electricidad son los servicios que más inciden en la operación de un inmueble. Los atendemos con la misma lógica: medir, proteger y acompañar."
            action={
              <Button asChild variant="outline" className="h-9">
                <Link to="/catalogo">
                  Ver catálogo
                  <IconArrowUpRight data-icon="inline-end" />
                </Link>
              </Button>
            }
          />

          <div className="grid gap-5 md:grid-cols-2">
            <SolutionShowcase
              icon={IconDroplet}
              eyebrow="Tecnología SISA"
              title="SISA · Agua inteligente"
              description="Medición individual, cobro prepago y control en tiempo real para terminar con las cuentas injustas."
              bullets={[
                "Lectura exacta por apartamento",
                "Recarga prepago sin morosidad",
                "Protección de la cisterna común",
              ]}
              image={asset("/images/sisa-terminal.jpg")}
              href="/sisa"
              cta="Explorar SISA"
            />
            <SolutionShowcase
              icon={IconBolt}
              eyebrow="Respaldo energético"
              title="Soluciones eléctricas"
              description="Generadores, plantas, inverter y protección para que los servicios esenciales no dependan de la red pública."
              bullets={[
                "Equipos dimensionados por carga",
                "Instalación y puesta en marcha",
                "Mantenimiento y repuestos",
              ]}
              image={asset("/images/tablero-electrico.jpg")}
              href="/soluciones-electricas"
              cta="Ver soluciones eléctricas"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-muted/25">
        <div className="container-page section">
          <SectionHeader
            eyebrow="Por qué A1 Group"
            title="Menos incertidumbre, más control sobre lo importante"
            description="No vendemos equipos aislados. Diseñamos una solución completa para la operación diaria de tu comunidad."
            align="center"
            className="mb-10"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {advantages.map((advantage) => {
              const Icon = advantage.icon;
              return (
                <Card
                  key={advantage.title}
                  className="card-lift h-full gap-0 border-border/60 py-0"
                >
                  <CardContent className="space-y-3 p-6">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-background text-primary ring-1 ring-border">
                      <Icon className="size-5" stroke={1.8} />
                    </span>
                    <h3 className="font-heading text-base font-semibold">{advantage.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {advantage.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <SocialFeed />

      <CtaBand
        title="Hablemos de tu condominio"
        description="Cuéntanos qué necesita tu inmueble y te propondremos la solución adecuada, sin compromiso."
        note="Inspección técnica coordinada con tu administración"
      />
    </>
  );
}
