// data/annualEvents.js
//
// Add a new annual event by appending one object to the `annualEvents` array.
// The listing page, the hero and each /annual-events/[slug] gallery render
// automatically from this data, so no component changes are required.
//
// Each gallery image entry may be either:
//   - a short image slug, e.g. "6f7a0485", which resolves to
//     /events/<assetFolder>/<assetFolder>-<slug>.webp (+ "-thumb.webp"), or
//   - a full object { slug, src, thumb, alt, aspect } for complete control.
//
// `assetFolder` is the folder under /public/events that holds this event's
// optimised photographs, so an event slug can change without renaming files.

const eventBase = "/events";

function buildGallery(assetFolder, entries, altPrefix) {
  return entries.map((entry, index) => {
    const detailed = typeof entry === "object" && entry !== null;
    const slug = detailed ? entry.slug : entry;
    const fileBase = `${eventBase}/${assetFolder}/${assetFolder}-${slug}`;

    return {
      id: `${assetFolder}-${slug}`,
      src: (detailed && entry.src) || `${fileBase}.webp`,
      thumb: (detailed && entry.thumb) || `${fileBase}-thumb.webp`,
      alt: (detailed && entry.alt) || `${altPrefix} – photograph ${index + 1}`,
      aspect: (detailed && entry.aspect) || "wide",
    };
  });
}

/* ======= TRIDENT – LANDOWNERS FELICITATION 2025 ======= */

const tridentGallerySlugs = [
  "6f7a0485", "6f7a0505", "6f7a0548", "6f7a0566", "6f7a0577", "6f7a0586", "6f7a0601", "6f7a0657",
  "6f7a0667", "6f7a0699", "6f7a0716", "6f7a0733", "6f7a0736", "6f7a0740", "6f7a0744", "6f7a0755",
  "6f7a0790", "6f7a0814", "6f7a0869", "6f7a0886", "6f7a1009", "6f7a1024", "6f7a1034", "6f7a1097",
  "6f7a1175", "6f7a1218", "6f7a1238", "6f7a1332", "ak2i0188", "ak2i0194", "ak2i0198", "ak2i0200",
  "ak2i0951", "ak2i0958", "ak2i0982", "ak2i1042", "dsc00359", "dsc00436", "dsc00438", "dsc00441",
  "dsc00460", "dsc00481", "dsc00531", "dsc00532", "dsc00542", "dsc00567", "dsc00612", "dsc00623",
  "dsc00641", "dsc00663", "dsc00694", "dsc00723", "dsc00754", "dsc00769", "dsc00771", "dsc00809",
  "dsc00814", "dsc00836", "dsc00847", "dsc00869", "dsc00885", "dsc00907", "dsc00931", "dsc00937",
  "dsc00943", "dsc00951", "dsc00957", "dsc00998",
];

const tridentHeroImages = [
  {
    src: `${eventBase}/trident/trident-6f7a0485.webp`,
    thumb: `${eventBase}/trident/trident-6f7a0485-thumb.webp`,
    alt: "Managing Director addressing the annual meet at Trident, Hyderabad",
  },
  {
    src: `${eventBase}/trident/trident-6f7a0814.webp`,
    thumb: `${eventBase}/trident/trident-6f7a0814-thumb.webp`,
    alt: "Guests and landowners gathered for the felicitation evening",
  },
  {
    src: `${eventBase}/trident/trident-6f7a1009.webp`,
    thumb: `${eventBase}/trident/trident-6f7a1009-thumb.webp`,
    alt: "Team members celebrating during the landowners felicitation",
  },
];

/* ======= WESTIN – EMPLOYEE RECOGNITION AWARDS 2023 ======= */

const westinGallerySlugs = [
  "hyderabad2023-7404", "hyderabad2023-7417", "hyderabad2023-7421", "hyderabad2023-7425",
  "hyderabad2023-7427", "hyderabad2023-7451", "hyderabad2023-7455", "hyderabad2023-7461",
  "hyderabad2023-7465", "hyderabad2023-7467", "hyderabad2023-7479", "hyderabad2023-7488",
  "hyderabad2023-7490", "hyderabad2023-7504", "hyderabad2023-7526", "hyderabad2023-7534",
  "hyderabad2023-7558", "hyderabad2023-7562", "hyderabad2023-7568", "hyderabad2023-7572",
  "hyderabad2023-7612", "hyderabad2023-7624",
  {
    slug: "hyderabad2023-7646",
    aspect: "portrait",
    alt: "Award handover at the Employee Recognition Awards 2023",
  },
];

