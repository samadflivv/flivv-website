// Central content + configuration for the Emerald County landing page.
// Source: Emerald County brochure v1.3. Edit values here; components only render them.

// ---------- IMAGES (replace any URL with your own link) ----------
// Placeholders below are generic stock images from picsum.photos, not project photos.
const ph = (seed, w = 1600, h = 1000) => `https://picsum.photos/seed/${seed}/${w}/${h}`

export const images = {
  hero: "https://flivv-web-cdn.s3.ap-south-1.amazonaws.com/Emerald%20Coounty/ec-hero.jpeg",
  overview: "https://flivv-web-cdn.s3.ap-south-1.amazonaws.com/Emerald%20Coounty/ec-front2.jpeg",
  layoutPlan: "/emeraldcounty/layout-plan.png",
}

// ---------- VIDEO (full-viewport section, replaces gallery for now) ----------
// src: video URL (mp4 recommended). mobileSrc: optional portrait/vertical cut used on phones.
// poster: optional image shown before the video loads. Leave src empty to hide the section in production.
export const video = {
  src: "https://flivv-web-cdn.s3.ap-south-1.amazonaws.com/Emerald%20Coounty/Emerald_County_final.mp4",
  mobileSrc: "https://flivv-web-cdn.s3.ap-south-1.amazonaws.com/Emerald%20Coounty/Emerald_County_final.mp4",
  poster: "",
  eyebrow: "",
  title: "",
}

// Any number of items works: the gallery keeps a fixed size and the thumbnail strip scrolls.
// `note` is the small caption under the title (optional).
export const gallery = [
  { src: "https://flivv-web-cdn.s3.ap-south-1.amazonaws.com/Emerald%20Coounty/EC-front1.jpg" },
  { src: "https://flivv-web-cdn.s3.ap-south-1.amazonaws.com/Emerald%20Coounty/f_0160.jpg" },
  { src: "" },
  { src: "" },
  { src: "" },
  { src: "" },
  { src: "" },
  { src: "" },
  { src: "" },
]

// ---------- PROJECT ----------
export const project = {
  name: "Emerald County",
  marketedBy: "Flivv Developers",
  place: "Thimmapur, Hyderabad",
  tagline: "Open plotted layout near the Hyderabad–Bengaluru Highway (NH-44)",
  intro: "Open plots on Mallapur Road in the Thimmapur–Kothur area.",
  // logoUrl is optional: paste the HMDA / TS RERA logo link (CDN) to show it in the hero badge.
  approvals: [
    { key: "HMDA", label: "HMDA approved layout", prefix: "LP No.", value: "1806/2023", logoUrl: "" },
    { key: "RERA", label: "TS RERA registered", prefix: "Reg. No.", value: "P02400007365", logoUrl: "" },
  ],
  finalLayoutRef: "009330/FLT/HMDA/2393/SMD/2024",
  disclaimer:
    "Site photographs have grass added digitally. Green-space images are illustrative views. Layout and pricing are subject to change; please confirm with the Flivv sales team.",
}

export const stats = [
  { value: 82, label: "Total plots" },
  { value: 5.2, decimals: 2, label: "Acres gross site area" },
  { value: 2.5, decimals: 1, suffix: " km", label: "from NH-44" },
]

export const pricing = { amount: "₹28,000", unit: "per sq yd" }

export const layoutFeatures = [
  {
    title: "Streets and landscape",
    text: "Concrete internal roads, tiled footpaths, avenue planting and Vastu-led planning.",
  },
  {
    title: "Utilities",
    text: "Underground electrical cabling, street lighting, a transformer, water tank and underground drainage.",
  },
]

// ---------- LOCATION (single place to edit) ----------
// The brochure gives a Google Maps pin of 17.182736, 78.282955. Replace `mapEmbedUrl`
// with the final "Share → Embed a map" src URL from Google Maps whenever it is ready.
export const location = {
  heading: "Nearby attractions & amenities",
  road: "Mallapur Road, Kothur",
  address: "Sy. No. 227/Part, Kothur, Ranga Reddy district",
  coordinates: "17.182736, 78.282955",
  mapEmbedUrl: "https://www.google.com/maps?q=17.182736,78.282955&z=14&output=embed",
  mapLinkUrl: "https://www.google.com/maps?q=17.182736,78.282955",
  keyDistances: [
    { value: "25 km", label: "from Aramghar" },
    { value: "16 km", label: "from RGIA" },
    { value: "2.5 km", label: "from NH-44" },
  ],
  groups: [
    {
      title: "Nearby attractions",
      items: [
        { name: "Kanha Shanti Vanam / Heartfulness Meditation Centre", distance: "9.5 km" },
        { name: "Statue of Equality", distance: "13.6 km" },
      ],
    },
    {
      title: "Education",
      items: [
        { name: "Vardhaman College of Engineering" },
        { name: "Sunshine High School, Kothur" },
        { name: "IMT Hyderabad Academic Block" },
        { name: "Symbiosis Hyderabad campus (SIBM)" },
      ],
    },
    {
      title: "Transport",
      items: [
        { name: "NH-44 / Hyderabad–Bengaluru Highway" },
        { name: "Nehru Outer Ring Road" },
        { name: "Timmapur Railway Station (TMX)" },
        { name: "Rajiv Gandhi International Airport" },
      ],
    },
    {
      title: "Healthcare and employment",
      items: [
        { name: "JIMS Hospital" },
        { name: "LV Prasad–NATCO Eye Centre" },
        { name: "NATCO Pharma, Kothur" },
      ],
    },
  ],
}

// ---------- HUBSPOT (exact values from the embed code) ----------
export const hubspot = {
  scriptSrc: "https://js-na2.hsforms.net/forms/embed/21626983.js",
  region: "na2",
  formId: "abad749c-5c2d-4406-9f39-3a641c1b25b0",
  portalId: "21626983",
}

// ---------- ABOUT FLIVV ----------
export const flivv = {
  heading: "One of the most trusted real-estate developers in Hyderabad.",
  stats: [
    { value: "11", label: "Projects" },
    { value: "450+", label: "Registrations" },
    { value: "650+", label: "Growing customers" },
    { value: "15+", label: "Years of legacy" },
    { value: "5+", label: "Years of real estate" },
    { value: "100%", label: "Satisfaction rate" },
  ],
  projects: [
    { name: "NS Homes", detail: "10 acres / 151 plots", place: "Meerkhanpet" },
    { name: "NS Homes 2", detail: "4 acres / 54 plots", place: "Meerkhanpet" },
    { name: "Rivendell Farms", detail: "15 acres / 109 farm plots", place: "Thimmajipet, Jadcherla" },
    { name: "Ideal Avenue", detail: "4 acres / 27 plots", place: "Kothur–Shadnagar Highway" },
    { name: "Gulmohar Villas", detail: "22 acres / 165 plots", place: "Shadnagar" },
    { name: "Gulmohar Homes", detail: "10 acres / 110 plots", place: "Shadnagar" },
    { name: "Airport Town", detail: "2 acres / 36 plots", place: "Kothur–Penjerla Road" },
    { name: "GM Garden", detail: "4,000 sq. yd. / 9+ plots", place: "Nanal Nagar" },
    { name: "Golden Park", detail: "70 acres / 41 plots", place: "Shadnagar / Farooqnagar" },
    { name: "Emerald County", detail: "5.20 acres / 82 plots", place: "Thimmapur", current: true },
    { name: "Airport Drive", detail: "40 acres / 70 plots", place: "" },
  ],
  office: "8-1-301, 302 & 303, West World, II Floor, B Block, Shaikpet, Hyderabad 500008",
}
