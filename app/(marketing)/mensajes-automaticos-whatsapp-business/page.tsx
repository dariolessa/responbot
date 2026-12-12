import { ArticlePage } from "@/components/marketing/article-page"
import { mensajesAutomaticos } from "@/lib/marketing/content/mensajes-automaticos-whatsapp-business"
import { landingMetadata } from "@/lib/marketing/landings"

export const metadata = landingMetadata(mensajesAutomaticos)

export default function Page() {
  return <ArticlePage content={mensajesAutomaticos} />
}
