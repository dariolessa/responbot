import { Text } from "react-email"

import { brand } from "@/lib/brand"

import { EmailLayout, styles } from "./layout"
import { renderEmail } from "./render"

/* Aviso interno al dueño de la plataforma (SIGNUP_NOTIFY_EMAIL): registros, altas, bajas y conexiones. */

export type InternalAlertInput = {
  title: string
  lines: string[]
  url?: string
}

export function InternalAlertEmail({ title, lines, url }: InternalAlertInput) {
  return (
    <EmailLayout
      preview={`${brand.name}: ${title}`}
      title={title}
      button={url ? { label: "Ver en el panel de admin", url } : undefined}
    >
      {lines.map((line, i) => (
        <Text key={i} style={i === lines.length - 1 ? { ...styles.item, marginBottom: "20px" } : styles.item}>
          {line}
        </Text>
      ))}
    </EmailLayout>
  )
}

export function internalAlertEmail(input: InternalAlertInput) {
  return renderEmail(`${brand.name}: ${input.title}`, <InternalAlertEmail {...input} />)
}
