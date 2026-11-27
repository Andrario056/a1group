import type { ReactNode } from "react";
import { IconCloudOff, IconLoader2 } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type CatalogBoundaryProps = {
  isLoading: boolean;
  error: Error | undefined;
  onRetry: () => void;
  children?: ReactNode;
};

/**
 * Estados de carga y error del contenido servido por Strapi.
 * Muestra un spinner mientras carga y una tarjeta con reintento si falla.
 */
export function CatalogBoundary({ isLoading, error, onRetry, children }: CatalogBoundaryProps) {
  if (isLoading) {
    return (
      <div
        className="container-page flex justify-center py-24"
        role="status"
        aria-label="Cargando contenido"
      >
        <IconLoader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-page section">
        <Card className="gap-0 py-0">
          <CardContent className="flex flex-col items-center gap-3 px-6 py-14 text-center">
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <IconCloudOff className="size-5" />
            </span>
            <div className="space-y-1">
              <h2 className="font-heading text-base font-semibold">
                No pudimos cargar el contenido
              </h2>
              <p className="max-w-sm text-sm text-muted-foreground">
                Revisa tu conexión e inténtalo de nuevo. Si el problema persiste, contáctanos.
              </p>
            </div>
            <Button variant="outline" onClick={onRetry} className="h-9">
              Reintentar
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
