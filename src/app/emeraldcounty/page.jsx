import Footer from "@/components/Footer"
import Navigation from "@/components/Navigation"
import EmeraldCountyPage from "@/components/emeraldcounty/EmeraldCountyPage"

export const metadata = {
  title: "Emerald County – Open Plots near NH-44, Thimmapur, Hyderabad | Flivv Developers",
  description:
    "Emerald County: open plotted layout on Mallapur Road, Thimmapur–Kothur, near the Hyderabad–Bengaluru Highway (NH-44). Marketed by Flivv Developers.",
}

export default function Page() {
  return (
    <div>
      <Navigation />
      <EmeraldCountyPage />
      <Footer />
    </div>
  )
}
