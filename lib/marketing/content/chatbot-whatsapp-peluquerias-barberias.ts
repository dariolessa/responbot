import type { LandingContent } from "@/lib/marketing/landings"

export const chatbotPeluqueriasBarberias: LandingContent = {
  path: "/chatbot-whatsapp-para-peluquerias-y-barberias",
  seoTitle: "Chatbot de WhatsApp para peluquerías y barberías",
  description:
    "Chatbot de WhatsApp para peluquerías y barberías: responde, cotiza cada servicio y reserva turnos en tu agenda real. Probalo 14 días gratis, sin tarjeta.",
  keyword: "Chatbot de WhatsApp",
  h1: "Chatbot de WhatsApp para peluquerías y barberías que reserva turnos",
  lead: "Un chatbot de WhatsApp pensado para servicios con turno. No es un menú de opciones: es una conversación que termina en una reserva, con tu lista de servicios y tu agenda por detrás.",
  problem: {
    h2: "Un chatbot genérico no sabe de turnos",
    paragraphs: [
      "Muchos chatbots sirven para responder preguntas frecuentes. En una peluquería o una barbería, en cambio, la consulta importante casi siempre termina en un turno: ¿tienen lugar el viernes?, ¿cuánto sale el alisado?, ¿Ana atiende los martes?",
      "Para contestar eso hace falta algo que un bot genérico no tiene: la lista de servicios con sus precios y duraciones, y la agenda de cada profesional. Sin eso, el bot inventa una respuesta, o dice que va a averiguar y nunca vuelve.",
      "Responbot está hecho para negocios con turno. Conoce tu lista de servicios y tu agenda, y responde desde ahí, sin salirse de lo que cargaste.",
    ],
  },
  steps: [
    {
      title: "Cargás tu lista",
      text: "Servicios con precio y duración, y profesionales con sus horarios de atención.",
    },
    {
      title: "Conectás el WhatsApp",
      text: "Con el alta oficial de Meta y la API oficial de WhatsApp, sin programas raros.",
    },
    {
      title: "El chatbot atiende y reserva",
      text: "Consulta la agenda, ofrece horarios libres, reserva y manda recordatorios con botones.",
    },
  ],
  chat: {
    h2: "Una conversación que termina en turno",
    text: "Así sigue una consulta típica en una peluquería. El chatbot responde lo que le preguntan, ofrece horarios reales y deja el turno confirmado sin que nadie del equipo tenga que intervenir. Los precios del ejemplo son de muestra.",
    businessName: "Peluquería Dani",
    bubbles: [
      { from: "client", text: "Buenas! Cuánto sale el alisado y cuánto dura?", time: "19:02" },
      {
        from: "bot",
        text: "¡Hola Sofía! El alisado sale $ 1.400 y dura 2 horas. El jueves tengo con Ana a las 9:00. El viernes tengo a las 14:00. ¿Cuál te queda?",
        time: "19:02",
      },
      { from: "client", text: "El viernes a las 14", time: "19:03" },
      {
        from: "bot",
        text: "¡Listo! Te reservé el alisado con Ana el viernes a las 14:00. Te mando un recordatorio el día antes con botones para confirmar.",
        time: "19:03",
      },
    ],
  },
  agenda: {
    h2: "El chatbot mira tu agenda, no adivina",
    text: "En cada mensaje consulta la agenda de cada profesional, así que solo ofrece horarios libres. Los turnos que toma aparecen al instante en el panel, en la columna que corresponde. Podés moverlos o marcar la asistencia desde el celular.",
  },
  benefits: {
    h2: "Qué hace el chatbot por tu negocio",
    items: [
      {
        title: "Responde las 24 horas",
        text: "Las consultas de la noche ya tienen respuesta, y la reserva queda hecha.",
      },
      {
        title: "Cotiza con tus precios",
        text: "Precios y duraciones de tu lista de servicios. No inventa nada.",
      },
      {
        title: "Deriva lo que no sabe",
        text: "Si la consulta no es para el bot, la pasa a una persona y te avisa al celular.",
      },
      {
        title: "Recordatorios con botones",
        text: "Confirmar, reprogramar o cancelar con un toque. Menos faltazos.",
      },
      {
        title: "Señas con Mercado Pago",
        text: "Cuando la clienta paga la seña, el turno queda confirmado sin trámites.",
      },
      {
        title: "Resumen del día",
        text: "Cada mañana te llega por WhatsApp un resumen de lo que viene en la jornada.",
      },
    ],
  },
  midCta: {
    h2: "Un chatbot de belleza que ya conoce tus precios",
    text: "Probá 14 días gratis, sin tarjeta. Cargás tu lista de servicios y tu equipo, y el chatbot empieza a atender.",
  },
  pricing: {
    h2: "Precios simples",
    text: "Un plan para cada tamaño de local. Todos incluyen el bot de WhatsApp, la agenda y los recordatorios.",
  },
  faq: [
    {
      q: "¿Un chatbot de WhatsApp reemplaza a la recepcionista?",
      a: "Reemplaza las consultas repetitivas y las reservas de rutina. Lo que requiere criterio lo deriva a una persona del equipo, que recibe un aviso en el celular.",
    },
    {
      q: "¿Qué pasa si el bot no entiende un mensaje?",
      a: "No inventa una respuesta. Deriva la conversación al equipo y la deja marcada en el panel.",
    },
    {
      q: "¿Sirve para barberías y peluquerías con varias profesionales?",
      a: "Sí. El bot reparte los turnos entre el equipo según quién está libre, y cada uno ve su agenda.",
    },
    {
      q: "¿Se puede cobrar la seña por el chat?",
      a: "Sí, con Mercado Pago. El link llega por WhatsApp y el turno se confirma al pagar. Viene en los planes Pro y Equipo.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "El plan Básico cuesta US$19 por mes, el Pro US$39 y el Equipo US$79. La prueba dura 14 días gratis, sin tarjeta.",
    },
  ],
  related: [
    { href: "/software-para-peluquerias", text: "Software para peluquerías con turnos por WhatsApp" },
    { href: "/software-para-barberias", text: "Software para barberías con turnos por WhatsApp" },
    { href: "/mensajes-automaticos-whatsapp-business", text: "Mensajes automáticos de WhatsApp Business: guía" },
  ],
}
