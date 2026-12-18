// data/annualEvents.js
//
// Add a new annual event by appending one object to this array. The listing
// page and each /annual-events/[slug] gallery render automatically from this
// data, so no component changes are required.

const cdnBase = "https://picsum.photos/seed";

const annualEvents = [
  {
    id: "annual-event-2025",
    slug: "annual-event-2025",
    title: "Annual Event 2025",
    year: 2025,
    date: "2025-12-15",
    location: "Hyderabad",
    description: "A collection of memorable moments from our annual celebration.",
    introduction:
      "An editorial selection of photographs capturing the people, conversations and celebrations that shaped our 2025 annual event.",
    coverImage: `${cdnBase}/flivv-annual-event-2025-cover/1600/1000`,
    coverAlt: "Guests celebrating at Flivv Developers Annual Event 2025",
    images: [
      {
        id: "annual-event-2025-01",
        src: `${cdnBase}/flivv-annual-event-2025-01/1400/1000`,
        alt: "Welcome moments from Annual Event 2025",
        aspect: "wide",
      },
      {
        id: "annual-event-2025-02",
        src: `${cdnBase}/flivv-annual-event-2025-02/1000/1400`,
        alt: "Guest interaction during Annual Event 2025",
        aspect: "portrait",
      },
      {
        id: "annual-event-2025-03",
        src: `${cdnBase}/flivv-annual-event-2025-03/1200/1200`,
        alt: "Team celebration at Annual Event 2025",
        aspect: "square",
      },
      {
        id: "annual-event-2025-04",
        src: `${cdnBase}/flivv-annual-event-2025-04/1000/1300`,
        alt: "Annual Event 2025 candid photograph",
        aspect: "portrait",
      },
      {
        id: "annual-event-2025-05",
        src: `${cdnBase}/flivv-annual-event-2025-05/1500/1000`,
        alt: "Stage highlights from Annual Event 2025",
        aspect: "wide",
      },
      {
        id: "annual-event-2025-06",
        src: `${cdnBase}/flivv-annual-event-2025-06/1200/1400`,
        alt: "Closing celebration at Annual Event 2025",
        aspect: "tall",
      },
    ],
  },
  {
    id: "annual-event-2026",
    slug: "annual-event-2026",
    title: "Annual Event 2026",
    year: 2026,
    date: "2026-12-15",
    location: "Hyderabad",
    description: "Highlights and memorable moments from our annual gathering.",
    introduction:
      "A visual story of the 2026 gathering, featuring the energy, appreciation and shared milestones of the Flivv Developers community.",
    coverImage: `${cdnBase}/flivv-annual-event-2026-cover/1600/1000`,
    coverAlt: "Flivv Developers Annual Event 2026 gathering",
    featured: true,
    images: [
      {
        id: "annual-event-2026-01",
        src: `${cdnBase}/flivv-annual-event-2026-01/1500/1000`,
        alt: "Annual Event 2026 venue and guests",
        aspect: "wide",
      },
      {
        id: "annual-event-2026-02",
        src: `${cdnBase}/flivv-annual-event-2026-02/1000/1350`,
        alt: "Guests arriving for Annual Event 2026",
        aspect: "portrait",
      },
      {
        id: "annual-event-2026-03",
        src: `${cdnBase}/flivv-annual-event-2026-03/1200/1200`,
        alt: "Flivv Developers team moment at Annual Event 2026",
        aspect: "square",
      },
      {
        id: "annual-event-2026-04",
        src: `${cdnBase}/flivv-annual-event-2026-04/1000/1400`,
        alt: "Annual Event 2026 candid celebration",
        aspect: "tall",
      },
      {
        id: "annual-event-2026-05",
        src: `${cdnBase}/flivv-annual-event-2026-05/1500/950`,
        alt: "Stage and audience highlights from Annual Event 2026",
        aspect: "wide",
      },
      {
        id: "annual-event-2026-06",
        src: `${cdnBase}/flivv-annual-event-2026-06/1100/1400`,
        alt: "Closing moments from Annual Event 2026",
        aspect: "portrait",
      },
    ],
  },
];

export function getAnnualEvents() {
  return [...annualEvents].sort((a, b) => {
    const yearSort = b.year - a.year;
    if (yearSort !== 0) return yearSort;

    return new Date(`${b.date}T00:00:00`).getTime() - new Date(`${a.date}T00:00:00`).getTime();
  });
}

export function getAnnualEventBySlug(slug) {
  return annualEvents.find((event) => event.slug === slug);
}

export function getAnnualEventYears(events = annualEvents) {
  return [...new Set(events.map((event) => event.year))].sort((a, b) => b - a);
}

export function getAnnualEventImageCount(event) {
  return Array.isArray(event?.images) ? event.images.length : 0;
}

export function formatAnnualEventDate(date) {
  if (!date) return "";

  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(`${date}T00:00:00`));
  } catch {
    return date;
  }
}

export default annualEvents;
