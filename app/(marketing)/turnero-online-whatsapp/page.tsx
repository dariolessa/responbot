import { LandingPage } from "@/components/marketing/landing-page"
import { turneroOnlineWhatsapp } from "@/lib/marketing/content/turnero-online-whatsapp"
import { landingMetadata } from "@/lib/marketing/landings"

export const metadata = landingMetadata(turneroOnlineWhatsapp)

export default function Page() {
  return <LandingPage content={turneroOnlineWhatsapp} />
}
