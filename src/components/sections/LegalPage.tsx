import { IconMail } from "@tabler/icons-react";
import { Card, CardContent } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { Seo } from "@/components/common/Seo";
import { site } from "@/content/site";

export type LegalSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type LegalPageProps = {
  title: string;
  description: string;
  updatedAt: string;
  sections: LegalSection[];
};

/**
 * Plantilla para páginas legales. Mantiene una estructura de lectura
 * cómoda con un índice lateral y contenido en una sola columna.
 */
export function LegalPage({ title, description, updatedAt, sections }: LegalPageProps) {
  return (
    <>
      <Seo title={title} description={description} />

      <section className="hero-surface border-b border-border/60">
        <div className="container-page py-10 sm:py-14">
          <Breadcrumbs items={[{ label: title }]} className="mb-6" />
          <p className="eyebrow">Legal</p>
          <h1 className="display-title mt-3 text-3xl sm:text-4xl">{title}</h1>
          <p className="lead mt-3 max-w-2xl">{description}</p>
          <p className="mt-4 text-xs text-muted-foreground">Última actualización: {updatedAt}</p>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[0.3fr_0.7fr]">
          <aside className="h-fit lg:sticky lg:top-28">
            <p className="text-[0.65rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              Contenido
            </p>
            <nav aria-label="Índice del documento" className="mt-3">
              <ol className="space-y-2">
                {sections.map((section, index) => (
                  <li key={section.title}>
                    <a
                      href={`#seccion-${index + 1}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {index + 1}. {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article className="max-w-3xl space-y-8">
            {sections.map((section, index) => (
              <section key={section.title} id={`seccion-${index + 1}`} className="space-y-3">
                <h2 className="font-heading text-lg font-semibold">
                  {index + 1}. {section.title}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <Card className="gap-0 border-primary/20 bg-accent/40 py-0">
              <CardContent className="flex flex-col gap-2 p-5">
                <div className="flex items-center gap-2">
                  <IconMail className="size-4 text-primary" />
                  <p className="font-heading text-sm font-semibold">
                    ¿Tienes dudas sobre este documento?
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Escríbenos a{" "}
                  <a
                    href={site.emailHref}
                    className="font-medium text-foreground underline underline-offset-4"
                  >
                    {site.email}
                  </a>{" "}
                  y te responderemos en horario de atención.
                </p>
              </CardContent>
            </Card>
          </article>
        </div>
      </section>
    </>
  );
}
