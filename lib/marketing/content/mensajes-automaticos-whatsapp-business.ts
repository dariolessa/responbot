import type { ArticleContent } from "@/lib/marketing/landings"

export const mensajesAutomaticos: ArticleContent = {
  path: "/mensajes-automaticos-whatsapp-business",
  seoTitle: "Mensajes automáticos de WhatsApp Business: guía",
  description:
    "Cómo configurar el saludo, el aviso de ausencia y las respuestas rápidas en WhatsApp Business, y qué hace falta para reservar turnos. Probá 14 días gratis.",
  keyword: "Mensaje automático WhatsApp Business",
  h1: "Mensajes automáticos en WhatsApp Business: cómo configurarlos paso a paso",
  intro: [
    "Si tenés un WhatsApp Business para tu peluquería o barbería, seguro ya viste los mensajes automáticos: el saludo cuando alguien escribe por primera vez, el aviso de ausencia cuando no podés atender y las respuestas rápidas para no escribir lo mismo cien veces. Son útiles, y vale la pena configurarlos hoy.",
    "Pero tienen un límite: responden con texto fijo. No saben qué horarios tenés libres, no reservan turnos y no mandan un recordatorio el día antes. En esta guía te mostramos cómo configurar cada uno y dónde necesitás algo más.",
  ],
  sections: [
    {
      h2: "Qué herramientas automáticas trae WhatsApp Business",
      paragraphs: [
        "Desde la pestaña Herramientas de la app, WhatsApp Business ofrece tres herramientas. El mensaje de bienvenida se envía cuando un cliente te escribe por primera vez, o cuando vuelve a escribir después de un tiempo sin hablar. El mensaje de ausencia avisa que no estás disponible, y podés programarlo para fuera de tu horario de atención. Las respuestas rápidas son textos guardados que mandás con un atajo.",
        "Nota: si el negocio activa Meta Business Agent (la IA de Meta), WhatsApp desactiva los mensajes de bienvenida y de ausencia.",
      ],
    },
    {
      h2: "Paso 1: configurar el mensaje de bienvenida",
      steps: [
        "Abrí WhatsApp Business y andá a la pestaña Herramientas.",
        "Tocá Mensaje de bienvenida y activá la opción de envío.",
        "Escribí el texto y elegí a quiénes se envía.",
      ],
      example: {
        label: "Ejemplo para una barbería",
        text: "¡Hola! Gracias por escribir a Barbería Norte. Te respondemos en breve. Si querés un turno, decinos qué servicio y qué día te queda bien.",
      },
    },
    {
      h2: "Paso 2: programar el mensaje de ausencia",
      paragraphs: [
        "Es el que más se usa para explicar los horarios. Podés elegir que se envíe fuera del horario comercial o en el intervalo que quieras. Conviene que diga cuándo vas a responder, así el cliente no espera en vano.",
      ],
      steps: [
        "Andá a la pestaña Herramientas y tocá Mensaje de ausencia.",
        "Activalo y elegí cuándo se envía.",
        "Escribí el texto y guardá los cambios.",
      ],
      example: {
        label: "Ejemplo para una peluquería",
        text: "Hola, estamos atendiendo a clientas. Dejanos tu consulta y te respondemos apenas podamos. Para reservar, escribí el servicio y el día que te queda bien.",
      },
    },
    {
      h2: "Paso 3: guardar respuestas rápidas",
      steps: [
        "Andá a la pestaña Herramientas y después a Respuestas rápidas.",
        "Tocá el signo + y completá dos campos: Mensaje, con el texto que se envía, y Acceso directo, con el atajo, por ejemplo /precios.",
        "Cuando lo necesites, escribí la barra y el atajo en el chat.",
      ],
    },
    {
      h2: "Dónde se quedan cortos los mensajes automáticos",
      paragraphs: [
        "Los mensajes de WhatsApp Business son respuestas fijas. Hay cosas que no hacen, y son justo las que más tiempo te quitan en el día a día.",
        "No reservan turnos: si alguien pregunta por un corte para el sábado, alguien del equipo tiene que pasar al celular, mirar la agenda y ofrecer horarios a mano. No ven tu agenda, así que pueden decir que hay lugar cuando ya no lo hay. No mandan recordatorios con botones para confirmar, reprogramar o cancelar, y no cobran señas. Tampoco saben cuánto cuesta cada servicio ni cuánto dura.",
        "Cuando todo eso pasa en un solo teléfono, el turno se pierde en el chat y el faltazo llega igual.",
      ],
    },
    {
      h2: "Errores comunes al configurar los mensajes automáticos",
      paragraphs: [
        "El error más frecuente es escribir textos largos. Un saludo tiene que decir quién sos y qué podés hacer por el cliente en una o dos frases. Si el mensaje tiene tres párrafos, nadie lo termina de leer.",
        "El segundo es programar un mensaje de ausencia sin decir cuándo se responde. Un cliente que sabe que vas a contestar a la tarde no insiste ni se va con otro. Y el tercero es copiar precios en respuestas rápidas: cada vez que cambia un precio tenés que acordarte de editarlo en todos lados. Con la lista de servicios cargada una sola vez, el bot siempre cotiza con el precio vigente.",
      ],
    },
    {
      h2: "Cómo lo resuelve Responbot",
      paragraphs: [
        "Responbot es un asistente de WhatsApp que atiende a tus clientes las 24 horas. Responde consultas, cotiza cada servicio con su precio y su duración, sacados de tu lista de servicios, y reserva el turno en tu agenda real, en un horario que de verdad está libre. Si la consulta no es para el bot, lo deriva a una persona del equipo y te avisa al celular.",
        "Además, manda recordatorios con botones para confirmar, reprogramar o cancelar. Cuando hay seña, el turno se confirma al pagarla con Mercado Pago. Y si alguien cancela, la lista de espera ofrece el lugar al primero que lo quiere.",
      ],
    },
    {
      h2: "Cómo pasar de mensajes automáticos a turnos reservados",
      steps: [
        "Cargás tus servicios con precio y duración, y tu equipo con sus horarios. Con plantillas por rubro, en unos minutos.",
        "Conectás tu WhatsApp con el alta oficial de Meta, sin programas raros ni riesgo de bloqueo.",
        "El bot atiende, reserva y recuerda los turnos desde el primer mensaje.",
      ],
    },
  ],
  midCta: {
    h2: "¿Querés que el WhatsApp reserve turnos solo?",
    text: "Probá Responbot 14 días gratis, sin tarjeta. Cargás tus servicios y en minutos el bot empieza a responder.",
  },
  faq: [
    {
      q: "¿Tengo que dejar de usar los mensajes automáticos de WhatsApp Business?",
      a: "No hace falta. Sirven para avisos simples. Responbot se encarga de todo lo que implica un turno: consultar la agenda, reservar, recordar y cobrar la seña.",
    },
    {
      q: "¿Los mensajes automáticos reservan turnos?",
      a: "No. Responden con texto fijo. Para reservar hace falta ver la agenda y ofrecer horarios libres, y eso lo hace Responbot.",
    },
    {
      q: "¿El bot puede inventar precios u horarios?",
      a: "No. Cada precio y cada horario salen de tu lista de servicios y de tu agenda en ese momento.",
    },
    {
      q: "¿Qué pasa si un cliente quiere hablar con una persona?",
      a: "El bot lo deriva, la conversación queda marcada en el panel y te llega un aviso al celular para que respondas.",
    },
    {
      q: "¿Cuánto cuesta Responbot?",
      a: "El plan Básico cuesta US$19 por mes, el Pro US$39 y el Equipo US$79. La prueba dura 14 días, sin tarjeta.",
    },
  ],
  related: [
    { href: "/software-para-peluquerias", text: "Software para peluquerías con turnos por WhatsApp" },
    { href: "/chatbot-whatsapp-para-peluquerias-y-barberias", text: "Chatbot de WhatsApp para peluquerías y barberías" },
    { href: "/turnero-online-whatsapp", text: "Turnero online por WhatsApp" },
  ],
}
