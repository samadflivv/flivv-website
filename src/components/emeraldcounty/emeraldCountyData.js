// Central content + configuration for the Emerald County landing page.
// Source: Emerald County brochure v1.3. Edit values here; components only render them.

// ---------- IMAGES (replace any URL with your own link) ----------
// Placeholders below are generic stock images from picsum.photos, not project photos.
const ph = (seed, w = 1600, h = 1000) => `https://picsum.photos/seed/${seed}/${w}/${h}`

export const images = {
  hero: ph("emerald-hero", 2000, 1200),
  overview: ph("emerald-overview", 1200, 1500),
  layoutPlan: ph("emerald-layout-plan", 1000, 1600), // brochure page 4 – layout master plan
  landscapeVisual: ph("emerald-landscape", 1600, 1000), // brochure page 5 – landscaping visualization
  locationMap: ph("emerald-location-map", 1600, 1100), // optional illustrated location map
}

export const gallery = {
  sitePhotographs: {
    label: "Site photographs",
    note: "Grass added digitally",
    items: [
      { title: "Emerald County entrance", src: ph("emerald-entrance") },
      { title: "Plots along the internal road", src: ph("emerald-road") },
    ],
  },
  greenSpaces: {
    label: "On-site green spaces",
    note: "Illustrative views",
    items: [
      { title: "Landscaped water feature", src: ph("emerald-water") },
      { title: "Gazebo and cycling path", src: ph("emerald-gazebo") },
      { title: "Volleyball court", src: ph("emerald-volleyball") },
      { title: "Children’s play area", src: ph("emerald-play") },
    ],
  },
}

// ---------- PROJECT ----------
export const project = {
  name: "Emerald County",
  marketedBy: "Flivv Developers",
  place: "Thimmapur, Hyderabad",
  tagline: "Open plotted layout near the Hyderabad–Bengaluru Highway (NH-44)",
  intro: "Open plots on Mallapur Road in the Thimmapur–Kothur area.",
  approvals: [
    { label: "HMDA LP No.", value: "1806/2023" },
    { label: "TS RERA", value: "P02400007365" },
  ],
  finalLayoutRef: "009330/FLT/HMDA/2393/SMD/2024",
  disclaimer:
    "Site photographs have grass added digitally. Green-space images are illustrative views. Layout, availability and pricing are subject to change; please confirm with the Flivv sales team.",
}

export const stats = [
  { value: 82, label: "Total plots" },
  { value: 54, label: "Sold out" },
  { value: 28, label: "Available plots" },
  { value: 5.2, decimals: 2, label: "Acres gross site area" },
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

// ---------- PLOT SCHEDULE (28 available plots) ----------
// [plotNo, areaSqYd, facing, dimensions]
export const availablePlots = [
  [10, 153, "West", "34 x 40.6"],
  [11, 233, "N/West", "54.3 x 38.5"],
  [12, 295, "S/West", "70 x 38"],
  [13, 151.67, "West", "35 x 39"],
  [14, 153, "West", "35 x 39.7"],
  [15, 157, "West", "35 x 40.3"],
  [16, 159, "West", "35 x 40.1"],
  [17, 162, "West", "35 x 41.8"],
  [18, 165, "West", "35 x 42.6"],
  [19, 168, "West", "35 x 43.3"],
  [20, 171, "West", "35 x 44"],
  [21, 149, "West", "30 x 44.8"],
  [49, 163.33, "West", "35 x 42"],
  [54, 163.33, "West", "35 x 42"],
  [59, 163.33, "West", "35 x 42"],
  [60, 163.33, "West", "35 x 42"],
  [61, 163.33, "West", "35 x 42"],
  [62, 163.33, "West", "35 x 42"],
  [63, 163.33, "West", "35 x 42"],
  [65, 163.33, "West", "35 x 42"],
  [66, 150.5, "West", "32.3 x 42"],
  [67, 120, "East", "32.3 x 33.4"],
  [68, 156, "East", "43.11 x 32.6"],
  [69, 239, "S/East", "70 x 30.66"],
  [72, 139, "East", "38 x 33"],
  [73, 143, "East", "37.6 x 34.3"],
  [74, 143, "East", "37 x 34.9"],
  [75, 142.5, "East", "36.7 x 35"],
].map(([plotNo, area, facing, dimensions]) => ({ plotNo, area, facing, dimensions }))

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
    { name: "Emerald County", detail: "5.20 acres / 82 plots · 28 available", place: "Thimmapur", current: true },
    { name: "Airport Drive", detail: "40 acres / 70 plots", place: "" },
  ],
  office: "8-1-301, 302 & 303, West World, II Floor, B Block, Shaikpet, Hyderabad 500008",
  contactUrl: "/contact",
}
