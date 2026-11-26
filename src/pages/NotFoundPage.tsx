import { Link } from "react-router-dom";
import { IconArrowLeft, IconArrowUpRight, IconHome } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/common/Seo";

/**
 * Página 404. Mantiene la navegación principal disponible y ofrece
 * dos salidas claras para el visitante.
 */
export function NotFoundPage() {
  return (
    <>
      <Seo
        title="Página no encontrada"
        description="La página que buscas no existe o fue movida."
      />
      <section className="hero-surface">
        <div className="container-page flex min-h-[62vh] flex-col items-center justify-center py-20 text-center">
          <p className="font-heading text-6xl font-bold tracking-tight text-primary/25">404</p>
          <h1 className="display-title mt-4 text-3xl sm:text-4xl">No encontramos esta página</h1>
          <p className="lead mt-3 max-w-md">
            Puede que el enlace haya cambiado o que la página ya no exista. Revisa el catálogo o
            vuelve al inicio.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild className="h-10 px-4">
              <Link to="/">
                <IconHome data-icon="inline-start" />
                Volver al inicio
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-10 px-4">
              <Link to="/catalogo">
                Ver catálogo
                <IconArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
          <Link
            to="/contacto"
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <IconArrowLeft className="size-4" />
            Ir a contacto
          </Link>
        </div>
      </section>
    </>
  );
}
