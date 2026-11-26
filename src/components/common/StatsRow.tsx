import { cn } from "cn";

type Stat = {
  value: string;
  label: string;
};

type StatsRowProps = {
  stats: readonly Stat[];
  className?: string;
  tone?: "default" | "inverted";
};

/** Fila de indicadores. Se usa en héroes y secciones de confianza. */
export function StatsRow({ stats, className, tone = "default" }: StatsRowProps) {
  return (
    <dl
      className={cn(
        "grid gap-4",
        stats.length === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4",
        className,
      )}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={cn(
            "border-l pl-4 first:border-l-0 first:pl-0",
            tone === "inverted" ? "border-white/15" : "border-border",
          )}
        >
          <dt
            className={cn(
              "font-heading text-xl font-bold tracking-tight sm:text-2xl",
              tone === "inverted" ? "text-white" : "text-foreground",
            )}
          >
            {stat.value}
          </dt>
          <dd
            className={cn(
              "mt-1 text-xs leading-snug",
              tone === "inverted" ? "text-white/60" : "text-muted-foreground",
            )}
          >
            {stat.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
