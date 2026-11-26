import {
  IconBatteryCharging,
  IconBolt,
  IconBuildingStore,
  IconBuildingSkyscraper,
  IconBulb,
  IconCircuitResistor,
  IconCreditCard,
  IconDroplet,
  IconEngine,
  IconEye,
  IconGauge,
  IconHeartHandshake,
  IconHome,
  IconPlug,
  IconScale,
  IconShieldCheck,
  IconTool,
  IconTransfer,
  IconWallet,
} from "@tabler/icons-react";

export type SolutionIcon = typeof IconDroplet;

/* -------------------------------------------------------------------------- */
/*                                  SISA                                     */
/* -------------------------------------------------------------------------- */

export const sisa = {
  eyebrow: "Tecnología insignia A1 Group",
  title: "El agua de tu condominio, medida con precisión.",
  description:
    "SISA combina medidores inteligentes y tarjetas prepago para que cada propietario pague exactamente por el agua que consume.",
  problem: {
    eyebrow: "El punto de partida",
    title: "Cuando el agua se mide mal, todos pagan de más",
    description:
      "El cobro por alícuotas iguales y la falta de medición individual generan fugas invisibles, gastos imprevistos y conflictos entre vecinos.",
    items: [
      {
        icon: IconGauge,
        title: "Consumo sin control",
        description:
          "Sin medidores individuales no hay forma de saber cuánto gasta cada apartamento ni de detectar fugas a tiempo.",
      },
      {
        icon: IconScale,
        title: "Cuentas injustas",
        description:
          "Un apartamento vacío termina pagando lo mismo que una vivienda con seis personas. El esfuerzo por ahorrar no recibe ningún beneficio.",
      },
      {
        icon: IconEye,
        title: "Decisiones a ciegas",
        description:
          "La administración recibe facturas globales, sin datos claros para presupuestar reservas ni explicar los cobros en asamblea.",
      },
    ],
  },
  pillars: [
    {
      icon: IconWallet,
      title: "Prepago exacto",
      description:
        "Cada propietario recarga los litros que necesita y controla su consumo diario sin sorpresas a fin de mes.",
    },
    {
      icon: IconScale,
      title: "Cuentas separadas",
      description:
        "El consumo de cada unidad se mide por separado. Áreas comunes y cisterna de reserva se presupuestan con claridad.",
    },
    {
      icon: IconShieldCheck,
      title: "Reserva protegida",
      description:
        "El tanque común dura más porque el consumo desmedido desaparece. La comunidad gana tranquilidad y previsión.",
    },
  ],
  steps: [
    {
      number: "01",
      title: "Compra",
      description:
        "El propietario adquiere los litros que necesita en la administración, con los medios de pago habituales del condominio.",
      icon: IconCreditCard,
    },
    {
      number: "02",
      title: "Recarga",
      description:
        "Los litros se acreditan en la tarjeta electrónica mediante el terminal seguro que administra la junta de condominio.",
      icon: IconBolt,
    },
    {
      number: "03",
      title: "Activa",
      description:
        "La tarjeta se aproxima al medidor y transfiere el saldo. La válvula abre el suministro de forma automática.",
      icon: IconDroplet,
    },
    {
      number: "04",
      title: "Consume",
      description:
        "El display muestra los litros disponibles en tiempo real. El paso de agua se detiene al agotar el saldo adquirido.",
      icon: IconGauge,
    },
  ],
  benefits: [
    {
      icon: IconGauge,
      title: "Control total",
      description:
        "Litros disponibles, consumo del día y estado de la válvula, siempre visibles para el propietario.",
    },
    {
      icon: IconEye,
      title: "Transparencia",
      description:
        "Los números son objetivos y verificables. Las discusiones por consumo dejan de ser una opinión.",
    },
    {
      icon: IconScale,
      title: "Equidad real",
      description:
        "Cada hogar responde solo por el agua que usa. Un apartamento cerrado no paga consumo que no realizó.",
    },
    {
      icon: IconHeartHandshake,
      title: "Mejor convivencia",
      description:
        "La junta administra con información clara y los vecinos recuperan la confianza en las cuentas comunes.",
    },
  ],
  audiences: [
    { icon: IconBuildingSkyscraper, label: "Edificios residenciales" },
    { icon: IconHome, label: "Complejos vacacionales" },
    { icon: IconBuildingStore, label: "Urbanismos privados" },
    { icon: IconBuildingStore, label: "Centros comerciales" },
    { icon: IconBulb, label: "Locales corporativos" },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*                            SOLUCIONES ELÉCTRICAS                          */
/* -------------------------------------------------------------------------- */

export const electrica = {
  eyebrow: "Continuidad energética",
  title: "Energía confiable para que tu inmueble no se detenga.",
  description:
    "Diseñamos, suministramos e instalamos sistemas de respaldo y protección eléctrica para condominios, comercios e industrias.",
  services: [
    {
      icon: IconEngine,
      title: "Generadores eléctricos",
      description:
        "Equipos portátiles y estacionarios para mantener activos los servicios esenciales durante una contingencia.",
      tag: "Respaldo inmediato",
    },
    {
      icon: IconBolt,
      title: "Plantas eléctricas",
      description:
        "Generación de mayor capacidad para ascensores, bombas de agua y áreas comunes de todo el condominio.",
      tag: "Alta capacidad",
    },
    {
      icon: IconBatteryCharging,
      title: "Sistemas inverter",
      description:
        "Energía limpia y silenciosa con baterías de ciclo profundo o litio y transferencia automática.",
      tag: "Sin ruido ni emisiones",
    },
    {
      icon: IconCircuitResistor,
      title: "Breakers y protección",
      description:
        "Protección termomagnética y diferencial para tableros principales y subdistribuciones.",
      tag: "Norma IEC / NEMA",
    },
    {
      icon: IconTransfer,
      title: "Transfer switch",
      description:
        "Conmutación automática o manual entre la red pública y el respaldo, sin riesgo de retorno.",
      tag: "Cambio seguro",
    },
    {
      icon: IconPlug,
      title: "Cableado eléctrico",
      description:
        "Conductores certificados, canalizaciones y acometidas para instalaciones normadas y seguras.",
      tag: "100% cobre",
    },
  ],
  reasons: [
    {
      icon: IconTool,
      title: "Levantamiento técnico",
      description:
        "Evaluamos cargas, tableros y acometidas antes de recomendar cualquier equipo. Sin soluciones genéricas.",
    },
    {
      icon: IconShieldCheck,
      title: "Instalación certificada",
      description:
        "Montaje, pruebas y puesta en marcha con personal técnico y materiales que cumplen normativa.",
    },
    {
      icon: IconHeartHandshake,
      title: "Soporte local",
      description:
        "Mantenimiento preventivo, repuestos y acompañamiento técnico en Nueva Esparta y a nivel nacional.",
    },
  ],
} as const;
