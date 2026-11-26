import { Fragment, type ReactNode } from "react";
import { cn } from "cn";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeader } from "@/components/sections/SectionHeader";
import type { Faq } from "@/content/faqs";

/** Convierte los marcadores **texto** en negritas dentro de una respuesta. */
function renderRichText(text: string): ReactNode {
  const parts = text.split("**");
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold text-foreground">
        {part}
      </strong>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

type FaqSectionProps = {
  items: Faq[];
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
  limit?: number;
  className?: string;
};

/**
 * Acordeón de preguntas frecuentes reutilizable.
 * El encabezado y la lista mantienen una composición de dos columnas.
 */
export function FaqSection({
  items,
  eyebrow = "Preguntas frecuentes",
  title = "Respuestas claras antes de empezar",
  description = "Si tu duda no aparece aquí, escríbenos y la revisamos contigo.",
  action,
  limit,
  className,
}: FaqSectionProps) {
  const visibleItems = limit ? items.slice(0, limit) : items;

  return (
    <div className={cn("grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12", className)}>
      <div>
        <SectionHeader eyebrow={eyebrow} title={title} description={description} />
        {action && <div className="mt-5">{action}</div>}
      </div>

      <Accordion
        type="single"
        collapsible
        className="w-full rounded-xl border border-border/60 bg-background px-4 sm:px-5"
      >
        {visibleItems.map((faq, index) => (
          <AccordionItem key={faq.question} value={`faq-${index}`} className="border-border/60">
            <AccordionTrigger className="gap-4 py-4 text-left text-sm font-medium hover:no-underline sm:text-base">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="pr-6 text-sm leading-relaxed text-muted-foreground">
              <p>{renderRichText(faq.answer)}</p>
              {faq.bullets && (
                <ul className="list-disc space-y-2 pl-5">
                  {faq.bullets.map((bullet) => (
                    <li key={bullet}>{renderRichText(bullet)}</li>
                  ))}
                </ul>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
