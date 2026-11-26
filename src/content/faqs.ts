export type Faq = {
  question: string;
  answer: string;
  /** Puntos opcionales que se listan después del párrafo de respuesta. */
  bullets?: string[];
};

/** Consultas generales sobre inspecciones, equipos y cotizaciones. */
export const faqs: Faq[] = [
  {
    question: "¿Qué es SISA y cómo funciona?",
    answer:
      "SISA es el sistema de suministro de agua prepago de A1 Group. Cada apartamento recibe un medidor inteligente y una tarjeta electrónica. El propietario recarga los litros que necesita y el medidor entrega exactamente ese volumen.",
  },
  {
    question: "¿Necesito cambiar toda la instalación de agua del edificio?",
    answer:
      "No. Primero realizamos una inspección técnica de tuberías y acometidas. A partir de ese diagnóstico proponemos la instalación por unidad y las adecuaciones mínimas necesarias para el sistema.",
  },
  {
    question: "¿Qué ocurre cuando se agota el saldo de la tarjeta?",
    answer:
      "La válvula se cierra de forma automática al terminar los litros adquiridos. El propietario puede recargar en la administración del condominio y reactivar el suministro acercando la tarjeta al medidor.",
  },
  {
    question: "¿Cómo se factura el agua de las áreas comunes?",
    answer:
      "El consumo de áreas comunes y la cisterna de reserva se presupuesta aparte, con total claridad para la junta de condominio. Así cada propietario sabe qué paga y por qué.",
  },
  {
    question: "¿Atienden proyectos fuera de la Isla de Margarita?",
    answer:
      "Sí. Nuestra sede operativa está en Margarita y atendemos proyectos en Nueva Esparta, Lechería, Caracas y otras regiones de Venezuela. La logística y el alcance se definen en la propuesta.",
  },
  {
    question: "¿Qué incluye una inspección técnica?",
    answer:
      "Revisamos el esquema de suministro, las tuberías, la cisterna y el espacio disponible para los equipos. Con esa información entregamos una propuesta de alcance y presupuesto sin compromiso.",
  },
  {
    question: "¿Los equipos eléctricos tienen garantía?",
    answer:
      "Sí. Los equipos cuentan con garantía del fabricante y respaldo de A1 Group. La instalación y puesta en marcha también quedan cubiertas según las condiciones de la propuesta.",
  },
  {
    question: "¿Cuánto tarda la respuesta a una solicitud?",
    answer:
      "Respondemos solicitudes en menos de 24 horas hábiles. La visita técnica se agenda según la ubicación del inmueble y la disponibilidad del equipo de ingeniería.",
  },
];

/**
 * Preguntas frecuentes del Sistema Inteligente SISA, tomadas del documento
 * comercial «Preguntas Frecuentes 1.3». Los marcadores **texto** se muestran
 * como negritas en FaqSection.
 */
