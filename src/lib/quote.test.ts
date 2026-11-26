import { describe, expect, it } from "vite-plus/test";
import { calculateQuote, getVolumeTier } from "@/lib/quote";

describe("getVolumeTier", () => {
  it("no aplica descuento para menos de cinco unidades", () => {
    expect(getVolumeTier(1).rate).toBe(0);
    expect(getVolumeTier(4).rate).toBe(0);
  });

  it("aplica 5% entre cinco y veinte unidades", () => {
    expect(getVolumeTier(5).rate).toBe(0.05);
    expect(getVolumeTier(20).rate).toBe(0.05);
  });

  it("aplica 10% a partir de veintiuna unidades", () => {
    expect(getVolumeTier(21).rate).toBe(0.1);
    expect(getVolumeTier(150).rate).toBe(0.1);
  });
});

describe("calculateQuote", () => {
  it("suma equipos e instalación sin descuento", () => {
    const result = calculateQuote({
      unitPrice: 85,
      quantity: 1,
      installationPrice: 25,
    });

    expect(result.equipment).toBe(85);
    expect(result.installation).toBe(25);
    expect(result.discount).toBe(0);
    expect(result.total).toBe(110);
  });

  it("calcula el descuento por volumen sobre el subtotal", () => {
    const result = calculateQuote({
      unitPrice: 100,
      quantity: 10,
      installationPrice: 0,
    });

    expect(result.subtotal).toBe(1000);
    expect(result.discount).toBe(50);
    expect(result.total).toBe(950);
  });

  it("normaliza cantidades inválidas a una unidad", () => {
    const result = calculateQuote({
      unitPrice: 50,
      quantity: 0,
      installationPrice: 10,
    });

    expect(result.equipment).toBe(50);
    expect(result.installation).toBe(10);
    expect(result.total).toBe(60);
  });
});
