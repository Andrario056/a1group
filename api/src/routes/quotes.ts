import { Hono } from "hono";
import { z } from "zod";
import { prisma } from "../lib/prisma.ts";
import { sendQuoteEmails } from "../lib/email.ts";
import { rateLimit } from "../lib/rateLimit.ts";

/** Desglose que calcula el estimador del frontend (src/lib/quote.ts). */
const estimateSchema = z.object({
  productSlug: z.string().min(1),
  productName: z.string().min(1),
  quantity: z.number().int().min(1),
  unitPrice: z.number().min(0),
  installationPrice: z.number().min(0),
  discountRate: z.number().min(0).max(1),
  total: z.number().min(0),
});

const quoteSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.email(),
  phone: z.string().min(6).max(30),
  location: z.string().min(2).max(120),
  service: z.string().min(2).max(120),
  building: z.string().max(120).optional(),
  units: z.number().int().min(1).max(100000).optional(),
  message: z.string().max(2000).optional(),
  estimate: estimateSchema.optional(),
  /** Honeypot: debe llegar vacío; los bots lo rellenan. */
  website: z.string().max(0).optional(),
});

export const quotes = new Hono();

quotes.post(
  "/",
  rateLimit(Number(process.env.RATE_LIMIT_MAX ?? 5), 10 * 60 * 1000),
  async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: "Datos inválidos", issues: parsed.error.issues }, 400);
  }

  const { website, ...data } = parsed.data;
  if (website) {
    // Bot detectado: responder éxito sin guardar nada.
    return c.json({ ok: true });
  }

  const record = await prisma.quoteRequest.create({ data });
  // Los correos no bloquean ni invalidan la solicitud si fallan.
  void sendQuoteEmails(record).catch((error) => console.error("[email]", error));
  return c.json({ ok: true, id: record.id }, 201);
});
