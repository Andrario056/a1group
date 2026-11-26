import { Link } from "react-router-dom";
import { IconChevronRight, IconHome } from "@tabler/icons-react";
import { cn } from "cn";

export type Crumb = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: Crumb[];
  className?: string;
};

/**
 * Migas de pan accesibles. El componente agrega siempre el enlace al inicio.
 */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Migas de pan" className={cn("text-xs", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
        <li>
          <Link
            to="/"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            <IconHome className="size-3.5" />
            <span className="sr-only sm:not-sr-only">Inicio</span>
          </Link>
        </li>
        {items.map((item) => (
          <li key={`${item.label}-${item.href ?? "actual"}`} className="flex items-center gap-1.5">
            <IconChevronRight className="size-3 text-muted-foreground/60" />
            {item.href ? (
              <Link to={item.href} className="transition-colors hover:text-foreground">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
