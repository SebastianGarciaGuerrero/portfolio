// Sección "IA & Agentes": qué hago con IA en el trabajo real.

export const AI_HIGHLIGHTS = [
  {
    icon: "agent",
    title: "Agente revisor de pagarés",
    description:
      "Agente con las APIs de OpenAI y Claude que lee pagarés y detecta errores antes de que el documento llegue a juicio.",
    tags: ["Claude API", "OpenAI API", "Python"],
  },
  {
    icon: "mail",
    title: "Agente de cobranza por correo",
    description:
      "Lee la bandeja de Gmail, clasifica cada correo por intención de pago (quiere pagar, envía comprobante, pide acuerdo, reclamo) y genera un reporte priorizado.",
    tags: ["Claude API", "Gmail API", "Node.js"],
  },
  {
    icon: "chart",
    title: "Scoring de probabilidad de pago",
    description:
      "Modelo en Python que prioriza deudores según su probabilidad de pago, junto a un parser de reportes de ancho fijo para conciliar la cartera.",
    tags: ["Python", "Datos", "Automatización"],
  },
  {
    icon: "code",
    title: "Desarrollo asistido por IA",
    description:
      "Construyo con Claude Code y pruebas automatizadas: la plataforma Cartera (~28 mil líneas, CI en GitHub Actions) salió así a producción.",
    tags: ["Claude Code", "pytest", "GitHub Actions"],
  },
  {
    icon: "users",
    title: "Capacitación en IA al equipo",
    description:
      "Capacito a mis compañeros de trabajo en el uso de IA generativa para redactar, revisar y automatizar tareas diarias y aumentar su productividad.",
    tags: ["Capacitación", "Prompting", "Productividad"],
  },
  {
    icon: "cpu",
    title: "LLM locales",
    description:
      "Pruebo modelos de lenguaje locales (Ollama, Qwen) en GPU propia para casos donde los datos no pueden salir de la oficina.",
    tags: ["Ollama", "Qwen", "Privacidad"],
  },
];

// Resultados medibles de las automatizaciones (antes → después).
export const AI_METRICS = [
  { label: "Acuerdo de pago", before: "30 min", after: "4 min" },
  { label: "Correos masivos", before: "~3 h", after: "3 min" },
  { label: "SMS masivo", before: "2 h", after: "6 min" },
  { label: "Carga de deudores", before: "20 min", after: "3 min" },
];
