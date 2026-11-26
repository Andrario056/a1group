import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

/** Fallback discreto mientras se carga el código de una página. */
function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="container-page flex min-h-[45vh] items-center justify-center"
    >
      <span className="size-7 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      <span className="sr-only">Cargando página…</span>
    </div>
  );
}

/**
 * Estructura común de todas las páginas: encabezado, contenido y pie.
 * Las rutas se renderizan mediante <Outlet /> y se cargan bajo demanda.
 */
export function SiteLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:shadow-lg"
      >
        Saltar al contenido
      </a>
      <ScrollToTop />
      <SiteHeader />
      <main id="contenido" className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
