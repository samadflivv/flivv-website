import { notFound } from "next/navigation";
import AnnualEventGalleryPage from "@/components/annual-events/AnnualEventGalleryPage";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import annualEvents, {
  formatAnnualEventDate,
  getAnnualEventBySlug,
  getAnnualEventImageCount,
  getAnnualEvents,
} from "@/data/annualEvents";

export function generateStaticParams() {
  return annualEvents.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = getAnnualEventBySlug(slug);

  if (!event) {
    return {
      title: "Annual Event Not Found | Flivv Developers",
    };
  }

  const date = formatAnnualEventDate(event.date);
  const photoCount = getAnnualEventImageCount(event);

  return {
    title: `${event.title} Gallery | Flivv Developers`,
    description: `${event.description} ${date ? `Held on ${date}` : ""}${
      event.location ? ` in ${event.location}` : ""
    }. Browse ${photoCount} event photographs.`,
    openGraph: {
      title: `${event.title} Gallery | Flivv Developers`,
      description: event.description,
      url: `/annual-events/${event.slug}`,
      siteName: "Flivv Developers",
      images: [
        {
          url: event.coverImage,
          alt: event.coverAlt || event.title,
        },
      ],
      type: "article",
    },
  };
}

export default async function AnnualEventRoute({ params }) {
  const { slug } = await params;
  const event = getAnnualEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return (
    <main>
      <Navigation />
      <AnnualEventGalleryPage event={event} events={getAnnualEvents()} />
      <Footer />
    </main>
  );
}
