import { IconCircleCheck } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type FormSuccessProps = {
  onReset: () => void;
  title?: string;
  description?: string;
};

/** Confirmación visual después de enviar un formulario. */
export function FormSuccess({
  onReset,
  title = "Solicitud registrada",
  description = "Gracias por escribirnos. El equipo de A1 Group revisará tu caso y te contactará en menos de 24 horas hábiles.",
}: FormSuccessProps) {
  return (
    <Card className="gap-0 border-primary/20 bg-accent/50 py-0">
      <CardContent className="flex flex-col items-start gap-4 p-6 sm:p-8">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <IconCircleCheck className="size-6" stroke={1.8} />
        </span>
        <div className="space-y-1.5">
          <h3 className="font-heading text-lg font-semibold">{title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
        <Button variant="outline" onClick={onReset} className="h-9">
          Enviar otra solicitud
        </Button>
      </CardContent>
    </Card>
  );
}
