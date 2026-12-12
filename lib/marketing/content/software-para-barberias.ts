import type { LandingContent } from "@/lib/marketing/landings"

export const softwareBarberias: LandingContent = {
  path: "/software-para-barberias",
  seoTitle: "Software para barberías: turnos por WhatsApp",
  description:
    "Tu barbería con turnos por WhatsApp: el bot cotiza cortes y barbas, reserva con cada barbero y manda recordatorios. Probalo 14 días gratis, sin tarjeta.",
  keyword: "Software para barberías",
  h1: "Software para barberías con turnos por WhatsApp",
  lead: "Tu barbero tiene la navaja en la mano y el teléfono suena. Responbot contesta por WhatsApp, cotiza el corte o la barba con precio fijo, ofrece horarios libres de verdad y reserva en la agenda de cada barbero.",
  problem: {
    h2: "Una barbería con varios barberos y un solo teléfono",
    paragraphs: [
      "En una barbería el turno suele ser de media hora, pero los pedidos llegan a cualquier hora. Alguien escribe mientras el barbero termina un degradado, otro pregunta si Bruno atiende el sábado a la mañana, y un tercero quiere saber cuánto sale el corte con barba. Si nadie contesta, el cliente se va a la barbería de al lado.",
      "El otro problema son los faltazos. Un turno que se olvida deja una silla vacía que podrías haber vendido. Sin recordatorios ni señas, es difícil saber quién va a venir.",
      "Un software para barbería tiene que ordenar la agenda de cada barbero y, además, atender el WhatsApp. Responbot hace las dos cosas: conoce tus servicios y tu equipo, y reserva sin pisar a nadie.",
    ],
  },
  steps: [
    {
      title: "Cargás servicios y equipo",
      text: "Cada servicio con su precio y su duración: corte, barba, corte y barba. Y a cada barbero con sus horarios.",
    },
    {
      title: "Conectás tu WhatsApp",
      text: "Con el alta oficial de Meta, sin programas raros ni riesgo de bloqueo.",
    },
    {
      title: "El bot atiende y reserva",
      text: "Responde al instante, ofrece horarios libres y anota el turno en la agenda del barbero que corresponde.",
    },
  ],
  chat: {
    h2: "Así reserva un corte el bot",
    text: "El cliente pregunta por un corte. El bot le dice el precio y la duración, le ofrece los horarios de cada barbero y confirma. Después le manda un recordatorio con botones para confirmar o reprogramar. Los precios del ejemplo son de muestra.",
    businessName: "Barbería Norte",
    bubbles: [
      { from: "client", text: "Buenas, hay lugar para corte y barba el sábado?", time: "21:13" },
      {
        from: "bot",
        text: "¡Hola Martín! Corte y barba salen $ 800 y duran 60 minutos. El sábado tengo con Bruno a las 10:00 o a las 11:30. ¿Cuál preferís?",
        time: "21:13",
      },
      { from: "client", text: "11:30", time: "21:14" },
      {
        from: "bot",
        text: "¡Listo! Te reservé corte y barba con Bruno el sábado a las 11:30. Te mando un recordatorio el día antes.",
        time: "21:14",
      },
    ],
  },
  agenda: {
    h2: "Cada barbero ve su agenda",
    text: "Cada turno que toma el bot aparece en la columna del barbero que lo atiende. Movés turnos, cargás bloqueos y marcás quién vino desde el celular. Cada uno ve solo lo suyo, y vos ves la barbería completa.",
  },
  benefits: {
    h2: "Lo que hace por tu barbería",
    items: [
      {
        title: "Responde las 24 horas",
        text: "Los pedidos de la noche se contestan y se reservan, sin esperar a la mañana siguiente.",
      },
      {
        title: "Cotiza sin errores",
        text: "Precios y duraciones salen de tu lista de servicios. Nunca se inventan.",
      },
      {
        title: "Menos faltazos",
        text: "Recordatorios con botones para confirmar, reprogramar o cancelar en un toque.",
      },
      {
        title: "Señas con Mercado Pago",
        text: "El turno se confirma cuando el cliente paga, y la plata va directo a tu cuenta.",
      },
      {
        title: "Lista de espera",
        text: "Si alguien cancela, el horario se ofrece solo al primero que lo quiera.",
      },
      {
        title: "Clientes que vuelven",
        text: "Invitaciones a volver cuando pasa su tiempo habitual, y pedido de reseñas en Google.",
      },
    ],
  },
  midCta: {
    h2: "Probalo en tu barbería, sin tarjeta",
    text: "Probá 14 días gratis. Cargás tus servicios y tus barberos, y el bot empieza a reservar desde el primer día.",
  },
  pricing: {
    h2: "Precios simples",
    text: "Empezá con la prueba gratis y elegí el plan cuando veas que funciona en tu barbería.",
  },
  faq: [
    {
      q: "¿Sirve para una barbería con varios barberos?",
      a: "Sí. Cargás a cada uno con sus servicios y horarios, y el bot reparte los turnos según quién está libre.",
    },
    {
      q: "¿El bot puede cotizar cortes y barbas con el precio correcto?",
      a: "Sí. Los precios y duraciones salen de tu lista de servicios. Si algo no lo sabe, deriva la conversación a una persona del equipo.",
    },
    {
      q: "¿Cómo funcionan las señas?",
      a: "El cliente recibe el link de Mercado Pago por WhatsApp y el turno se confirma cuando paga. Viene en los planes Pro y Equipo.",
    },
    {
      q: "¿Qué pasa si un cliente quiere hablar con alguien?",
      a: "El bot le avisa que alguien del equipo le va a responder, la conversación queda marcada en el panel y te llega un aviso al celular.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "El plan Básico cuesta US$19 por mes, el Pro US$39 y el Equipo US$79. La prueba dura 14 días, sin tarjeta.",
    },
  ],
  related: [
    { href: "/software-para-peluquerias", text: "Software para peluquerías con turnos por WhatsApp" },
    { href: "/chatbot-whatsapp-para-peluquerias-y-barberias", text: "Chatbot de WhatsApp para peluquerías y barberías" },
    { href: "/turnero-online-whatsapp", text: "Turnero online por WhatsApp" },
  ],
}
