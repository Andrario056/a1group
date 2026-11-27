import { Link } from "react-router-dom";
import { IconArrowRight, IconArrowUpRight, IconCircleCheck } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { asset } from "@/lib/asset";

type CtaBandProps = {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  note?: string;
};

/**
 * Banda de llamada a la acción reutilizable.
 * Usa el azul profundo de la marca para cerrar cada página.
 */
export function CtaBand({
  title = "Hablemos de tu condominio",
  description = "Cuéntanos qué necesita tu inmueble y te propondremos la solución adecuada, sin compromiso.",
  primaryLabel = "Solicitar cotización",
  primaryHref = "/cotizar",
  secondaryLabel = "Hablar con un asesor",
  secondaryHref = "/contacto",
  note,
}: CtaBandProps) {
  return (
    <section className="section-tight">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-[#07283c] text-white">
          {/* Fotografía de equipo como fondo; el degradado reserva el lado izquierdo para el texto. */}
          <img
            src={asset("/images/fondo-equipo.jpg")}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 size-full object-cover object-[78%_center] opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#07283c] via-[#07283c]/90 to-[#07283c]/45"
          />

          <div className="relative flex flex-col justify-between gap-8 px-6 py-12 sm:px-10 lg:flex-row lg:items-center lg:px-14">
            <div className="max-w-2xl space-y-3">
              <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-primary uppercase">
                Siguiente paso
              </p>
              <h2 className="font-heading text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
                {title}
              </h2>
              <p className="text-sm leading-relaxed text-white/70 sm:text-base">{description}</p>
              {note && (
                <p className="inline-flex items-center gap-1.5 pt-1 text-xs text-white/55">
                  <IconCircleCheck className="size-3.5 text-primary" />
                  {note}
                </p>
              )}
            </div>

            <div className="flex flex-shrink-0 flex-wrap gap-3">
              <Button asChild className="h-10 px-4">
                <Link to={primaryHref}>
                  {primaryLabel}
                  <IconArrowUpRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-10 border-white/20 bg-transparent px-4 text-white hover:bg-white/10 hover:text-white dark:border-white/20 dark:bg-transparent dark:hover:bg-white/10"
              >
                <Link to={secondaryHref}>
                  {secondaryLabel}
                  <IconArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
