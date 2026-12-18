'use client'

import EmeraldHero from "./EmeraldHero"
import EmeraldOverview from "./EmeraldOverview"
import EmeraldVideo from "./EmeraldVideo"
// import EmeraldGallery from "./EmeraldGallery" // hidden temporarily
import EmeraldLocation from "./EmeraldLocation"
import EmeraldLayout from "./EmeraldLayout"
import EmeraldEnquiry from "./EmeraldEnquiry"
import EmeraldAboutFlivv from "./EmeraldAboutFlivv"

export default function EmeraldCountyPage() {
  return (
    <main className="overflow-x-clip">
      <EmeraldHero />
      <EmeraldOverview />
      <EmeraldVideo />
      {/* <EmeraldGallery /> */}
      <EmeraldLocation />
      <EmeraldLayout />
      <EmeraldEnquiry />
      {/* <EmeraldAboutFlivv /> */}
    </main>
  )
}
