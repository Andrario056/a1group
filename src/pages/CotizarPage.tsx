import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { IconCheck, IconCircleCheck, IconShieldCheck } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Seo } from "@/components/common/Seo";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { QuoteEstimator } from "@/components/sections/QuoteEstimator";
import { SupportCard } from "@/components/sections/SupportCard";
import { formatPrice } from "@/content/catalogo";
import { useProduct } from "@/hooks/useCatalog";
import type { QuoteEstimate } from "@/lib/quote";
import { site } from "@/content/site";

const heroStats = [
  { value: "24 h", label: "Respuesta hábil" },
  { value: "A medida", label: "Alcance del proyecto" },
  { value: "Nacional", label: "Cobertura de proyectos" },
] as const;

const inspectionItems = [
  "Revisión de tuberías, cisterna y acometidas",
  "Levantamiento de cargas y tableros eléctricos",
  "Propuesta de alcance, equipos y tiempos",
  "Cotización formal con condiciones claras",
] as const;

function resolveDefaultService(
  serviceParam: string | null,
  hasProduct: boolean,
): string | undefined {
  if (serviceParam === "sisa") return "SISA · Agua inteligente";
  if (serviceParam === "electrico") return "Soluciones eléctricas";
  if (hasProduct) return "Catálogo de equipos";
  return undefined;
}

/**
 * Página de cotización: estimador interactivo y formulario de solicitud.
 * Los parámetros `servicio` y `producto` permiten llegar con contexto
 * desde otras páginas del sitio.
 */
export function CotizarPage() {
  const [searchParams] = useSearchParams();
  const productSlug = searchParams.get("producto");
  const { data: product } = useProduct(productSlug ?? undefined);
  const [estimate, setEstimate] = useState<QuoteEstimate | undefined>(undefined);
  const defaultService = resolveDefaultService(searchParams.get("servicio"), Boolean(product));

  return (
    <>
      <Seo
        title="Cotizar"
        description="Calcula una inversión referencial y solicita la inspección técnica de tu condominio o empresa."
      />

      <PageHero
        breadcrumbs={[{ label: "Cotizar" }]}
        eyebrow="Cotización y proyectos"
        title={
          <>
            Tu proyecto, con un <span className="text-primary">presupuesto claro</span> desde el
            inicio.
          </>
        }
        description="Usa el estimador para una referencia inmediata y luego comparte los datos de tu inmueble. Revisamos cada caso antes de la propuesta formal."
        stats={heroStats}
      />

      <section className="section">
        <div className="container-page space-y-6">
          {product && (
            <Card className="gap-0 border-primary/20 bg-accent/40 py-0">
              <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <img src={product.image} alt="" className="size-12 rounded-lg object-cover" />
                  <div>
                    <p className="text-[0.65rem] font-medium tracking-wide text-muted-foreground uppercase">
                      Producto seleccionado
                    </p>
                    <p className="font-heading text-sm font-semibold">
                      {product.name} · {formatPrice(product.price)}
                    </p>
                  </div>
                </div>
                <Button asChild variant="outline" size="sm" className="h-8">
                  <Link to="/catalogo">Cambiar producto</Link>
                </Button>
              </CardContent>
            </Card>
          )}

          <QuoteEstimator
            key={product?.slug ?? "default"}
            initialProductSlug={product?.slug}
            onEstimateChange={setEstimate}
          />
        </div>
      </section>

      <section id="solicitud" className="border-y border-border/60 bg-muted/25">
        <div className="container-page section">
          <div className="grid items-start gap-6 lg:grid-cols-[1.45fr_0.85fr]">
            <QuoteForm
              defaultService={defaultService}
              estimate={estimate}
              title="Solicitud de cotización e inspección"
              description="Completa los datos y el equipo técnico coordinará una visita para evaluar tu inmueble."
            />

            <aside className="space-y-4">
              <SupportCard />

              <Card className="gap-0 py-0">
                <CardContent className="space-y-3 p-6">
                  <div className="flex items-center gap-2">
                    <IconShieldCheck className="size-5 text-primary" />
                    <h2 className="font-heading text-base font-semibold">
                      Qué incluye la evaluación
                    </h2>
                  </div>
                  <ul className="space-y-2.5">
                    {inspectionItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <IconCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="rounded-lg bg-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
                    Sin compromiso. Si el proyecto no es viable, te lo diremos con claridad.
                  </p>
                </CardContent>
              </Card>

              <div className="flex items-start gap-2.5 px-1 text-xs text-muted-foreground">
                <IconCircleCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                <p>Atención en {site.location} y proyectos en toda Venezuela.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaBand
        title="¿Prefieres conversar antes de enviar tu solicitud?"
        description="Escríbenos o llámanos: te orientamos sobre el siguiente paso antes de completar el formulario."
        primaryLabel="Hablar con un asesor"
        primaryHref="/contacto"
        secondaryLabel="Ver catálogo"
        secondaryHref="/catalogo"
      />
    </>
  );
}
