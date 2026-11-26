import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/sections/Breadcrumbs";
import { StatsRow } from "@/components/common/StatsRow";
import { cn } from "cn";

type HeroStat = {
  value: string;
  label: string;
};

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
  media?: ReactNode;
  stats?: readonly HeroStat[];
  className?: string;
};

/**
 * Héroe reutilizable para páginas internas y de inicio.
 * El contenido y el medio se mantienen desacoplados para que cada
 * página decida qué mostrar sin duplicar la estructura.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  media,
  stats,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("hero-surface border-b border-border/60", className)}>
      <div className="container-page py-10 sm:py-14 lg:py-20">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-8" />}

        <div
          className={cn(
            "grid items-center gap-10",
            media && "lg:grid-cols-[1.05fr_0.95fr] lg:gap-14",
          )}
        >
          <div className={cn("space-y-5", !media && "max-w-3xl")}>
            {eyebrow && (
              <p className="eyebrow inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" />
                {eyebrow}
              </p>
            )}
            <h1 className="display-title text-4xl sm:text-5xl lg:text-[3.4rem]">{title}</h1>
            {description && <p className="lead max-w-xl">{description}</p>}
            {actions && <div className="flex flex-wrap items-center gap-3 pt-1">{actions}</div>}
            {stats && <StatsRow stats={stats} className="max-w-md pt-4" />}
          </div>

          {media && <div className="relative">{media}</div>}
        </div>
      </div>
    </section>
  );
}
