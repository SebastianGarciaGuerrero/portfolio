// Proyectos del portafolio.
// - tag: categorías para los filtros (siempre incluir "Todo").
// - status: "produccion" muestra la insignia "En producción".
// - image: null muestra una portada con ícono en vez de captura.

export const PROJECT_FILTERS = ["Todo", "IA", "Web", "Mobile"];

export const PROJECTS = [
  {
    id: "cartera",
    title: "Cartera — Plataforma de Cobranza",
    description:
      "Plataforma SaaS de gestión de cobranza extrajudicial y judicial, hoy en producción en un estudio jurídico y en mejora continua. Reemplaza las planillas Excel con fichas de deuda, historial inmutable de gestiones, acuerdos de pago con cuotas automáticas, carga masiva desde Excel e informes Word/Excel. Multi-organización con PostgreSQL Row Level Security, 2FA, auditoría y CI en GitHub Actions. Construida con desarrollo asistido por IA (Claude Code).",
    image: "/image/projects/cartera.png",
    tag: ["Todo", "Web", "IA"],
    gitUrl: "https://github.com/SebastianGarciaGuerrero/cartera",
    previewUrl: "https://cartera-369.vercel.app/",
    techs: ["Python", "FastAPI", "PostgreSQL", "React", "Docker"],
    status: "produccion",
  },
  {
    id: "agente-cobranza",
    title: "Agente de Cobranza con IA",
    description:
      "Agente que lee la bandeja de Gmail y usa la API de Claude para clasificar cada correo por intención de pago (quiere pagar, envía comprobante, quiere acuerdo, reclamo, consulta). Entrega una bandeja priorizada en la terminal y un reporte HTML con enlaces directos a cada correo.",
    image: null,
    icon: "agent",
    tag: ["Todo", "IA"],
    gitUrl: "https://github.com/SebastianGarciaGuerrero/agente-cobranza",
    previewUrl: null,
    techs: ["Claude API", "Gmail API", "Node.js"],
  },
  {
    id: "valpocanchas",
    title: "ValpoCanchas",
    description:
      "Proyecto de título (IACC): plataforma web y móvil para reservar canchas y geolocalizar la infraestructura deportiva de Valparaíso. App de jugadores en Expo/React Native, panel web para dueños y reglas de reserva (sin doble reserva, cancelación 48 h) validadas en la base con pruebas automáticas en cada push.",
    image: null,
    icon: "map",
    tag: ["Todo", "Web", "Mobile"],
    gitUrl: "https://github.com/SebastianGarciaGuerrero/valpocanchas",
    previewUrl: "https://valpocanchas.vercel.app",
    techs: ["React Native", "TypeScript", "Supabase", "PostgreSQL"],
  },
  {
    id: "hadad-web",
    title: "Hadad & Asociados — Sitio Web",
    description:
      "Sitio institucional para una empresa de cobranza y asesoría legal de Valparaíso con más de 30 años de trayectoria. Presenta servicios, equipo, cartera de clientes y acceso a pago en línea, con un diseño limpio pensado para transmitir confianza.",
    image: "/image/projects/hadad-web.png",
    tag: ["Todo", "Web"],
    gitUrl: null,
    previewUrl: "https://hadadyasociados.cl/",
    techs: ["React", "TypeScript", "Vite", "Tailwind"],
    status: "produccion",
  },
  {
    id: "las-galaxias",
    title: "Sitio Oficial de CD Las Galaxias",
    description:
      "SPA para un club deportivo: interfaz responsiva para los hinchas y un backoffice que permite a la directiva gestionar fixtures, goleadores y noticias sin tocar código.",
    image: "/image/projects/las-galaxias.png",
    tag: ["Todo", "Web"],
    gitUrl: "https://github.com/SebastianGarciaGuerrero/las-galaxias",
    previewUrl: "https://www.lasgalaxias.cl/",
    techs: ["React", "Supabase", "Node.js", "Tailwind"],
    collaborative: true,
    status: "produccion",
  },
  {
    id: "cobra369",
    title: "Cobra 3-6-9",
    description:
      "Calculadora de cobranza legal que automatiza honorarios extrajudiciales bajo la tabla 3-6-9, acuerdos de pago en cuotas con interés simple y desglose de abonos, con exportación de tablas para Word.",
    image: "/image/projects/cobra369.png",
    tag: ["Todo", "Web"],
    gitUrl: "https://github.com/SebastianGarciaGuerrero/cobra369",
    previewUrl: "https://cobra369-sooty.vercel.app/",
    techs: ["React", "Vite", "Tailwind"],
  },
  {
    id: "divicuentas",
    title: "DiviCuentas",
    description:
      "Calculadora de gastos compartidos proporcionales al ingreso. Ideal para roomies y parejas que buscan equidad financiera.",
    image: "/image/projects/divicuentas.png",
    tag: ["Todo", "Web", "Mobile"],
    gitUrl: "https://github.com/SebastianGarciaGuerrero/DiviCuentas",
    previewUrl: "https://divi-cuenta.vercel.app/",
    techs: ["React", "JavaScript", "Tailwind"],
  },
  {
    id: "amedias",
    title: "Amedias Chat-App",
    description:
      "Gestión de gastos de pareja con interfaz tipo chat: registras deudas conversando y los cálculos se actualizan en tiempo real.",
    image: "/image/projects/amedias.png",
    tag: ["Todo", "Mobile"],
    gitUrl: "https://github.com/SebastianGarciaGuerrero/Amedias",
    previewUrl: "https://amedias.vercel.app/",
    techs: ["React", "MongoDB", "Node"],
  },
];
