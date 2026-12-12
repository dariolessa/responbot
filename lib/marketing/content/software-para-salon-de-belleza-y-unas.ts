import type { LandingContent } from "@/lib/marketing/landings"

export const softwareSalonBelleza: LandingContent = {
  path: "/software-para-salon-de-belleza-y-unas",
  seoTitle: "Software para salón de belleza y uñas",
  description:
    "Agenda y turnos por WhatsApp para tu salón de uñas o estética: el bot cotiza cada tratamiento, respeta su duración y reserva. Probá 14 días gratis.",
  keyword: "Software para salón de belleza",
  h1: "Software para salón de belleza y uñas: agenda y turnos por WhatsApp",
  lead: "Manicura, semipermanente, depilación, faciales: cada tratamiento tiene su tiempo y su precio. Responbot los cotiza, reserva con la profesional adecuada y deja el turno en la agenda, todo desde WhatsApp.",
  problem: {
    h2: "Un salón de uñas que pierde turnos en el chat",
    paragraphs: [
      "Las clientas de uñas y estética suelen reservar con anticipación, y también cancelan a último momento. Un esmaltado semipermanente lleva una hora, un diseño con esculpidas puede tardar dos, y una depilación necesita que la profesional tenga el espacio libre. Un error en el horario se paga con una clienta que llega y no tiene lugar.",
      "Mientras tanto, los mensajes se acumulan: qué tratamientos hay, cuánto cuestan, si Carla atiende el sábado. Cuando la agenda vive en un cuaderno y las consultas en el celular, el turno se pierde en el medio.",
      "Responbot ordena las dos cosas. Conoce tu lista de tratamientos con su duración, sabe qué profesional hace cada uno y reserva solo en los horarios que de verdad están libres.",
    ],
  },
  steps: [
    {
      title: "Cargás tus tratamientos",
      text: "Cada uno con precio y duración: manicura, semipermanente, depilación, faciales. Y a cada profesional con sus horarios.",
    },
    {
      title: "Conectás tu WhatsApp",
      text: "Con el alta oficial de Meta, sin programas raros ni riesgo de bloqueo.",
    },
    {
      title: "El bot reserva por vos",
      text: "Responde al instante, ofrece horarios libres y anota el turno en la agenda de la profesional que corresponde.",
    },
  ],
  chat: {
    h2: "Un turno de manicura, sin llamadas",
    text: "La clienta pide un tratamiento. El bot le confirma el precio y la duración, le ofrece horarios de la profesional que lo hace y reserva. Después le recuerda el turno con botones. Los precios del ejemplo son de muestra.",
    businessName: "Uñas Bella",
    bubbles: [
      { from: "client", text: "Buenas, tienen turno para manicura con esmaltado el jueves?", time: "11:20" },
      {
        from: "bot",
        text: "¡Hola Julieta! La manicura con esmaltado sale $ 700 y dura 45 minutos. El jueves tengo con Mariana a las 11:00 o a las 16:15. ¿Cuál preferís?",
        time: "11:20",
      },
      { from: "client", text: "11:00", time: "11:21" },
      {
        from: "bot",
        text: "¡Listo! Te reservé la manicura con Mariana el jueves a las 11:00. Te aviso el día antes para que puedas confirmar o reprogramar.",
        time: "11:21",
      },
    ],
  },
  agenda: {
    h2: "Cada profesional, su agenda",
    text: "Cada reserva cae en la agenda al instante, con la profesional, el tratamiento y su duración. Podés ver el día, la semana o una lista, mover turnos y marcar quién vino.",
  },
  benefits: {
    h2: "Qué resuelve para tu salón",
    items: [
      {
        title: "Duraciones reales",
        text: "El bot reserva el tiempo que cada tratamiento necesita, no un turno genérico de media hora.",
      },
      {
        title: "Cotiza sin errores",
        text: "Los precios salen de tu lista de tratamientos. Nunca se inventan.",
      },
      {
        title: "Recordatorios con botones",
        text: "Confirmar, reprogramar o cancelar con un toque. Menos turnos perdidos.",
      },
      {
        title: "Señas con Mercado Pago",
        text: "Para los tratamientos que más se cancelan, el turno se confirma cuando la clienta paga la seña.",
      },
      {
        title: "Lista de espera",
        text: "Si alguien cancela, el horario se ofrece solo a la primera clienta que lo quiera.",
      },
      {
        title: "Clientas que vuelven",
        text: "Invitaciones a volver cuando pasa el tiempo habitual, y pedido de reseñas en Google.",
      },
    ],
  },
  midCta: {
    h2: "Tu agenda de uñas y estética, llena sin llamadas",
    text: "Probá 14 días gratis, sin tarjeta. Cargás tus tratamientos y tus profesionales, y el bot empieza a reservar.",
  },
  pricing: {
    h2: "Precios simples",
    text: "Empezá con la prueba gratis y elegí el plan cuando veas que funciona en tu salón.",
  },
  faq: [
    {
      q: "¿Sirve para uñas y depilación, además de peluquería?",
      a: "Sí. Cargás los tratamientos que hace tu salón, con su precio y su duración, y el bot los ofrece con la profesional que corresponde.",
    },
    {
      q: "¿El bot puede ofrecer un horario que no alcanza para el tratamiento?",
      a: "No. Respeta la duración de cada tratamiento antes de ofrecer un horario libre.",
    },
    {
      q: "¿Cómo se pide una seña?",
      a: "Con Mercado Pago. La clienta recibe el link por WhatsApp y el turno se confirma cuando paga. Viene en los planes Pro y Equipo.",
    },
    {
      q: "¿Qué pasa con los datos de mis clientas?",
      a: "Se guardan los datos necesarios para atender los turnos. Lo explicamos en la política de privacidad.",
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
