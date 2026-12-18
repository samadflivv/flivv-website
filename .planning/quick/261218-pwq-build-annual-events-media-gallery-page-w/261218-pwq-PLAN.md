---
quick_id: 261218-pwq
status: planned
created: 2026-12-18
must_haves:
  truths:
    - Annual Events uses centralized data in src/data/annualEvents.js.
    - Event listing and event detail galleries render dynamically from the data array.
    - Each gallery URL is shareable under /annual-events/[slug].
  artifacts:
    - src/app/annual-events/page.jsx
    - src/app/annual-events/[slug]/page.jsx
    - src/data/annualEvents.js
    - src/components/annual-events/*
  key_links:
    - /annual-events
---

# Quick Plan: Annual Events media gallery

## Task 1 — Data and route scaffolding
- files: src/data/annualEvents.js, src/app/annual-events/page.jsx, src/app/annual-events/[slug]/page.jsx
- action: Add central event data, SEO metadata, listing route, dynamic detail route with generateStaticParams.
- verify: Build can discover both initial annual event slugs.
- done: Routes import shared data and render by slug without duplicating UI.

## Task 2 — Premium listing and gallery components
- files: src/components/annual-events/*.jsx
- action: Build responsive hero, featured/latest section, filterable event cards, editorial gallery grid, reusable image fallback, and full-screen lightbox with keyboard/touch navigation.
- verify: Both events show only their own image arrays; empty images show an accessible empty state.
- done: UI is data-driven, responsive, and uses Framer Motion/Next Image.

## Task 3 — Navigation integration and verification
- files: src/components/Navigation.jsx, verification output
- action: Add Annual Events link under existing Events menu if appropriate, run production build, and inspect routes in browser.
- verify: npm run build succeeds; /annual-events and detail pages render; lightbox opens and navigates.
- done: Implementation is production-ready with documented verification results.
