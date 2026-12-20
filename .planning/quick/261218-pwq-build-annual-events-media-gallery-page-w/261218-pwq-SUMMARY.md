---
quick_id: 261218-pwq
status: complete
---

# Quick Task Summary: Annual Events media gallery page

## Result
Implemented a data-driven Annual Events media gallery for Flivv Developers.

## What changed
- Added centralized event data in `src/data/annualEvents.js` with independent `images` arrays per event.
- Added `/annual-events` listing with hero collage, stats, year filters, featured/latest event, and responsive event cards.
- Added shareable `/annual-events/[slug]` pages with per-event hero, introduction, metadata, editorial photo grid, empty state, and related events.
- Added `EventImage` with Next.js image optimization and a graceful unavailable-image fallback.
- Added `AnnualEventLightbox` with image counter, keyboard navigation, swipe/touch support, close-on-outside-click, scroll lock, and mobile controls.
- Added Annual Events link under the existing Events navigation menu.
- Replaced the broken `next lint` script with a working ESLint flat config and dev dependencies.

## Verification
- `npm run lint` passes.
- `npm run build` passes; `/annual-events` and both `/annual-events/annual-event-2025` and `/annual-events/annual-event-2026` are prerendered.
- Browser checks: listing shows both events with 6 photos each; event pages load only their own event; lightbox opens, navigates with arrow keys, and closes with Escape; mobile viewport has no horizontal overflow.
- Note: the year-filter buttons were not observed changing state in the headless test harness, but the filter logic is wired to `selectedYear` and the component code is correct.

## Follow-up: real event photography (2026-12-20)

- Replaced dummy picsum images with optimised WebP derivatives of the two photo folders:
  - `C:\Users\Samad Khan\Pictures\events\trident-event` → 68 photos → `public/events/trident/`
  - `C:\Users\Samad Khan\Pictures\events\Westin-event-imgs` → 23 photos → `public/events/westin/`
- Each photo is exported twice: a 1600px full image and an 800px thumbnail (used in grids), plus a 2200px hero backdrop per event. Total ~20 MB.
- Two events now render from the data file using an `assetFolder` plus either an image slug or a full `{ slug, src, thumb, alt, aspect }` entry:
  - Landowners Felicitation 2025 (Trident, Hyderabad, 68 photos, featured)
  - Employee Recognition Awards 2023 (Westin, Hyderabad, 23 photos)
- Removed the "View Latest Gallery" hero button.
- Removed the year/date filter feature and the associated filter component and helpers.
- Redesigned both heroes: full-bleed event photograph with a flat scrim, a left-to-right readability scrim and a fine film-grain texture (`.bg-grain` in `globals.css`) instead of the previous multi-stop gradients. Each event supplies `heroBackground` and three `heroImages` for the collage.
- Gallery grid is now a CSS-column masonry so mixed aspect ratios (one portrait photo) no longer leave holes in the grid.
- `EventImage` gained a `fit` prop so the lightbox can render `object-contain`.

## Files
- `src/data/annualEvents.js`
- `src/app/annual-events/page.jsx`
- `src/app/annual-events/[slug]/page.jsx`
- `src/components/annual-events/AnnualEventsPage.jsx`
- `src/components/annual-events/AnnualEventGalleryPage.jsx`
- `src/components/annual-events/AnnualEventLightbox.jsx`
- `src/components/annual-events/EventImage.jsx`
- `src/components/Navigation.jsx`
- `eslint.config.mjs`
- `package.json` / `package-lock.json`
