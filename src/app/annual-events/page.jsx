import AnnualEventsPage from "@/components/annual-events/AnnualEventsPage";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { getAnnualEvents } from "@/data/annualEvents";

export const metadata = {
  title: "Annual Events Gallery | Flivv Developers",
  description:
    "Browse photographs and highlights from Flivv Developers' annual events, celebrations and memorable company gatherings.",
  openGraph: {
    title: "Annual Events Gallery | Flivv Developers",
    description:
      "A curated gallery of memorable moments from Flivv Developers' annual events.",
    url: "/annual-events",
    siteName: "Flivv Developers",
    type: "website",
  },
};

export default function AnnualEventsRoute() {
  const events = getAnnualEvents();

  return (
    <main>
      <Navigation />
      <AnnualEventsPage events={events} />
      <Footer />
    </main>
  );
}