export const sisaFaqs: Faq[] = [
  {
    question:
      'Suministro y Seguridad: ¿Por qué tener el agua "siempre abierta" y no racionarla por horarios?',
    answer:
      "El objetivo de SISA es que usted tenga agua las **24 horas, los 7 días de la semana**. Mantener las tuberías con flujo constante no es un lujo, es una necesidad técnica: las tuberías vacías se deterioran y rompen con más facilidad al recibir aire y presión intermitente. Además, al automatizar el sistema, eliminamos el riesgo de la manipulación manual de llaves de paso, la cual suele provocar explosiones de tuberías en los pisos bajos (por exceso de fuerza) o falta de presión en los pisos altos.",
  },
  {
    question:
      'Gestión de Red: ¿Por qué no se "libera" el agua cuando llega el suministro de la calle (Hidrocaribe)?',
    answer:
      "Aunque llegue agua de la calle o por cisterna, el sistema no se abre de forma ilimitada para evitar el desperdicio y el agotamiento de las reservas del tanque. El agua recibida tiene costos de gestión y bombeo que deben cubrirse. Con SISA, usted podrá usar esa agua en el momento que desee a través de su medidor, asegurando que el edificio nunca se quede sin inventario hídrico.",
  },
  {
    question:
      "Justicia y Disponibilidad: ¿En qué beneficia al residente fijo este cambio si actualmente se paga por alícuota?",
    answer:
      "El beneficio principal para el residente es la **protección de su reserva de agua y su presupuesto mensual**. SISA protege su presupuesto y su reserva de agua mediante:",
    bullets: [
      "**Prevención de Pérdidas Comunes:** En el sistema tradicional, si un apartamento desocupado presenta una filtración invisible o una llave mal cerrada, ese desperdicio agota el tanque común y el costo es pagado por todos los vecinos. Con **SISA**, el desperdicio accidental se transforma en responsabilidad individual, evitando la compra de camiones cisterna no programados.",
      "**Disponibilidad Real del Agua:** Cuando el suministro se libera por horarios, se genera un consumo masivo simultáneo que puede vaciar el tanque en minutos, dejando a muchos propietarios sin oportunidad de abastecerse correctamente. Al individualizar el consumo, la reserva del tanque común rinde por más tiempo para todos.",
      "**Garantía de Suministro:** Este sistema asegura que el condominio cuente con el flujo de caja necesario para adquirir agua en el momento exacto que se requiera, sin depender de la cobranza de propietarios morosos o de cuotas extras de última hora.",
    ],
  },
  {
    question: "Metodología de Cobro: ¿Cómo se calcula el costo del litro y cómo se paga?",
    answer:
      "El sistema es **prepagado** mediante tarjetas inteligentes. El costo del agua se define por una **fórmula polinómica** que promedia los gastos de Hidrocaribe y los camiones cisterna recibidos. Así, usted paga solo por lo que consume en su hogar. Para garantizar una transición fluida, **A1 Group otorga el primer mes de soporte gratuito** para asistir a la administración en la calibración exacta de estos cálculos.",
  },
  {
    question: "Autonomía Financiera: ¿A1 Group establece el precio o recibe el dinero?",
    answer:
      "**No.** El costo del agua lo calcula la administración del condominio según sus gastos. Asimismo, **el ingreso va íntegramente a la cuenta que el condominio destine**; A1 Group no recibe, gestiona ni toca los fondos de los pagos de los propietarios. La liquidez y el control del dinero son 100% propiedad de la comunidad.",
  },
  {
    question: "Gestión de Suministro: ¿A1 Group proporciona los camiones de agua al condominio?",
    answer:
      "**No.** A1 Group es el proveedor de la tecnología y la infraestructura inteligente. La gestión de compra y logística de camiones cisterna sigue siendo responsabilidad del condominio o la administración, según sus proveedores de confianza. Nuestro sistema se encarga de que cada litro que entre al tanque sea administrado y cobrado con precisión.",
  },
  {
    question:
      "Equidad y Obligatoriedad: ¿Es obligatorio para todos? ¿Qué pasa con la piscina y conserjería?",
    answer:
      "**Sí, la instalación debe ser integral (100% de las unidades).** Si un apartamento, la piscina o la conserjería se quedaran sin medidor, consumirían el agua común sin registro ni pago, agotando el recurso de los demás y rompiendo la equidad del sistema. Por ello, el proyecto se aprueba mediante Asamblea o Carta Consulta para que toda la comunidad se rija bajo las mismas reglas de ahorro e igualdad.",
  },
  {
    question: "Equipos y Eficiencia: ¿La bomba del edificio sufrirá o gastará más electricidad?",
    answer:
      "Al contrario. El sistema protege las bombas y reduce el gasto eléctrico. Al detectarse y eliminarse las fugas internas y el desperdicio, el volumen total de agua a bombear disminuye. Las bombas trabajarán solo bajo demanda real, evitando arranques bruscos y prolongando su vida útil.",
  },
  {
    question: "Respaldo y Plusvalía: ¿Qué garantía se tiene y cuánto vale la inversión?",
    answer:
      "Ofrecemos una **garantía de 2 años** sobre los equipos. Más allá del ahorro inmediato en camiones cisterna, este sistema otorga una **plusvalía directa a su propiedad**, convirtiendo al edificio en una residencia de vanguardia tecnológica, lo cual aumenta su valor de mercado frente a otros conjuntos con problemas de racionamiento.",
  },
];
