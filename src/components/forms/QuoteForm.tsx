import { useState, type FormEvent } from "react";
import { IconSend } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FormSuccess } from "@/components/forms/FormSuccess";
import { fieldControlClass, selectTriggerClass } from "@/components/forms/formStyles";
import { site } from "@/content/site";
import type { QuoteEstimate } from "@/lib/quote";

const API_URL = (
  (import.meta.env.VITE_API_URL as string | undefined) ?? "http://localhost:4000"
).replace(/\/$/, "");

/** Extrae un campo de texto del formulario (ignora entradas File). */
function formString(data: FormData, key: string): string {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
}

const services = [
  "Solución integral (SISA + eléctrico)",
  "SISA · Agua inteligente",
  "Soluciones eléctricas",
  "Catálogo de equipos",
  "Mantenimiento y soporte",
] as const;

const locations = [
  "Isla de Margarita (Nueva Esparta)",
  "Lechería / Anzoátegui",
  "Caracas / Gran Caracas",
  "Otra ubicación en Venezuela",
] as const;

type QuoteFormProps = {
  defaultService?: string;
  title?: string;
  description?: string;
  estimate?: QuoteEstimate;
};

/**
 * Formulario de cotización. Envía la solicitud y el desglose del estimador
 * a la API de cotizaciones (api/), que la guarda en Supabase y notifica
 * por correo a la empresa y al cliente.
 */
export function QuoteForm({
  defaultService,
  title = "Solicitud de cotización e inspección",
  description = "Completa los datos y un asesor coordinará el diagnóstico de tu inmueble.",
  estimate,
}: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (submitted) {
    return <FormSuccess onReset={() => setSubmitted(false)} />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const units = Number(data.get("units"));
    const payload = {
      name: formString(data, "name"),
      email: formString(data, "email"),
      phone: formString(data, "phone"),
      location: formString(data, "location"),
      service: formString(data, "service"),
      building: formString(data, "building") || undefined,
      units: Number.isFinite(units) && units > 0 ? Math.round(units) : undefined,
      message: formString(data, "message") || undefined,
      estimate,
      website: formString(data, "website"),
    };

    setSubmitting(true);
    setErrorMessage(null);
    try {
      const res = await fetch(`${API_URL}/quotes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`respuesta ${res.status}`);
      setSubmitted(true);
    } catch {
      setErrorMessage("No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="gap-0 py-0">
      <CardContent className="p-5 sm:p-7">
        <div className="space-y-1.5">
          <h2 className="font-heading text-xl font-semibold tracking-tight">{title}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {/* Honeypot anti-spam: invisible para personas, los bots lo rellenan. */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="quote-name">Nombre y apellido *</Label>
              <Input
                id="quote-name"
                name="name"
                required
                autoComplete="name"
                placeholder="Ej. María Rodríguez"
                className={fieldControlClass}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="quote-phone">Teléfono / WhatsApp *</Label>
              <Input
                id="quote-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+58 424 000 0000"
                className={fieldControlClass}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="quote-email">Correo electrónico *</Label>
              <Input
                id="quote-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="nombre@correo.com"
                className={fieldControlClass}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="quote-building">Condominio o empresa *</Label>
              <Input
                id="quote-building"
                name="building"
                required
                placeholder="Nombre del inmueble"
                className={fieldControlClass}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="quote-location">Ubicación *</Label>
              <Select name="location" defaultValue={locations[0]}>
                <SelectTrigger id="quote-location" className={selectTriggerClass}>
                  <SelectValue placeholder="Selecciona una ubicación" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="quote-service">Solución de interés *</Label>
              <Select
                name="service"
                defaultValue={
                  defaultService && services.some((service) => service === defaultService)
                    ? defaultService
                    : services[0]
                }
              >
                <SelectTrigger id="quote-service" className={selectTriggerClass}>
                  <SelectValue placeholder="Selecciona una solución" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service} value={service}>
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="quote-units">Unidades del inmueble</Label>
              <Input
                id="quote-units"
                name="units"
                type="number"
                min={1}
                placeholder="Ej. 36"
                className={fieldControlClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="quote-message">Detalles adicionales</Label>
            <Textarea
              id="quote-message"
              name="message"
              placeholder="Cuéntanos qué necesitas resolver o cualquier detalle que debamos conocer."
              className="min-h-28"
            />
          </div>

          {errorMessage && (
            <p role="alert" className="text-sm font-medium text-destructive">
              {errorMessage}
            </p>
          )}

          <Button type="submit" disabled={submitting} className="h-10 w-full sm:w-auto">
            {submitting ? "Enviando…" : "Enviar solicitud"}
            <IconSend data-icon="inline-end" />
          </Button>

          <p className="text-xs text-muted-foreground">
            Tus datos están protegidos. Respuesta estimada en {site.responseTime.toLowerCase()}.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
