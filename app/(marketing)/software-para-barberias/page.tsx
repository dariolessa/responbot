import { LandingPage } from "@/components/marketing/landing-page"
import { softwareBarberias } from "@/lib/marketing/content/software-para-barberias"
import { landingMetadata } from "@/lib/marketing/landings"

export const metadata = landingMetadata(softwareBarberias)

export default function Page() {
  return <LandingPage content={softwareBarberias} />
}
