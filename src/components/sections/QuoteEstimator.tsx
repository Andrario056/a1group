import { useEffect, useMemo, useState } from "react";
import {
  IconArrowRight,
  IconCalculator,
  IconLoader2,
  IconRotateClockwise,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fieldControlClass, selectTriggerClass } from "@/components/forms/formStyles";
import { formatPrice, type Product } from "@/content/catalogo";
import { useProducts } from "@/hooks/useCatalog";
import {
  calculateQuote,
  formatUsd,
  getVolumeTier,
  installationOptions,
  type QuoteEstimate,
} from "@/lib/quote";

type Family = "agua" | "electrica";

type QuoteEstimatorProps = {
  initialProductSlug?: string;
  onEstimateChange?: (estimate: QuoteEstimate) => void;
};

/**
 * Estimador orientativo de inversión.
 * La lógica de cálculo vive en `lib/quote.ts`; este componente solo
 * gestiona la selección del usuario y presenta el resultado.
 * Los productos se cargan desde Strapi antes de montar el estimador.
 */
export function QuoteEstimator({ initialProductSlug, onEstimateChange }: QuoteEstimatorProps) {
  const { data: products, isLoading, error, refetch } = useProducts();

  if (isLoading) {
    return (
      <Card
        className="flex items-center justify-center gap-0 py-24"
        role="status"
        aria-label="Cargando equipos"
      >
        <IconLoader2 className="size-6 animate-spin text-muted-foreground" />
      </Card>
    );
  }

  if (error || !products) {
    return (
      <Card className="gap-0 py-0">
        <div className="flex flex-col items-center gap-3 p-8 text-center">
          <p className="text-sm text-muted-foreground">
            No pudimos cargar los equipos del estimador.
          </p>
          <Button variant="outline" size="sm" onClick={refetch}>
            Reintentar
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Estimator
      products={products}
      initialProductSlug={initialProductSlug}
      onEstimateChange={onEstimateChange}
    />
  );
}

function Estimator({
  products,
  initialProductSlug,
  onEstimateChange,
}: QuoteEstimatorProps & { products: Product[] }) {
  const waterProducts = products.filter((product) => product.category === "medidores");
  const electricProducts = products.filter((product) => product.category !== "medidores");

  function getProductsForFamily(family: Family): Product[] {
    return family === "agua" ? waterProducts : electricProducts;
  }

  const initialProduct = products.find((product) => product.slug === initialProductSlug);
  const initialFamily: Family =
    initialProduct && initialProduct.category !== "medidores" ? "electrica" : "agua";
  const initialProducts = getProductsForFamily(initialFamily);
  const initialSlug = initialProducts.some((product) => product.slug === initialProductSlug)
    ? (initialProductSlug ?? "")
    : (initialProducts[0]?.slug ?? "");

  const [family, setFamily] = useState<Family>(initialFamily);
  const [productSlug, setProductSlug] = useState(initialSlug);
  const [quantity, setQuantity] = useState("1");
  const [installationId, setInstallationId] = useState(installationOptions[1].id);

  const familyProducts = getProductsForFamily(family);
  const selectedProduct =
    familyProducts.find((product) => product.slug === productSlug) ?? familyProducts[0];
  const selectedInstallation =
    installationOptions.find((option) => option.id === installationId) ?? installationOptions[0];

  const parsedQuantity = Math.max(1, Number(quantity) || 1);

  const breakdown = useMemo(
    () =>
      calculateQuote({
        unitPrice: selectedProduct?.price ?? 0,
        quantity: parsedQuantity,
        installationPrice: selectedInstallation.pricePerUnit,
      }),
    [selectedProduct, parsedQuantity, selectedInstallation],
  );

  const volumeTier = getVolumeTier(parsedQuantity);

  useEffect(() => {
    if (!selectedProduct) return;
    onEstimateChange?.({
      productSlug: selectedProduct.slug,
      productName: selectedProduct.name,
      quantity: parsedQuantity,
      unitPrice: selectedProduct.price,
      installationPrice: selectedInstallation.pricePerUnit,
      discountRate: breakdown.discountRate,
      total: breakdown.total,
    });
  }, [selectedProduct, parsedQuantity, selectedInstallation, breakdown, onEstimateChange]);

  const discountLabel =
    breakdown.discountRate > 0
      ? `Descuento por volumen (${Math.round(breakdown.discountRate * 100)}%)`
      : "Sin descuento por volumen";

  function handleFamilyChange(value: string) {
    const nextFamily: Family = value === "electrica" ? "electrica" : "agua";
    setFamily(nextFamily);
    const firstProduct = getProductsForFamily(nextFamily)[0];
    if (firstProduct) setProductSlug(firstProduct.slug);
  }

  function handleReset() {
    setFamily("agua");
    setProductSlug(waterProducts[0]?.slug ?? "");
    setQuantity("1");
    setInstallationId(installationOptions[1].id);
  }

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="grid lg:grid-cols-[1.12fr_0.88fr]">
        {/* Controles del estimador. */}
        <div className="p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary ring-1 ring-primary/10">
              <IconCalculator className="size-5" stroke={1.8} />
            </span>
            <div className="space-y-1">
              <h2 className="font-heading text-lg font-semibold tracking-tight">
                Estimador de inversión
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Obtén una referencia rápida. El presupuesto final se ajusta después de la inspección
                técnica.
              </p>
            </div>
          </div>

          <Tabs value={family} onValueChange={handleFamilyChange} className="mt-6">
            <TabsList className="grid h-10 w-full grid-cols-2">
              <TabsTrigger value="agua" className="h-8">
                Medidores de agua
              </TabsTrigger>
              <TabsTrigger value="electrica" className="h-8">
                Soluciones eléctricas
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="mt-5 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="estimator-product">Equipo o solución</Label>
              <Select value={selectedProduct?.slug} onValueChange={setProductSlug}>
                <SelectTrigger id="estimator-product" className={selectTriggerClass}>
                  <SelectValue placeholder="Selecciona un equipo" />
                </SelectTrigger>
                <SelectContent className="max-h-72">
                  {familyProducts.map((product) => (
                    <SelectItem key={product.slug} value={product.slug}>
                      {product.name} · {formatPrice(product.price)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="estimator-quantity">Cantidad</Label>
                <Input
                  id="estimator-quantity"
                  type="number"
                  min={1}
                  max={999}
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                  onBlur={() => setQuantity(String(Math.max(1, Number(quantity) || 1)))}
                  className={fieldControlClass}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="estimator-installation">Instalación</Label>
                <Select value={installationId} onValueChange={setInstallationId}>
                  <SelectTrigger id="estimator-installation" className={selectTriggerClass}>
                    <SelectValue placeholder="Selecciona instalación" />
                  </SelectTrigger>
                  <SelectContent>
                    {installationOptions.map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        {option.label}
                        {option.pricePerUnit > 0
                          ? ` (+ ${formatUsd(option.pricePerUnit)} / unidad)`
                          : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-lg bg-muted/60 px-3 py-2.5 text-xs text-muted-foreground">
              <span>{volumeTier.label}</span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 font-medium transition-colors hover:text-foreground"
              >
                <IconRotateClockwise className="size-3.5" />
                Reiniciar
              </button>
            </div>
          </div>
        </div>

        {/* Resumen de la estimación. */}
        <div className="bg-[#07283c] p-5 text-white sm:p-7">
          <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-primary uppercase">
            Resumen
          </p>
          <h3 className="mt-2 font-heading text-lg font-semibold">
            {selectedProduct?.name ?? "Selecciona un equipo"}
          </h3>

          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-white/60">Equipos</dt>
              <dd>{formatUsd(breakdown.equipment)}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-white/60">Instalación</dt>
              <dd>{formatUsd(breakdown.installation)}</dd>
            </div>
            {breakdown.discount > 0 && (
              <div className="flex items-center justify-between gap-4 text-primary">
                <dt>Descuento</dt>
                <dd>-{formatUsd(breakdown.discount)}</dd>
              </div>
            )}
          </dl>

          <Separator className="my-5 bg-white/10" />

          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs text-white/50">Total aproximado</p>
              <p className="font-heading text-3xl font-bold tracking-tight">
                {formatUsd(breakdown.total)}
              </p>
            </div>
            <p className="max-w-24 text-right text-[0.65rem] leading-tight text-white/45">
              {discountLabel}
            </p>
          </div>

          <Button
            asChild
            variant="secondary"
            className="mt-6 h-10 w-full bg-white text-[#07283c] hover:bg-white/90"
          >
            <a href="#solicitud">
              Formalizar cotización
              <IconArrowRight data-icon="inline-end" />
            </a>
          </Button>

          <p className="mt-3 text-[0.68rem] leading-relaxed text-white/45">
            Valores referenciales en USD. No incluyen IVA ni condiciones particulares del inmueble.
          </p>
        </div>
      </div>
    </Card>
  );
}
