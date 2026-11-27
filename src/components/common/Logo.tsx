import { Link } from "react-router-dom";
import { cn } from "cn";
import { asset } from "@/lib/asset";

type LogoProps = {
  className?: string;
  inverted?: boolean;
};

/**
 * Marca de A1 Group: isotipo sobre base blanca (contraste garantizado
 * en tema claro y oscuro) más el nombre en texto, legible a cualquier tamaño.
 */
export function Logo({ className, inverted = false }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label="A1 Group, ir al inicio"
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <span className="inline-flex rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-black/5">
        <img
          src={asset("/images/logo-mark.png")}
          alt=""
          width={512}
          height={512}
          className="size-7 sm:size-8"
        />
      </span>
      <span className="leading-tight">
        <span
          className={cn(
            "block font-heading text-[0.95rem] font-bold tracking-tight",
            inverted ? "text-white" : "text-foreground",
          )}
        >
          A1 Group
        </span>
        <span
          className={cn(
            "block text-[0.6rem] font-medium tracking-[0.18em] uppercase",
            inverted ? "text-white/60" : "text-muted-foreground",
          )}
        >
          Gerencia de inmuebles
        </span>
      </span>
    </Link>
  );
}
