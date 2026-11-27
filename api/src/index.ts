import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { quotes } from "./routes/quotes.ts";

const app = new Hono();

const origins = (process.env.CORS_ORIGIN ?? "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

app.use("*", cors({ origin: origins }));

app.get("/health", (c) => c.json({ ok: true }));
app.route("/quotes", quotes);

const port = Number(process.env.PORT ?? 4000);
serve({ fetch: app.fetch, port }, (info) => {
  console.log(`api de cotizaciones en http://localhost:${info.port}`);
});
