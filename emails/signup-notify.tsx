import { Text } from "react-email"

import { brand } from "@/lib/brand"

import { EmailLayout, styles } from "./layout"
import { renderEmail } from "./render"

/* Aviso interno: alguien creó una cuenta nueva (SIGNUP_NOTIFY_EMAIL). */

export function SignupNotifyEmail({ name, userEmail, url }: { name: string | null; userEmail: string; url: string }) {
  return (
    <EmailLayout
      preview={`Nuevo registro en ${brand.name}: ${userEmail}`}
      title="Se registró alguien nuevo"
      button={{ label: "Ver en el panel de admin", url }}
    >
      <Text style={styles.item}>Nombre: {name ?? "(sin nombre)"}</Text>
      <Text style={{ ...styles.item, marginBottom: "20px" }}>Email: {userEmail}</Text>
      <Text style={styles.paragraph}>Este aviso sale cada vez que se crea una cuenta nueva.</Text>
    </EmailLayout>
  )
}

export function signupNotifyEmail(props: { name: string | null; userEmail: string; url: string }) {
  return renderEmail(`Nuevo registro en ${brand.name}: ${props.userEmail}`, <SignupNotifyEmail {...props} />)
}
