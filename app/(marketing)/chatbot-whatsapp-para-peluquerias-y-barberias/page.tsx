import { LandingPage } from "@/components/marketing/landing-page"
import { chatbotPeluqueriasBarberias } from "@/lib/marketing/content/chatbot-whatsapp-peluquerias-barberias"
import { landingMetadata } from "@/lib/marketing/landings"

export const metadata = landingMetadata(chatbotPeluqueriasBarberias)

export default function Page() {
  return <LandingPage content={chatbotPeluqueriasBarberias} />
}
