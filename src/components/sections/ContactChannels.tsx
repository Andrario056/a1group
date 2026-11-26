import { IconClock, IconMail, IconMapPin, IconPhone } from "@tabler/icons-react";
import { Card, CardContent } from "@/components/ui/card";
import { site } from "@/content/site";

const channels = [
  {
    icon: IconPhone,
    label: "Teléfono",
    value: site.phone,
    href: site.phoneHref,
    detail: "Atención directa con el equipo técnico.",
  },
  {
    icon: IconMail,
    label: "Correo",
    value: site.email,
    href: site.emailHref,
    detail: "Envíanos planos, requerimientos o dudas.",
  },
  {
    icon: IconClock,
    label: "Horario",
    value: "Lun – Vie · 8:00 a 17:00",
    detail: "Respuesta en menos de 24 horas hábiles.",
  },
  {
    icon: IconMapPin,
    label: "Ubicación",
    value: "Isla de Margarita",
    detail: "Nueva Esparta · Proyectos en toda Venezuela.",
  },
];

/** Canales de contacto en tarjetas, reutilizados en la página de contacto. */
export function ContactChannels() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {channels.map((channel) => {
        const Icon = channel.icon;
        const content = (
          <>
            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent text-primary ring-1 ring-primary/10">
              <Icon className="size-5" stroke={1.8} />
            </span>
            <div className="space-y-1">
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {channel.label}
              </p>
              <p className="font-heading text-sm font-semibold break-words">{channel.value}</p>
              <p className="text-xs leading-relaxed text-muted-foreground">{channel.detail}</p>
            </div>
          </>
        );

        return channel.href ? (
          <a
            key={channel.label}
            href={channel.href}
            className="block rounded-xl transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Card className="h-full gap-0 py-0">
              <CardContent className="space-y-3 p-5">{content}</CardContent>
            </Card>
          </a>
        ) : (
          <Card key={channel.label} className="h-full gap-0 py-0">
            <CardContent className="space-y-3 p-5">{content}</CardContent>
          </Card>
        );
      })}
    </div>
  );
}
