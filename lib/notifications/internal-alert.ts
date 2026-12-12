import "server-only"

import { internalAlertEmail, type InternalAlertInput } from "@/emails/internal-alert"
import { env } from "@/lib/env"
import { sendEmail } from "@/lib/integrations/resend/client"

/**
 * Avisa al dueño de la plataforma por correo (SIGNUP_NOTIFY_EMAIL). Si la
 * variable no está, no hace nada. Nunca tira error: un aviso que falla no
 * debe cortar el registro, el pago ni la conexión de WhatsApp.
 */
export async function avisarAlDueno(input: InternalAlertInput): Promise<void> {
  if (!env.SIGNUP_NOTIFY_EMAIL) return
  try {
    const email = await internalAlertEmail(input)
    await sendEmail({ to: env.SIGNUP_NOTIFY_EMAIL, ...email })
  } catch (error) {
    console.error("[avisos internos] no se pudo mandar", input.title, error)
  }
}
