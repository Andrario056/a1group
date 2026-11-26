import { useState } from "react";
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

const subjects = [
  "Consulta general",
  "Soporte técnico SISA",
  "Proyecto eléctrico",
  "Catálogo y precios",
  "Administración y facturación",
] as const;

/**
 * Formulario de mensaje para la página de contacto.
 * La confirmación se gestiona localmente hasta integrar el backend.
 */
export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <FormSuccess
        onReset={() => setSubmitted(false)}
        title="Mensaje recibido"
        description="Gracias por escribirnos. Te responderemos en el horario de atención, en menos de 24 horas hábiles."
      />
    );
  }

  return (
    <Card className="gap-0 py-0">
      <CardContent className="p-5 sm:p-7">
        <div className="space-y-1.5">
          <h2 className="font-heading text-xl font-semibold tracking-tight">Envíanos un mensaje</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Completa el formulario y te responderemos a la brevedad.
          </p>
        </div>

        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="contact-name">Nombre y apellido *</Label>
              <Input
                id="contact-name"
                name="name"
                required
                autoComplete="name"
                placeholder="Tu nombre"
                className={fieldControlClass}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-email">Correo electrónico *</Label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="nombre@correo.com"
                className={fieldControlClass}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-phone">Teléfono / WhatsApp</Label>
              <Input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+58 424 000 0000"
                className={fieldControlClass}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-subject">Asunto *</Label>
              <Select name="subject" defaultValue={subjects[0]}>
                <SelectTrigger id="contact-subject" className={selectTriggerClass}>
                  <SelectValue placeholder="Selecciona un asunto" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="contact-message">Mensaje *</Label>
            <Textarea
              id="contact-message"
              name="message"
              required
              placeholder="Escribe tu consulta o requerimiento."
              className="min-h-32"
            />
          </div>

          <Button type="submit" className="h-10 w-full sm:w-auto">
            Enviar mensaje
            <IconSend data-icon="inline-end" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
