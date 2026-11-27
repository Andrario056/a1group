export type InstallationOption = {
  id: string;
  label: string;
  pricePerUnit: number;
};

export type VolumeTier = {
  id: string;
  label: string;
  min: number;
  rate: number;
};

export type QuoteInput = {
  unitPrice: number;
  quantity: number;
  installationPrice: number;
};

export type QuoteBreakdown = {
  equipment: number;
  installation: number;
  subtotal: number;
  discount: number;
  total: number;
  discountRate: number;
};

/** Desglose que viaja a la API de cotizaciones al aceptar la estimación. */
export type QuoteEstimate = {
  productSlug: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  installationPrice: number;
  discountRate: number;
  total: number;
};

export const installationOptions: InstallationOption[] = [
  { id: "none", label: "Solo suministro de equipos", pricePerUnit: 0 },
  { id: "standard", label: "Instalación estándar y pruebas", pricePerUnit: 25 },
  {
    id: "certified",
    label: "Instalación + acometida certificada",
    pricePerUnit: 40,
  },
];

export const volumeTiers: VolumeTier[] = [
  { id: "standard", label: "1 a 4 unidades", min: 1, rate: 0 },
  { id: "medium", label: "5 a 20 unidades", min: 5, rate: 0.05 },
  { id: "macro", label: "Más de 20 unidades", min: 21, rate: 0.1 },
];

export function getVolumeTier(quantity: number): VolumeTier {
  return [...volumeTiers].reverse().find((tier) => quantity >= tier.min) ?? volumeTiers[0];
}

/**
 * Calcula el presupuesto orientativo usando solo el precio unitario,
 * la cantidad y el costo de instalación. Es una función pura para poder
 * reutilizarla o probarla sin depender de la interfaz.
 */
export function calculateQuote(input: QuoteInput): QuoteBreakdown {
  const safeQuantity = Math.max(1, Math.round(input.quantity));
  const equipment = input.unitPrice * safeQuantity;
  const installation = input.installationPrice * safeQuantity;
  const subtotal = equipment + installation;
  const discountRate = getVolumeTier(safeQuantity).rate;
  const discount = subtotal * discountRate;

  return {
    equipment,
    installation,
    subtotal,
    discount,
    total: subtotal - discount,
    discountRate,
  };
}

export function formatUsd(value: number): string {
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
