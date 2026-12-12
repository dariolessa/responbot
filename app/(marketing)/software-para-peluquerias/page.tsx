import { LandingPage } from "@/components/marketing/landing-page"
import { softwarePeluquerias } from "@/lib/marketing/content/software-para-peluquerias"
import { landingMetadata } from "@/lib/marketing/landings"

export const metadata = landingMetadata(softwarePeluquerias)

export default function Page() {
  return <LandingPage content={softwarePeluquerias} />
}
