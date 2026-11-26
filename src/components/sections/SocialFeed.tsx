import { IconBrandFacebook, IconBrandInstagram, IconBrandTiktok } from "@tabler/icons-react";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { socials, type SocialNetwork } from "@/content/social";

const icons = {
  instagram: IconBrandInstagram,
  facebook: IconBrandFacebook,
  tiktok: IconBrandTiktok,
} as const;

/**
 * Espacio reservado para una publicación: cuando la red tenga `embedUrl`
 * se muestra el embed real; si no, una tarjeta discreta con su identidad.
 */
function SocialSlot({ network }: { network: SocialNetwork }) {
  const Icon = icons[network.id];

  const body = network.embedUrl ? (
    <iframe
      src={network.embedUrl}
      title={`Publicación de ${network.label} de A1 Group`}
      loading="lazy"
      className="size-full border-0"
    />
  ) : (
    <span className="flex size-full flex-col items-center justify-center gap-3 p-6 text-center">
      <span className="inline-flex size-11 items-center justify-center rounded-full bg-background text-muted-foreground/70 ring-1 ring-border/70">
        <Icon className="size-5" stroke={1.6} />
      </span>
      <span className="text-xs font-medium text-muted-foreground">
        Publicación de {network.label}
      </span>
      <span className="text-[0.65rem] tracking-wide text-muted-foreground/60 uppercase">
        Próximamente
      </span>
    </span>
  );

  const className =
    "block aspect-[4/5] overflow-hidden rounded-2xl border border-border/60 bg-muted/30";

  return network.href && !network.embedUrl ? (
    <a
      href={network.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Ver A1 Group en ${network.label}`}
      className={`${className} transition-colors hover:border-primary/40`}
    >
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}

/**
 * Franja de comunidad: reserva espacios intercalados para las publicaciones
 * de redes sociales sin sumar ruido visual al resto de la página.
 */
export function SocialFeed() {
  return (
    <section className="section">
      <div className="container-page space-y-8">
        <SectionHeader
          eyebrow="Comunidad"
          title="El día a día de A1 Group, en redes"
          description="Instalaciones, consejos de ahorro y novedades de las comunidades que acompañamos."
          align="center"
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {socials.map((network) => (
            <SocialSlot key={network.id} network={network} />
          ))}
        </div>
      </div>
    </section>
  );
}
