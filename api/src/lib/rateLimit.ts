import type { MiddlewareHandler } from "hono";

const hits = new Map<string, number[]>();

/** Límite simple en memoria por IP para el endpoint público de cotizaciones. */
export function rateLimit(max: number, windowMs: number): MiddlewareHandler {
  return async (c, next) => {
    const ip =
      c.req.header("x-forwarded-for")?.split(",")[0]?.trim() ||
      c.req.header("x-real-ip") ||
      "local";
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((time) => now - time < windowMs);
    if (recent.length >= max) {
      return c.json({ error: "Demasiadas solicitudes; intenta más tarde." }, 429);
    }
    recent.push(now);
    hits.set(ip, recent);
    await next();
  };
}
