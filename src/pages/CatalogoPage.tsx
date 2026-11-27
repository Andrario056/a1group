import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { IconSearch, IconX } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/catalog/ProductCard";
import { CatalogBoundary } from "@/components/catalog/CatalogBoundary";
import { Seo } from "@/components/common/Seo";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { useCategories, useProducts } from "@/hooks/useCatalog";
import { cn } from "cn";

/**
 * Catálogo con búsqueda y filtro por categoría.
 * El filtro se guarda en la URL para poder compartir enlaces.
 * El contenido se sirve desde Strapi (cms/).
 */
export function CatalogoPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const {
    data: categories = [],
    isLoading: categoriesLoading,
    error: categoriesError,
    refetch: refetchCategories,
  } = useCategories();
  const {
    data: products = [],
    isLoading: productsLoading,
    error: productsError,
    refetch: refetchProducts,
  } = useProducts();

  const heroStats = [
    { value: String(products.length), label: "Equipos disponibles" },
    { value: String(categories.length), label: "Categorías" },
    { value: "24 h", label: "Respuesta comercial" },
  ];

  const categoryParam = searchParams.get("categoria");
  const activeCategory =
    categoryParam && categories.some((category) => category.slug === categoryParam)
      ? categoryParam
      : "all";

  const filteredProducts = useMemo(() => {
    const term = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = activeCategory === "all" || product.category === activeCategory;
      const matchesQuery =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query, products]);

  function selectCategory(slug: string) {
    const next = new URLSearchParams(searchParams);
    if (slug === "all") next.delete("categoria");
    else next.set("categoria", slug);
    setSearchParams(next, { replace: true });
  }

  function clearFilters() {
    setQuery("");
    const next = new URLSearchParams(searchParams);
    next.delete("categoria");
    setSearchParams(next, { replace: true });
  }

  return (
    <>
      <Seo
        title="Catálogo"
        description="Medidores de agua, generadores, plantas eléctricas, inverter, breakers y cableado. Equipos con asesoría técnica de A1 Group."
      />

      <PageHero
        breadcrumbs={[{ label: "Catálogo" }]}
        eyebrow="Equipos y soluciones"
        title={
          <>
            Todo lo que tu inmueble necesita,{" "}
            <span className="text-primary">en un solo catálogo.</span>
          </>
        }
        description="Medidores de agua, respaldo eléctrico y protección. Precios referenciales y asesoría para elegir la opción correcta."
        stats={heroStats}
      />

      <CatalogBoundary
        isLoading={categoriesLoading || productsLoading}
        error={categoriesError ?? productsError}
        onRetry={() => {
          refetchCategories();
          refetchProducts();
        }}
      >
        <section className="section">
          <div className="container-page">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-sm">
                  <IconSearch className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Buscar por equipo o categoría…"
                    aria-label="Buscar productos"
                    className="h-10 pl-9"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Limpiar búsqueda"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <IconX className="size-4" />
                    </button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "producto" : "productos"}
                </p>
              </div>

              <div
                className="flex gap-2 overflow-x-auto pb-1"
                role="group"
                aria-label="Filtrar por categoría"
              >
                <Button
                  type="button"
                  variant={activeCategory === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => selectCategory("all")}
                  className="h-8 shrink-0"
                >
                  Todos
                  <span
                    className={cn(
                      "ml-1 text-[0.65rem]",
                      activeCategory === "all"
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground",
                    )}
                  >
                    {products.length}
                  </span>
                </Button>
                {categories.map((category) => {
                  const count = products.filter(
                    (product) => product.category === category.slug,
                  ).length;
                  return (
                    <Button
                      key={category.slug}
                      type="button"
                      variant={activeCategory === category.slug ? "default" : "outline"}
                      size="sm"
                      onClick={() => selectCategory(category.slug)}
                      className="h-8 shrink-0"
                    >
                      {category.shortName}
                      <span
                        className={cn(
                          "ml-1 text-[0.65rem]",
                          activeCategory === category.slug
                            ? "text-primary-foreground/70"
                            : "text-muted-foreground",
                        )}
                      >
                        {count}
                      </span>
                    </Button>
                  );
                })}
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            ) : (
              <Card className="mt-6 gap-0 py-0">
                <CardContent className="flex flex-col items-center gap-3 px-6 py-16 text-center">
                  <span className="inline-flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <IconSearch className="size-5" />
                  </span>
                  <div className="space-y-1">
                    <h2 className="font-heading text-base font-semibold">
                      No encontramos equipos con ese criterio
                    </h2>
                    <p className="max-w-sm text-sm text-muted-foreground">
                      Prueba con otra palabra o limpia los filtros para ver el catálogo completo.
                    </p>
                  </div>
                  <Button variant="outline" onClick={clearFilters} className="h-9">
                    Limpiar filtros
                  </Button>
                </CardContent>
              </Card>
            )}

            <p className="mt-6 text-xs text-muted-foreground">
              Precios referenciales en USD, sujetos a disponibilidad e inspección técnica. La
              cotización formal se confirma con el equipo comercial.
            </p>
          </div>
        </section>
      </CatalogBoundary>

      <CtaBand
        title="¿No encuentras lo que necesitas?"
        description="Cuéntanos las características de tu proyecto y te ayudamos a seleccionar el equipo adecuado."
        primaryLabel="Solicitar cotización"
        secondaryLabel="Ver soluciones"
        secondaryHref="/soluciones-electricas"
      />
    </>
  );
}
