import type { LandingContent } from "@/lib/marketing/landings"

export const softwarePeluquerias: LandingContent = {
  path: "/software-para-peluquerias",
  seoTitle: "Software para peluquerías: turnos por WhatsApp",
  description:
    "Agenda y bot de WhatsApp para tu peluquería: reserva turnos en tu agenda real, cotiza servicios y manda recordatorios. Probalo 14 días gratis, sin tarjeta.",
  keyword: "Software para peluquerías",
  h1: "Software para peluquerías con turnos por WhatsApp",
  lead: "Tus clientas escriben a cualquier hora para pedir turno. Responbot contesta por WhatsApp, cotiza cada servicio con su precio y su duración, y reserva en la agenda de tu equipo, sin que vos tengas que dejar el secador.",
  problem: {
    h2: "Cuando el WhatsApp de la peluquería no para",
    paragraphs: [
      "En una peluquería el teléfono suena todo el día. Una clienta pregunta cuánto sale el balayage, otra quiere saber si Ana atiende el jueves, y una tercera pide turno para dentro de una semana, justo cuando termina la última visita. Cada mensaje sin contestar es un turno que se puede ir a otra peluquería.",
      "El problema no es solo la velocidad. Cuando los turnos viven en un cuaderno, en un chat y en la memoria de cada profesional, aparecen los dobles turnos, los horarios que se pisan con un color de dos horas y los faltazos que nadie avisó. Un software para peluquería tiene que ordenar la agenda, y además tiene que atender el WhatsApp.",
      "Responbot hace las dos cosas. Tiene tu agenda y tu lista de servicios, y contesta a tus clientas como lo haría una recepcionista que no se cansa.",
    ],
  },
  steps: [
    {
      title: "Cargás tus servicios",
      text: "Cada servicio con su precio y su duración: corte, brushing, color, alisado. Y a cada profesional con sus horarios.",
    },
    {
      title: "Conectás tu WhatsApp",
      text: "Con el alta oficial de Meta, sin programas raros ni riesgo de bloqueo.",
    },
    {
      title: "El bot atiende y reserva",
      text: "Responde al instante, ofrece horarios libres de verdad y anota el turno en la agenda de la profesional que corresponde.",
    },
  ],
  chat: {
    h2: "Así reserva un turno el bot",
    text: "Una clienta pregunta por un servicio. El bot responde con el precio y la duración que cargaste, ofrece los horarios que de verdad están libres y confirma el turno. Vos lo ves en el panel, en la columna de la profesional, sin haber tocado el teléfono. Los precios del ejemplo son de muestra.",
    businessName: "Peluquería Sol",
    bubbles: [
      { from: "client", text: "Hola! Tienen lugar para un brushing el viernes a la tarde?", time: "22:41" },
      {
        from: "bot",
        text: "¡Hola Lucía! El brushing sale $ 650 y dura 45 minutos. El viernes tengo con Ana a las 16:00 o a las 17:30. ¿Cuál te queda mejor?",
        time: "22:41",
      },
      { from: "client", text: "17:30", time: "22:42" },
      {
        from: "bot",
        text: "¡Listo! Te reservé el brushing con Ana el viernes a las 17:30. Te mando un recordatorio el día antes. 💇‍♀️",
        time: "22:42",
      },
    ],
  },
  agenda: {
    h2: "Tu agenda, siempre al día",
    text: "Cada turno que toma el bot aparece al instante en la columna de la profesional. Movés turnos, cargás bloqueos y marcás quién vino desde el celular. Cada profesional ve solo lo suyo, y la agenda se mira por día, por semana o en lista.",
  },
  benefits: {
    h2: "Lo que hace por tu peluquería",
    items: [
      {
        title: "Responde las 24 horas",
        text: "Las consultas de la noche ya no se pierden: el bot contesta y reserva mientras vos descansás.",
      },
      {
        title: "Cotiza sin errores",
        text: "Precios y duraciones salen de tu lista de servicios. Nunca se inventan.",
      },
      {
        title: "Recordatorios con botones",
        text: "Confirmar, reprogramar o cancelar con un toque. Menos faltazos en la semana.",
      },
      {
        title: "Señas con Mercado Pago",
        text: "Para los servicios largos, el turno se confirma cuando la clienta paga la seña, y la plata va directo a tu cuenta.",
      },
      {
        title: "Clientas que vuelven",
        text: "Invitaciones a volver cuando pasa el tiempo habitual de cada servicio, y pedido de reseñas en Google.",
      },
      {
        title: "Lista de espera",
        text: "Si alguien cancela, el horario se ofrece solo a la primera clienta que lo quiera.",
      },
    ],
  },
  midCta: {
    h2: "Tu peluquería con la agenda llena, sin estar pendiente del teléfono",
    text: "Probá Responbot 14 días gratis, sin tarjeta. Cargás tus servicios y tu equipo, y elegís el plan cuando veas cómo funciona en tu local.",
  },
  pricing: {
    h2: "Precios simples",
    text: "Empezá con la prueba gratis y elegí el plan cuando veas que funciona.",
  },
  faq: [
    {
      q: "¿Sirve para una peluquería con varias profesionales?",
      a: "Sí. Cargás a cada una con sus servicios y horarios, y el bot reparte los turnos según quién está libre. Cada profesional ve solo su agenda.",
    },
    {
      q: "¿El bot puede dar un precio que no es el real?",
      a: "No. Cada precio y cada duración sale de la lista de servicios que cargaste. Si algo no lo sabe, deriva la conversación a una persona del equipo.",
    },
    {
      q: "¿Cómo se cobra la seña?",
      a: "Con Mercado Pago. La clienta recibe el link por WhatsApp y el turno se confirma cuando paga. Viene en los planes Pro y Equipo.",
    },
    {
      q: "¿Cuánto tarda la puesta en marcha?",
      a: "Con las plantillas por rubro, unos minutos para cargar servicios y equipo. Después conectás tu WhatsApp con el alta oficial de Meta.",
    },
    {
      q: "¿Necesito tarjeta para probarlo?",
      a: "No. La prueba dura 14 días y no pide tarjeta.",
    },
  ],
  related: [
    { href: "/chatbot-whatsapp-para-peluquerias-y-barberias", text: "Chatbot de WhatsApp para peluquerías y barberías" },
    { href: "/turnero-online-whatsapp", text: "Turnero online por WhatsApp" },
    { href: "/software-para-barberias", text: "Software para barberías con turnos por WhatsApp" },
  ],
}
