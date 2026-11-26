import { IconHeadset, IconMail, IconPhone } from "@tabler/icons-react";
import { Card, CardContent } from "@/components/ui/card";
import { site } from "@/content/site";

/** Tarjeta compacta de soporte para páginas con formularios. */
export function SupportCard() {
  return (
    <Card className="gap-0 border-0 bg-[#07283c] py-0 text-white ring-0">
      <CardContent className="space-y-4 p-6">
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white/10 text-primary ring-1 ring-white/10">
          <IconHeadset className="size-5" stroke={1.8} />
        </span>
        <div className="space-y-1.5">
          <h2 className="font-heading text-base font-semibold">Atención directa</h2>
          <p className="text-sm leading-relaxed text-white/65">
            ¿Prefieres hablar con una persona? Nuestro equipo puede revisar tu caso y orientarte
            antes de la visita técnica.
          </p>
        </div>
        <div className="space-y-2 border-t border-white/10 pt-4 text-sm">
          <a
            href={site.phoneHref}
            className="flex items-center gap-2.5 text-white/85 transition-colors hover:text-white"
          >
            <IconPhone className="size-4 text-primary" />
            {site.phone}
          </a>
          <a
            href={site.emailHref}
            className="flex items-center gap-2.5 text-white/85 transition-colors hover:text-white"
          >
            <IconMail className="size-4 text-primary" />
            {site.email}
          </a>
        </div>
        <p className="text-xs text-white/45">{site.schedule}</p>
      </CardContent>
    </Card>
  );
}
