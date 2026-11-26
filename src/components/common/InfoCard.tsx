import type { ReactNode } from "react";
import { cn } from "cn";
import { Card, CardContent } from "@/components/ui/card";
import type { SolutionIcon } from "@/content/soluciones";

type InfoCardProps = {
  icon: SolutionIcon;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  iconClassName?: string;
};

/**
 * Tarjeta base para beneficios, servicios y valores.
 * Evita repetir el mismo bloque visual en todas las páginas.
 */
export function InfoCard({
  icon: Icon,
  title,
  description,
  children,
  className,
  iconClassName,
}: InfoCardProps) {
  return (
    <Card className={cn("card-lift h-full gap-0 py-0", className)}>
      <CardContent className="space-y-3 p-5 sm:p-6">
        <span
          className={cn(
            "inline-flex size-10 items-center justify-center rounded-xl bg-accent text-primary ring-1 ring-primary/10",
            iconClassName,
          )}
        >
          <Icon className="size-5" stroke={1.8} />
        </span>
        <h3 className="font-heading text-base font-semibold tracking-tight">{title}</h3>
        {description && (
          <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        )}
        {children}
      </CardContent>
    </Card>
  );
}
