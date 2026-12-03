// import Aboutsection from "@/components/Aboutsection";
// import AnnouncementStrip from "@/components/AnnouncementStrip";
// import CTAHome from "@/components/CTAHome";
// import Exclusiveprojects from "@/components/Exclusiveprojects";
// import FaqSection from "@/components/FaqSection";
// import FlivvConnectBanner from "@/components/FlivvConnectBanner";
// import Footer from "@/components/Footer";
// import FourthSection from "@/components/FourthSection";
// import Herosection from "@/components/Herosection";
// import Navigation from "@/components/Navigation";
// import ProjectAccordion from "@/components/ProjectAccordion";
// import StatisticsSection from "@/components/StatisticsSection";

// export default function Home() {
//   return (
//     <main>
//       {/* <AnnouncementStrip /> */}
//       <Navigation />
//       <Herosection />
//       <Aboutsection/>
//       <Exclusiveprojects/>
//       <FourthSection/>
//       <StatisticsSection/>
//       <CTAHome/>
//       <FaqSection/>
//       <Footer/>
//     </main>
//   );
// }  



import Aboutsection from "@/components/Aboutsection";
import AnnouncementStrip from "@/components/AnnouncementStrip";
import CTAHome from "@/components/CTAHome";
import Exclusiveprojects from "@/components/Exclusiveprojects";
import FaqSection from "@/components/FaqSection";
import FlivvConnectBanner from "@/components/FlivvConnectBanner";
import Footer from "@/components/Footer";
import FourthSection from "@/components/FourthSection";
import Herosection from "@/components/Herosection";
import Navigation from "@/components/Navigation";
import ProjectAccordion from "@/components/ProjectAccordion";
import StatisticsSection from "@/components/StatisticsSection";

async function getStats() {
  try {
    const res = await fetch(
      `${process.env.CMS_URL}/api/stats?sort=order&limit=6&depth=0`,
      { next: { revalidate: 300 } } // refresh every 5 minutes
    );
    if (!res.ok) throw new Error(`CMS responded with ${res.status}`);

    const { docs } = await res.json();
    return docs.map(({ value, label }) => ({ value, label }));
  } catch (err) {
    console.error("Failed to load stats from CMS:", err);
    return null; // the component falls back to its built-in data
  }
}

export default async function Home() {
  const stats = await getStats();

  return (
    <main>
      <AnnouncementStrip />
      <Navigation />
      <Herosection />
      <Aboutsection />
      <Exclusiveprojects />
      <FourthSection />
      <StatisticsSection stats={stats ?? undefined} />
      <CTAHome />
      <FaqSection />
      <Footer />
    </main>
  );
}