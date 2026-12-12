/** Landings por rubro (SEO). Textos en rioplatense; cada una apunta a una búsqueda concreta. */
export type Vertical = {
  slug: string
  /** Título de la pestaña y de Google (sin el nombre de marca, que lo agrega el layout). */
  seoTitle: string
  seoDescription: string
  /** Rubro en singular y plural, para los textos. */
  rubro: string
  h1: string
  lead: string
  /** Casos concretos del rubro: lo que el bot hace por ese negocio. */
  pains: { title: string; text: string }[]
  faq: { q: string; a: string }[]
}

export const verticals: Vertical[] = [
  {
    slug: "barberias",
    seoTitle: "Software para barberías con turnos por WhatsApp",
    seoDescription:
      "Tu barbería con turnos por WhatsApp: el bot responde, cotiza cortes y reserva en tu agenda, con recordatorios y señas. Probalo 14 días gratis.",
    rubro: "barbería",
    h1: "Turnos por WhatsApp para tu barbería, sin que pierdas ni un corte",
    lead: "Tu barbero está con la navaja en la mano y el teléfono suena. Responbot contesta por WhatsApp, cotiza el corte o la barba con precio fijo, ofrece horarios libres de verdad y anota el turno en la agenda de cada barbero.",
    pains: [
      { title: "Menos mensajes sin contestar", text: "Las consultas de la noche y las del medio del corte también se responden, al instante." },
      { title: "Cada barbero ve su agenda", text: "Los turnos se reparten entre el equipo y cada uno ve solo lo suyo." },
      { title: "Menos faltazos", text: "Recordatorios con botones para confirmar, reprogramar o cancelar, y señas con Mercado Pago." },
      { title: "Lista de espera automática", text: "Si alguien cancela, el horario se ofrece al primero que lo quiera." },
    ],
    faq: [
      { q: "¿Sirve para una barbería con varios barberos?", a: "Sí. Cargás a cada barbero con sus servicios y horarios, y el bot reparte los turnos según disponibilidad." },
      { q: "¿El bot cobra cortes con precio correcto?", a: "Sí. Los precios y duraciones salen de tu lista de servicios, nunca se inventan." },
      { q: "¿Puedo seguir usando mi WhatsApp de siempre?", a: "Sí. Podés conectar el número del negocio y seguir atendiendo desde la app de WhatsApp Business." },
    ],
  },
  {
    slug: "peluquerias",
    seoTitle: "Software para peluquerías con turnos por WhatsApp",
    seoDescription:
      "Agenda para tu peluquería con un bot de WhatsApp que reserva turnos, cotiza servicios y manda recordatorios. Prueba gratis de 14 días, sin tarjeta.",
    rubro: "peluquería",
    h1: "Tu peluquería con turnos por WhatsApp, con la agenda siempre al día",
    lead: "Color, brushing, corte: cada servicio tiene su duración y su precio. Responbot responde las consultas de tus clientas, reserva el turno en el horario que realmente está libre y lo deja en la agenda de la profesional que corresponda.",
    pains: [
      { title: "Turnos sin superposiciones", text: "El bot ve tu agenda real y no ofrece horarios ocupados, ni con tintura de dos horas." },
      { title: "Clientas que vuelven", text: "Invitaciones a volver cuando pasa el tiempo habitual de cada servicio." },
      { title: "Recordatorios que sirven", text: "Mensajes con botones antes del turno, para confirmar o reprogramar en un toque." },
      { title: "Números claros", text: "Ingresos del mes, inasistencias y los horarios que más te piden." },
    ],
    faq: [
      { q: "¿Puedo cargar los servicios con su duración?", a: "Sí. Cada servicio tiene precio y duración, y el bot los usa para ofrecer horarios que de verdad entran." },
      { q: "¿Y si la clienta quiere hablar con alguien?", a: "El bot la deriva y te avisa al celular para que respondas vos." },
      { q: "¿Cuánto tarda la puesta en marcha?", a: "Con las plantillas por rubro, unos minutos para cargar servicios y equipo." },
    ],
  },
  {
    slug: "estetica",
    seoTitle: "Software para centros de estética y uñas con turnos por WhatsApp",
    seoDescription:
      "Turnos por WhatsApp para tu centro de estética, uñas o depilación: el bot reserva, cotiza tratamientos y recuerda los turnos. 14 días gratis.",
    rubro: "centro de estética",
    h1: "Turnos por WhatsApp para tu centro de estética o de uñas",
    lead: "Depilación, manicura, faciales: cada tratamiento tiene su tiempo y sus cuidados. Responbot atiende a tus clientas por WhatsApp, cotiza cada tratamiento y reserva el turno con la profesional adecuada.",
    pains: [
      { title: "Tratamientos con su tiempo real", text: "El bot respeta la duración de cada tratamiento antes de ofrecer un horario." },
      { title: "Señas para reservar", text: "Con Mercado Pago, el turno se confirma cuando la clienta paga la seña." },
      { title: "Lista de espera", text: "Si cancelan, el lugar se ofrece al primero de la lista." },
      { title: "Clientas que vuelven", text: "Invitaciones a volver y pedido de reseñas en Google, automáticos." },
    ],
    faq: [
      { q: "¿Sirve para uñas y depilación?", a: "Sí. Cargás tus servicios y profesionales, y el bot los ofrece con precio y duración." },
      { q: "¿Se puede pedir seña?", a: "Sí, con Mercado Pago. El turno queda confirmado cuando se paga." },
      { q: "¿Qué pasa con los datos de mis clientas?", a: "Se guardan solo lo necesario para atender los turnos. Lo explicamos en la política de privacidad." },
    ],
  },
]

export function getVertical(slug: string): Vertical | undefined {
  return verticals.find((v) => v.slug === slug)
}
