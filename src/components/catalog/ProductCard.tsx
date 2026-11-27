import { Link } from "react-router-dom";
import { IconArrowUpRight } from "@tabler/icons-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatPrice, type Product } from "@/content/catalogo";
import { useCategories } from "@/hooks/useCatalog";

/**
 * Tarjeta de producto reutilizada por el catálogo, las categorías
 * y los productos relacionados.
 */
export function ProductCard({ product }: { product: Product }) {
  const { data: categories } = useCategories();
  const category = categories?.find((item) => item.slug === product.category);

  return (
    <Card className="card-lift group h-full gap-0 overflow-hidden py-0">
      <Link
        to={`/producto/${product.slug}`}
        className="block overflow-hidden bg-[#f6f8fa] dark:bg-muted"
        aria-label={`Ver ${product.name}`}
      >
        <div className="relative aspect-[16/10]">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="size-full object-contain p-2 transition duration-500 group-hover:scale-[1.02]"
          />
          {product.badge && (
            <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[0.62rem] font-semibold text-[#07283c] shadow-sm backdrop-blur">
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      <CardContent className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[0.62rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          {category?.name}
        </p>
        <h3 className="mt-1.5 font-heading text-sm leading-snug font-semibold sm:text-base">
          <Link to={`/producto/${product.slug}`} className="transition-colors hover:text-brand">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {product.description}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p className="text-[0.62rem] text-muted-foreground">{product.availability}</p>
            <p className="font-heading text-base font-bold tracking-tight">
              {formatPrice(product.price)}
            </p>
          </div>
          <Button asChild variant="outline" size="sm" className="h-8">
            <Link to={`/producto/${product.slug}`}>
              Ver detalle
              <IconArrowUpRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
