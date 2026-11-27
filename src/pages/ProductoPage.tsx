import { Link, Navigate, useParams } from "react-router-dom";
import {
  IconArrowUpRight,
  IconCheck,
  IconHeadset,
  IconPackage,
  IconShieldCheck,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProductCard } from "@/components/catalog/ProductCard";
import { CatalogBoundary } from "@/components/catalog/CatalogBoundary";
import { Seo } from "@/components/common/Seo";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { formatPrice } from "@/content/catalogo";
import { useCategories, useProduct, useProducts } from "@/hooks/useCatalog";

const trustItems = [
  { icon: IconPackage, label: "Despacho coordinado" },
  { icon: IconShieldCheck, label: "Garantía del fabricante" },
  { icon: IconHeadset, label: "Soporte técnico A1 Group" },
] as const;

/**
 * Ficha de producto con especificaciones, contenido del paquete,
 * acciones de cotización y productos relacionados.
 */
export function ProductoPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading, error, refetch } = useProduct(slug);
  const { data: categories } = useCategories();
  const { data: allProducts } = useProducts();

  if (isLoading || error) {
    return <CatalogBoundary isLoading={isLoading} error={error} onRetry={refetch} />;
  }

  if (!product) {
    return <Navigate to="/catalogo" replace />;
  }

  const category = categories?.find((item) => item.slug === product.category);
  const others = (allProducts ?? []).filter((item) => item.slug !== product.slug);
  const relatedProducts = [
    ...others.filter((item) => item.category === product.category),
    ...others.filter((item) => item.category !== product.category),
  ].slice(0, 3);

  return (
    <>
      <Seo title={product.name} description={product.description} />

      <section className="hero-surface border-b border-border/60">
        <div className="container-page py-8 sm:py-12">
          <Breadcrumbs
            items={[
              { label: "Catálogo", href: "/catalogo" },
              ...(category ? [{ label: category.name, href: `/catalogo/${category.slug}` }] : []),
              { label: product.name },
            ]}
            className="mb-8"
          />

          <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
            {/* Imagen principal y sellos de confianza. */}
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-border/70 bg-[#f6f8fa] p-2 shadow-sm dark:bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="aspect-[4/3] w-full rounded-xl object-contain"
                  loading="eager"
                />
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                {trustItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 rounded-lg border border-border/60 bg-background px-3 py-2 text-[0.68rem] text-muted-foreground"
                    >
                      <Icon className="size-4 shrink-0 text-primary" />
                      {item.label}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Información comercial. */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="eyebrow">{category?.name}</p>
                {product.badge && (
                  <Badge variant="secondary" className="text-[0.62rem]">
                    {product.badge}
                  </Badge>
                )}
              </div>

              <h1 className="display-title text-3xl sm:text-4xl">{product.name}</h1>
              <p className="lead">{product.description}</p>

              <div className="rounded-xl border border-border/60 bg-background p-5">
                <p className="text-xs text-muted-foreground">Precio referencial</p>
                <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
                  <p className="font-heading text-3xl font-bold tracking-tight">
                    {formatPrice(product.price)}
                  </p>
                  <Badge variant="outline">{product.availability}</Badge>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  No incluye IVA. La instalación y el flete se cotizan según la ubicación del
                  proyecto.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild className="h-10 px-4">
                  <Link to={`/cotizar?producto=${product.slug}`}>
                    Solicitar cotización
                    <IconArrowUpRight data-icon="inline-end" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-10 px-4">
                  <Link to="/contacto">Hablar con un asesor</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-4 lg:grid-cols-2">
          <Card className="gap-0 py-0">
            <CardContent className="p-6">
              <h2 className="font-heading text-base font-semibold">Especificaciones</h2>
              <dl className="mt-4 divide-y">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 py-2.5 text-sm"
                  >
                    <dt className="text-muted-foreground">{spec.label}</dt>
                    <dd className="text-right font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>

          <Card className="gap-0 py-0">
            <CardContent className="p-6">
              <h2 className="font-heading text-base font-semibold">Incluye</h2>
              <ul className="mt-4 space-y-3">
                {product.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <IconCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-lg bg-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
                La instalación corre por cuenta de personal certificado. Podemos incluirla en la
                propuesta junto con la puesta en marcha.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="border-t border-border/60 bg-muted/20">
          <div className="container-page section">
            <SectionHeader
              eyebrow="También te puede interesar"
              title="Productos relacionados"
              action={
                <Button asChild variant="outline" className="h-9">
                  <Link to="/catalogo">Ver catálogo completo</Link>
                </Button>
              }
            />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title="¿Quieres confirmar que este equipo es el adecuado?"
        description="Revisamos las características de tu proyecto antes de emitir la cotización formal."
        primaryLabel="Solicitar cotización"
        primaryHref={`/cotizar?producto=${product.slug}`}
        secondaryLabel="Ver catálogo"
        secondaryHref="/catalogo"
      />
    </>
  );
}
