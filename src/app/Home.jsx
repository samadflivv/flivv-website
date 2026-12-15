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
  const cmsUrl = process.env.CMS_URL;

  if (!cmsUrl) {
    console.error("CMS_URL is not set. Using fallback stats.");
    return null;
  }

  try {
    const res = await fetch(
      `${cmsUrl}/api/stats?sort=order&limit=10&depth=0`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      }
    );

    if (!res.ok) {
      console.error(`CMS responded with ${res.status}`);
      return null;
    }

    const data = await res.json();
    if (!Array.isArray(data.docs)) return null;

    return data.docs.map(({ value, label }) => ({ value, label }));
  } catch (err) {
    console.error("Failed to load stats from CMS:", err?.message ?? err);
    return null;
  }
}

export default async function Home() {
  const stats = await getStats();

  return (
    <main>
      {/* <AnnouncementStrip /> */}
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