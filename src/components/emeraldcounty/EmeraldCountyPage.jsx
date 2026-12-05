'use client'

import EmeraldHero from "./EmeraldHero"
import EmeraldOverview from "./EmeraldOverview"
import EmeraldGallery from "./EmeraldGallery"
import EmeraldLocation from "./EmeraldLocation"
import EmeraldPlots from "./EmeraldPlots"
import EmeraldEnquiry from "./EmeraldEnquiry"
import EmeraldAboutFlivv from "./EmeraldAboutFlivv"

export default function EmeraldCountyPage() {
  return (
    <main className="overflow-x-clip">
      <EmeraldHero />
      <EmeraldOverview />
      <EmeraldGallery />
      <EmeraldLocation />
      <EmeraldPlots />
      <EmeraldEnquiry />
      <EmeraldAboutFlivv />
    </main>
  )
}