const westinHeroImages = [
  {
    src: `${eventBase}/westin/westin-hyderabad2023-7404.webp`,
    thumb: `${eventBase}/westin/westin-hyderabad2023-7404-thumb.webp`,
    alt: "Managing Director addressing the team at the Employee Recognition Awards 2023",
  },
  {
    src: `${eventBase}/westin/westin-hyderabad2023-7504.webp`,
    thumb: `${eventBase}/westin/westin-hyderabad2023-7504-thumb.webp`,
    alt: "Team members at the Employee Recognition Awards 2023 in Westin, Hyderabad",
  },
  {
    src: `${eventBase}/westin/westin-hyderabad2023-7646.webp`,
    thumb: `${eventBase}/westin/westin-hyderabad2023-7646-thumb.webp`,
    alt: "Recognising a team member at the Employee Recognition Awards 2023",
  },
];

/* ======= EVENTS ======= */

const annualEvents = [
  {
    id: "landowners-felicitation-2025",
    slug: "landowners-felicitation-2025",
    title: "Landowners Felicitation 2025",
    year: 2025,
    location: "Trident, Hyderabad",
    description: "An evening of recognition, milestones and celebration with our landowners, partners and team.",
    introduction:
      "Highlights from the Landowners Felicitation and annual meet at Trident, Hyderabad — a celebration of the people who build Flivv with us.",
    featured: true,
    assetFolder: "trident",
    coverImage: `${eventBase}/trident/trident-6f7a0814.webp`,
    coverThumb: `${eventBase}/trident/trident-6f7a0814-thumb.webp`,
    coverAlt: "Guests and landowners at the Landowners Felicitation 2025, Trident, Hyderabad",
    heroBackground: `${eventBase}/trident/trident-hero-bg.webp`,
    heroImages: tridentHeroImages,
    images: buildGallery("trident", tridentGallerySlugs, "Landowners Felicitation 2025 at Trident, Hyderabad"),
  },
  {
    id: "employee-recognition-awards-2023",
    slug: "employee-recognition-awards-2023",
    title: "Employee Recognition Awards 2023",
    year: 2023,
    location: "Westin, Hyderabad",
    description: "Celebrating the milestones, service and standout contributions of the Flivv Developers team.",
    introduction:
      "Moments from the Employee Recognition and Appreciation Awards at Westin, Hyderabad — honouring the team behind every Flivv milestone.",
    assetFolder: "westin",
    coverImage: `${eventBase}/westin/westin-hyderabad2023-7504.webp`,
    coverThumb: `${eventBase}/westin/westin-hyderabad2023-7504-thumb.webp`,
    coverAlt: "Team gathered for the Employee Recognition Awards 2023, Westin, Hyderabad",
    heroBackground: `${eventBase}/westin/westin-hero-bg.webp`,
    heroImages: westinHeroImages,
    images: buildGallery("westin", westinGallerySlugs, "Employee Recognition Awards 2023 at Westin, Hyderabad"),
  },
];

export function getAnnualEvents() {
  return [...annualEvents].sort((a, b) => b.year - a.year);
}

export function getAnnualEventBySlug(slug) {
  return annualEvents.find((event) => event.slug === slug);
}

export function getAnnualEventImageCount(event) {
  return Array.isArray(event?.images) ? event.images.length : 0;
}

export function getAnnualEventHeroImages(event) {
  if (Array.isArray(event?.heroImages) && event.heroImages.length > 0) return event.heroImages;

  return [
    {
      src: event?.coverImage,
      thumb: event?.coverThumb || event?.coverImage,
      alt: event?.coverAlt || event?.title || "Flivv Developers event photograph",
    },
  ].filter((image) => image.src);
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
