import type { QuoteRequest } from "@prisma/client";

const COMPANY_EMAIL = process.env.COMPANY_EMAIL ?? "a1groupca1@gmail.com";
const COMPANY_WHATSAPP = "+58 424 8330870";
const EMAIL_FROM = process.env.EMAIL_FROM ?? "A1 Group <onboarding@resend.dev>";
const RESEND_API_KEY = process.env.RESEND_API_KEY;

function money(value: number): string {
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} USD`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

type EstimateShape = {
  productName?: string;
  quantity?: number;
  unitPrice?: number;
  installationPrice?: number;
  discountRate?: number;
  total?: number;
};

function estimateTable(estimate: unknown): string {
  if (!estimate || typeof estimate !== "object") return "";
  const e = estimate as EstimateShape;
  const rows: Array<[string, string]> = [];
  if (e.productName) rows.push(["Equipo", escapeHtml(e.productName)]);
  if (e.quantity !== undefined) rows.push(["Cantidad", String(e.quantity)]);
  if (e.unitPrice !== undefined) rows.push(["Precio unitario", money(e.unitPrice)]);
  if (e.installationPrice !== undefined) rows.push(["Instalación por unidad", money(e.installationPrice)]);
  if (e.discountRate !== undefined && e.discountRate > 0) {
    rows.push(["Descuento por volumen", `${Math.round(e.discountRate * 100)}%`]);
  }
  if (e.total !== undefined) rows.push(["Total aproximado", money(e.total)]);
  if (!rows.length) return "";
  return `<table cellpadding="6" cellspacing="0" style="border-collapse:collapse;margin:12px 0">${rows
    .map(([k, v]) => `<tr><td style="color:#555">${k}</td><td><strong>${v}</strong></td></tr>`)
    .join("")}</table>`;
}

function fieldRows(record: QuoteRequest): string {
  const rows: Array<[string, string]> = [
    ["Nombre", record.name],
    ["Correo", record.email],
    ["Teléfono / WhatsApp", record.phone],
    ["Ubicación", record.location],
    ["Solución de interés", record.service],
  ];
  if (record.building) rows.push(["Condominio / empresa", record.building]);
  if (record.units) rows.push(["Unidades", String(record.units)]);
  if (record.message) rows.push(["Mensaje", record.message]);
  return `<table cellpadding="6" cellspacing="0" style="border-collapse:collapse;margin:12px 0">${rows
    .map(([k, v]) => `<tr><td style="color:#555">${k}</td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table>`;
}

async function send(to: string, subject: string, html: string): Promise<void> {
  if (!RESEND_API_KEY) {
    // Sin proveedor configurado: registrar en consola (desarrollo).
    console.info(`[email:dev] para=${to} | asunto=${subject}`);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: EMAIL_FROM, to, subject, html }),
  });
  if (!res.ok) {
    throw new Error(`Resend respondió ${res.status}: ${await res.text()}`);
  }
}

/**
 * Notifica la nueva cotización a la empresa y envía confirmación al cliente.
 * Los fallos de correo se registran pero no interrumpen el flujo.
 */
export async function sendQuoteEmails(record: QuoteRequest): Promise<void> {
  const companyHtml = `
    <h2>Nueva solicitud de cotización</h2>
    ${fieldRows(record)}
    ${estimateTable(record.estimate)}
    <p style="color:#888;font-size:12px">Registrada el ${record.createdAt.toISOString()} · id ${record.id}</p>`;

  const clientHtml = `
    <h2>Recibimos tu solicitud, ${escapeHtml(record.name.split(" ")[0])}</h2>
    <p>Gracias por contactar a A1 Group. Nuestro equipo revisará tu caso y te contactará
    en menos de 24 horas hábiles para coordinar la inspección técnica.</p>
    <p><strong>Nos comunicaremos contigo por:</strong><br/>
    Correo: ${COMPANY_EMAIL}<br/>
    WhatsApp: ${COMPANY_WHATSAPP}</p>
    ${estimateTable(record.estimate)}
    <p style="color:#888;font-size:12px">Los valores son referenciales; la cotización formal
    se confirma después de la inspección técnica.</p>
    <p>— Equipo A1 Group</p>`;

  const results = await Promise.allSettled([
    send(COMPANY_EMAIL, `Nueva cotización: ${record.name} · ${record.service}`, companyHtml),
    send(record.email, "Recibimos tu solicitud de cotización · A1 Group", clientHtml),
  ]);
  for (const result of results) {
    if (result.status === "rejected") {
      console.error("[email] fallo de envío:", result.reason);
    }
  }
}
