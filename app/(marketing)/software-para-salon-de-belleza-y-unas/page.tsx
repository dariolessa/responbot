import { LandingPage } from "@/components/marketing/landing-page"
import { softwareSalonBelleza } from "@/lib/marketing/content/software-para-salon-de-belleza-y-unas"
import { landingMetadata } from "@/lib/marketing/landings"

export const metadata = landingMetadata(softwareSalonBelleza)

export default function Page() {
  return <LandingPage content={softwareSalonBelleza} />
}
