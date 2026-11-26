import { brands } from "@/content/site";

/**
 * Franja de marcas aliadas. Se mantiene textual y discreta para no
 * competir con el contenido principal.
 */
export function BrandsStrip() {
  return (
    <div className="border-y border-border/60 bg-muted/30">
      <div className="container-page py-7">
        <p className="text-center text-[0.65rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
          Trabajamos con marcas de referencia
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {brands.map((brand) => (
            <span
              key={brand}
              className="font-heading text-sm font-semibold tracking-wide text-muted-foreground/70"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
