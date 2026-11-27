import { Link, Navigate, useParams } from "react-router-dom";
import { IconArrowUpRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/catalog/ProductCard";
import { CatalogBoundary } from "@/components/catalog/CatalogBoundary";
import { Seo } from "@/components/common/Seo";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { useCategories, useProducts } from "@/hooks/useCatalog";

/**
 * Listado de productos de una categoría concreta.
 * La categoría se resuelve desde la URL; si no existe, se vuelve al catálogo.
 */
export function CategoriaPage() {
  const { categoria } = useParams<{ categoria: string }>();
  const {
    data: categories,
    isLoading: categoriesLoading,
    error: categoriesError,
    refetch: refetchCategories,
  } = useCategories();
  const {
    data: products,
    isLoading: productsLoading,
    error: productsError,
    refetch: refetchProducts,
  } = useProducts();

  if (categoriesLoading || productsLoading || categoriesError || productsError) {
    return (
      <CatalogBoundary
        isLoading={categoriesLoading || productsLoading}
        error={categoriesError ?? productsError}
        onRetry={() => {
          refetchCategories();
          refetchProducts();
        }}
      />
    );
  }

  const category = categories?.find((item) => item.slug === categoria);
  if (!category) {
    return <Navigate to="/catalogo" replace />;
  }

  const categoryProducts = (products ?? []).filter((product) => product.category === category.slug);
  const otherCategories = (categories ?? []).filter((item) => item.slug !== category.slug);
  const Icon = category.icon;

  return (
    <>
      <Seo title={category.name} description={category.description} />

      <PageHero
        breadcrumbs={[{ label: "Catálogo", href: "/catalogo" }, { label: category.name }]}
        eyebrow="Categoría"
        title={category.name}
        description={category.description}
        actions={
          <>
            <Button asChild className="h-10 px-4">
              <Link to="/cotizar">
                Solicitar cotización
                <IconArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-10 px-4">
              <Link to="/catalogo">Ver todo el catálogo</Link>
            </Button>
          </>
        }
        media={
          <div className="overflow-hidden rounded-2xl border border-border/70 bg-card p-2 shadow-sm">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <img
                src={category.image}
                alt={category.name}
                className="size-full object-cover"
                loading="eager"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[0.68rem] font-medium text-[#07283c] shadow-sm backdrop-blur">
                <Icon className="size-3.5 text-primary" />
                {categoryProducts.length} {categoryProducts.length === 1 ? "equipo" : "equipos"}
              </span>
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="container-page">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categoryProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>

          <div className="mt-12 border-t pt-8">
            <h2 className="font-heading text-sm font-semibold">Explorar otras categorías</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {otherCategories.map((item) => (
                <Button key={item.slug} asChild variant="outline" size="sm" className="h-8">
                  <Link to={`/catalogo/${item.slug}`}>
                    <item.icon className="size-3.5" />
                    {item.name}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title={`¿Necesitas asesoría sobre ${category.name.toLowerCase()}?`}
        description="Revisamos tu proyecto y te ayudamos a definir cantidades, capacidades y accesorios."
        primaryLabel="Hablar con un asesor"
        primaryHref="/contacto"
        secondaryLabel="Solicitar cotización"
        secondaryHref="/cotizar"
      />
    </>
  );
}
