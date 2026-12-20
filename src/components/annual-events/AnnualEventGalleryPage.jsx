"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Images, MapPin } from "lucide-react";
import { getAnnualEventHeroImages, getAnnualEventImageCount } from "@/data/annualEvents";
import AnnualEventLightbox from "./AnnualEventLightbox";
import EventImage from "./EventImage";

const aspectClasses = {
  wide: "aspect-[3/2]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  tall: "aspect-[3/4]",
};

export default function AnnualEventGalleryPage({ event, events }) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const photos = event.images || [];
  const heroImages = getAnnualEventHeroImages(event);
  const heroBackground = event.heroBackground || event.coverImage;
  const otherEvents = useMemo(() => events.filter((item) => item.slug !== event.slug).slice(0, 3), [events, event.slug]);

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-slate-950">
      <section className="relative overflow-hidden bg-[#050b1d] px-4 pb-16 pt-32 text-white sm:px-6 lg:px-20 lg:pt-40">
        {/* Image-based hero backdrop: photograph, flat scrim and a fine grain texture */}
        <div className="absolute inset-0" aria-hidden="true">
          {heroBackground && (
            <EventImage
              src={heroBackground}
              alt=""
              className="h-full w-full"
              imageClassName="scale-105"
              sizes="100vw"
              priority
            />
          )}
          <div className="absolute inset-0 bg-[#050b1d]/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050b1d] via-[#050b1d]/80 to-[#050b1d]/35" />
          <div className="bg-grain absolute inset-0 opacity-[0.28] mix-blend-soft-light" />
          <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Link
              href="/annual-events"
              className="mb-8 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/85 backdrop-blur transition hover:bg-white/15"
            >
              <ArrowLeft size={17} className="mr-2" aria-hidden="true" />
              Back to All Events
            </Link>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-100">Annual Events Gallery</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-7xl">
              {event.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
              {event.introduction || event.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/80">
              <MetaPill icon={<Images size={16} aria-hidden="true" />} label={`${getAnnualEventImageCount(event)} photographs`} />
              {event.location && <MetaPill icon={<MapPin size={16} aria-hidden="true" />} label={event.location} />}
              <MetaPill icon={<ArrowRight size={16} aria-hidden="true" />} label={String(event.year)} />
            </div>
          </motion.div>

          {heroImages.length > 0 && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
              className="relative min-h-[360px] lg:min-h-[460px]"
              aria-label={`${event.title} photo collage`}
            >
              <div className="absolute left-0 top-6 h-[80%] w-[74%] overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-2 shadow-2xl shadow-black/30 backdrop-blur">
                <EventImage
                  src={heroImages[0].src}
                  alt={heroImages[0].alt}
                  className="rounded-[1.5rem]"
                  priority
                  sizes="(max-width: 1024px) 90vw, 50vw"
                />
              </div>
              <div className="absolute right-0 top-0 h-40 w-40 overflow-hidden rounded-[1.6rem] border border-white/15 bg-white/10 p-2 shadow-xl backdrop-blur sm:h-52 sm:w-52">
                <EventImage
                  src={(heroImages[1] || heroImages[0]).thumb || (heroImages[1] || heroImages[0]).src}
                  alt={(heroImages[1] || heroImages[0]).alt}
                  className="rounded-[1.1rem]"
                  sizes="(max-width: 1024px) 40vw, 20vw"
                />
              </div>
              <div className="absolute bottom-0 right-8 h-44 w-44 overflow-hidden rounded-[1.6rem] border border-white/15 bg-white/10 p-2 shadow-xl backdrop-blur sm:h-56 sm:w-56">
                <EventImage
                  src={(heroImages[2] || heroImages[0]).thumb || (heroImages[2] || heroImages[0]).src}
                  alt={(heroImages[2] || heroImages[0]).alt}
                  className="rounded-[1.1rem]"
                  sizes="(max-width: 1024px) 40vw, 22vw"
                />
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#0192D3]">Photo Gallery</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-5xl">
                Event photographs
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-600">
              Click any photograph to open the full-screen viewer. Use arrow keys, swipe gestures or the on-screen controls to browse.
            </p>
          </div>

          {photos.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {photos.map((photo, index) => {
                const isFeature = photo.aspect !== "portrait" && index % 7 === 3;

                return (
                  <motion.button
                    type="button"
                    key={photo.id || photo.src}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                    whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : (index % 6) * 0.05, ease: "easeOut" }}
                    onClick={() => setSelectedIndex(index)}
                    className={`group relative overflow-hidden rounded-[1.35rem] bg-slate-200 text-left shadow-[0_18px_55px_rgba(15,23,42,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0192D3] focus-visible:ring-offset-4 ${
                      aspectClasses[photo.aspect] || aspectClasses.wide
                    } ${isFeature ? "sm:col-span-2" : ""}`}
                    aria-label={`Open photograph ${index + 1} from ${event.title}`}
                  >
                    <EventImage
                      src={photo.thumb || photo.src}
                      alt={photo.alt || `${event.title} photograph ${index + 1}`}
                      imageClassName="transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                    <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/25" />
                    <span className="absolute bottom-4 left-4 translate-y-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#03045e] opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100">
                      View photo
                    </span>
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-12 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#0192D3]/10 text-[#0192D3]">
                <Images size={26} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-950">No photographs added yet</h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
                Add image entries to this event&apos;s images array in src/data/annualEvents.js and the gallery will appear automatically.
              </p>
            </div>
          )}
        </div>
      </section>

      {otherEvents.length > 0 && (
        <section className="px-4 pb-20 sm:px-6 lg:px-20 lg:pb-28">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#03045e] p-6 text-white sm:p-8 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-100">Continue browsing</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em]">More annual events</h2>
              </div>
              <Link href="/annual-events" className="inline-flex items-center font-semibold text-white/90 hover:text-white">
                View all events
                <ArrowRight size={17} className="ml-2" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {otherEvents.map((item) => (
                <Link
                  key={item.id}
                  href={`/annual-events/${item.slug}`}
                  className="group overflow-hidden rounded-2xl bg-white/10 p-3 transition hover:bg-white/15"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-xl">
                    <EventImage
                      src={item.coverThumb || item.coverImage}
                      alt={item.coverAlt || item.title}
                      imageClassName="transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 90vw, 30vw"
                    />
                  </div>
                  <div className="px-1 pt-4">
                    <p className="text-sm text-white/55">{item.year}</p>
                    <h3 className="mt-1 text-xl font-semibold">{item.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <AnnualEventLightbox
        images={photos}
        currentIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onChange={setSelectedIndex}
        eventTitle={event.title}
      />
    </div>
  );
}

function MetaPill({ icon, label }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur">
      {icon}
      {label}
    </span>
  );
}
