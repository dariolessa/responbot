import type { LandingContent } from "@/lib/marketing/landings"

export const turneroOnlineWhatsapp: LandingContent = {
  path: "/turnero-online-whatsapp",
  seoTitle: "Turnero online por WhatsApp para tu negocio",
  description:
    "Un turnero online que vive en WhatsApp: tus clientes ven horarios libres y reservan solos, y vos lo ves en la agenda. Probalo 14 días gratis, sin tarjeta.",
  keyword: "Turnero online",
  h1: "Turnero online por WhatsApp: tus clientes reservan solos",
  lead: "Un sistema de turnos online que funciona donde ya están tus clientes. Responbot responde, muestra los horarios libres de tu agenda y reserva el turno, sin que tengas que tomar cada pedido a mano.",
  problem: {
    h2: "Por qué un turnero tiene que estar en WhatsApp",
    paragraphs: [
      "Tus clientes no bajan una aplicación para sacar un turno. Escriben por WhatsApp, y ahí contestan. Un turnero que obliga a crear una cuenta o a llenar cinco formularios termina con un cliente que se va a buscar otro lugar.",
      "Pero un turnero también tiene que ser serio: no puede ofrecer horarios que ya están ocupados, ni confirmar un turno que nadie va a atender. Por eso necesita ver la agenda real del negocio en cada mensaje, no una copia de hace una hora.",
      "Responbot funciona así. El cliente escribe como lo haría con cualquier persona, el bot responde con horarios libres de verdad y deja el turno en la agenda. Vos solo mirás el panel.",
    ],
  },
  steps: [
    {
      title: "Cargás tu agenda",
      text: "Servicios con precio y duración, profesionales y horarios de atención. Con plantillas por rubro, en minutos.",
    },
    {
      title: "Conectás el WhatsApp del negocio",
      text: "Con el alta oficial de Meta, sin programas raros ni riesgo de bloqueo.",
    },
    {
      title: "Tus clientes reservan solos",
      text: "El bot ofrece horarios libres, reserva y manda recordatorios con botones para confirmar o reprogramar.",
    },
  ],
  chat: {
    h2: "Un turno reservado en menos de un minuto",
    text: "Así se ve una reserva real. El cliente pregunta por un servicio, elige un horario y recibe la confirmación. Ningún turno queda sin registrar, y lo ves en la agenda apenas se confirma. Los precios del ejemplo son de muestra.",
    businessName: "Depilación Sur",
    bubbles: [
      { from: "client", text: "Hola, tienen turno para depilación de piernas esta semana?", time: "10:05" },
      {
        from: "bot",
        text: "¡Hola Camila! La depilación de piernas sale $ 1.100 y dura 40 minutos. El viernes tengo con Sofía a las 10:00 o a las 15:30. ¿Cuál te sirve?",
        time: "10:05",
      },
      { from: "client", text: "15:30", time: "10:06" },
      {
        from: "bot",
        text: "¡Listo! Te reservé la depilación de piernas con Sofía el viernes a las 15:30. Te aviso el día antes para que puedas confirmar o reprogramar.",
        time: "10:06",
      },
    ],
  },
  agenda: {
    h2: "La agenda que ve el bot es la tuya",
    text: "Cada reserva cae en la agenda al instante, con su profesional, su servicio y su duración. Podés ver el día, la semana o una lista, mover turnos, cargar bloqueos y marcar quién vino, incluso desde el celular.",
  },
  benefits: {
    h2: "Lo que resuelve un turnero por WhatsApp",
    items: [
      {
        title: "Sin turnos dobles",
        text: "El bot solo ofrece horarios libres de tu agenda, en el momento en que se consulta.",
      },
      {
        title: "Reservas a cualquier hora",
        text: "Responde las 24 horas, también a la noche, cuando la mayoría de las personas busca turno.",
      },
      {
        title: "Recordatorios con botones",
        text: "Confirmar, reprogramar o cancelar con un toque. Menos turnos que se pierden sin aviso.",
      },
      {
        title: "Señas con Mercado Pago",
        text: "El turno se confirma cuando el cliente paga la seña, y el dinero va a tu cuenta.",
      },
      {
        title: "Lista de espera",
        text: "Si alguien cancela, el horario se ofrece automáticamente al primero que lo quiere.",
      },
      {
        title: "Resumen del día",
        text: "Cada mañana a las 8 te llega por WhatsApp cómo viene la jornada.",
      },
    ],
  },
  midCta: {
    h2: "Empezá a recibir reservas por WhatsApp hoy",
    text: "Probá 14 días gratis, sin tarjeta. Cargás tu agenda y el bot empieza a atender desde el primer día.",
  },
  pricing: {
    h2: "Precios simples",
    text: "Planes mensuales en dólares. Empezás con la prueba gratis y elegís cuando veas resultados.",
  },
  faq: [
    {
      q: "¿Mis clientes tienen que instalar algo?",
      a: "No. Escriben por WhatsApp, como a cualquier contacto. No crean cuenta ni bajan aplicaciones.",
    },
    {
      q: "¿Cómo evito que se reserven horarios ocupados?",
      a: "El bot consulta la agenda en cada mensaje y solo ofrece horarios libres. Un turno nuevo no puede pisar otro.",
    },
    {
      q: "¿Qué pasa si el cliente pregunta algo que el bot no sabe?",
      a: "Lo deriva a una persona del equipo y te avisa al celular. La conversación queda marcada en el panel.",
    },
    {
      q: "¿Puedo ver y mover las reservas desde el celular?",
      a: "Sí. Desde el celular podés mirar la agenda, mover turnos y marcar quién vino.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "El plan Básico cuesta US$19 por mes, el Pro US$39 y el Equipo US$79. La prueba dura 14 días, sin tarjeta.",
    },
  ],
  related: [
    { href: "/software-para-peluquerias", text: "Software para peluquerías con turnos por WhatsApp" },
    { href: "/chatbot-whatsapp-para-peluquerias-y-barberias", text: "Chatbot de WhatsApp para peluquerías y barberías" },
    { href: "/software-para-salon-de-belleza-y-unas", text: "Software para salón de belleza y uñas" },
  ],
}
