/* Generado por tools/build.mjs · no editar a mano. Alcance de esta demo. */
window.CL_PLAN = {
  "id": "esencial",
  "level": 1,
  "name": "Plan Esencial",
  "concept": "Presencia digital y accesibilidad",
  "tagline": "Web médica profesional, solicitud de citas ordenada y redes activas.",
  "price": {
    "impl": "$450",
    "monthly": "$180 / mes",
    "start": "$630"
  },
  "f": {
    "booking": "manual",
    "whatsapp": "basic",
    "preconsulta": 0,
    "crm": 0,
    "dashboard": 1,
    "roles": 1,
    "tele": 1,
    "assistant": false,
    "reports": false,
    "followup": 1,
    "reminders": "manual",
    "posts": 8,
    "networks": [
      "Instagram",
      "Facebook"
    ],
    "reviews": false,
    "articles": false,
    "conversions": false
  },
  "views": [
    {
      "id": "web",
      "label": "Vista del paciente (web)",
      "href": "index.html",
      "icon": "home",
      "min": 1
    },
    {
      "id": "citas",
      "label": "Sistema de citas",
      "href": "citas/index.html",
      "icon": "calendar",
      "min": 1
    },
    {
      "id": "whatsapp",
      "label": "Simulador de WhatsApp",
      "href": "whatsapp/index.html",
      "icon": "chat",
      "min": 1
    },
    {
      "id": "secretaria",
      "label": "Panel · Secretaria",
      "href": "panel/index.html?rol=secretaria#/inicio",
      "icon": "inbox",
      "min": 1
    },
    {
      "id": "doctor",
      "label": "Panel · Doctor",
      "href": "panel/index.html?rol=doctor#/inicio",
      "icon": "steth",
      "min": 1
    },
    {
      "id": "gerente",
      "label": "Panel · Gerente",
      "href": "panel/index.html?rol=gerente#/inicio",
      "icon": "chart",
      "min": 1
    },
    {
      "id": "redes",
      "label": "Redes sociales y contenido",
      "href": "panel/index.html?rol=gerente#/redes",
      "icon": "megaphone",
      "min": 1
    },
    {
      "id": "metricas",
      "label": "Métricas",
      "href": "panel/index.html?rol=gerente#/metricas",
      "icon": "chart",
      "min": 1
    },
    {
      "id": "integraciones",
      "label": "Integraciones (simuladas)",
      "href": "panel/index.html?rol=gerente#/integraciones",
      "icon": "link",
      "min": 1
    },
    {
      "id": "planes",
      "label": "Qué incluye este plan",
      "href": "planes/index.html",
      "icon": "layers",
      "min": 1
    }
  ],
  "tour": [
    {
      "title": "La web del doctor",
      "text": "Página sencilla, clara y pensada para el celular. Botones visibles de cita, WhatsApp y ubicación.",
      "href": "index.html"
    },
    {
      "title": "El paciente solicita su cita",
      "text": "Elige modalidad, fecha y hora preferida, y deja sus datos básicos. No se piden datos médicos.",
      "href": "citas/index.html"
    },
    {
      "title": "Llega al panel de la secretaria",
      "text": "La solicitud aparece al instante como pendiente, con aviso en la campana.",
      "href": "panel/index.html?rol=secretaria#/citas"
    },
    {
      "title": "Confirmación manual",
      "text": "La secretaria confirma, reprograma o cancela. El paciente recibe el mensaje preparado.",
      "href": "panel/index.html?rol=secretaria#/citas"
    },
    {
      "title": "Calendario de la semana",
      "text": "Todas las citas en una vista. Lista para sincronizarse con Google Calendar.",
      "href": "panel/index.html?rol=secretaria#/calendario"
    },
    {
      "title": "WhatsApp Business configurado",
      "text": "Bienvenida, respuestas rápidas y derivación a la secretaria. Sin inteligencia artificial en este plan.",
      "href": "whatsapp/index.html"
    },
    {
      "title": "Google y redes sociales",
      "text": "Perfil de Google optimizado y 8 publicaciones al mes con calendario aprobado.",
      "href": "panel/index.html?rol=gerente#/redes"
    },
    {
      "title": "Qué incluye el Plan Esencial",
      "text": "Resumen del alcance y lo que se suma en los siguientes planes.",
      "href": "planes/index.html"
    }
  ],
  "matrix": [
    [
      "Landing page existente",
      "Sí",
      "Sí",
      "Sí"
    ],
    [
      "Identidad gráfica y fotografías",
      "Sí",
      "Sí",
      "Sí"
    ],
    [
      "Google Maps",
      "Sí",
      "Sí",
      "Sí"
    ],
    [
      "Google Business Profile",
      "Sí",
      "Sí",
      "Sí"
    ],
    [
      "WhatsApp Business",
      "Básico",
      "Automatizado",
      "Agente administrativo IA"
    ],
    [
      "Solicitud de citas",
      "Manual",
      "Automática simulada",
      "Automática simulada"
    ],
    [
      "Calendario",
      "Básico",
      "Avanzado",
      "Avanzado"
    ],
    [
      "Confirmación de citas",
      "Manual",
      "Automatizada",
      "Automatizada"
    ],
    [
      "Recordatorios",
      "Básicos/manuales",
      "Automáticos simulados",
      "Automáticos simulados"
    ],
    [
      "Preconsulta",
      "No",
      "Básica",
      "Ampliada"
    ],
    [
      "CRM",
      "No",
      "Ligero",
      "Avanzado"
    ],
    [
      "Dashboard",
      "Básico",
      "Operativo",
      "Integral"
    ],
    [
      "Acceso por roles",
      "Básico",
      "Simulado",
      "Ampliado"
    ],
    [
      "Consultas online",
      "Solicitud",
      "Gestión de citas",
      "Flujo avanzado"
    ],
    [
      "Agente de inteligencia artificial",
      "No",
      "No",
      "Sí"
    ],
    [
      "Generación de informes médicos",
      "No",
      "No",
      "Sí"
    ],
    [
      "Exportación de informes PDF",
      "No",
      "No",
      "Sí"
    ],
    [
      "Seguimiento administrativo",
      "Básico",
      "Intermedio",
      "Avanzado"
    ],
    [
      "Publicaciones mensuales",
      "8",
      "12",
      "16"
    ]
  ],
  "plans": [
    {
      "id": "esencial",
      "name": "Plan Esencial",
      "concept": "Presencia digital y accesibilidad",
      "level": 1,
      "recommended": false
    },
    {
      "id": "profesional",
      "name": "Plan Profesional",
      "concept": "Automatización y ahorro de tiempo",
      "level": 2,
      "recommended": true
    },
    {
      "id": "integral",
      "name": "Plan Integral",
      "concept": "Transformación digital del consultorio",
      "level": 3,
      "recommended": false
    }
  ]
};
