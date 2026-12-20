"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Images, MapPin, Sparkles } from "lucide-react";
import { getAnnualEventHeroImages, getAnnualEventImageCount } from "@/data/annualEvents";
import EventImage from "./EventImage";

export default function AnnualEventsPage({ events }) {
  const shouldReduceMotion = useReducedMotion();

  const featuredEvent = events.find((event) => event.featured) || events[0];
  const latestYear = events[0]?.year;
  const totalPhotos = events.reduce((count, event) => count + getAnnualEventImageCount(event), 0);
  const heroImages = featuredEvent ? getAnnualEventHeroImages(featuredEvent) : [];
  const heroBackground = featuredEvent?.heroBackground || featuredEvent?.coverImage;

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f9fc] text-slate-950">
      <section className="relative overflow-hidden bg-[#050b1d] px-4 pb-20 pt-32 text-white sm:px-6 lg:px-20 lg:pb-28 lg:pt-40">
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

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-cyan-100 backdrop-blur">
              <Sparkles size={15} aria-hidden="true" />
              FLIVV DEVELOPERS – EVENT GALLERY
            </div>
            <h1 className="text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-7xl">
              Moments That Bring Us Together
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
              A collection of memorable moments, celebrations and experiences from Flivv Developers&apos; annual events.
            </p>

            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
              <StatCard value={events.length} label="Events" />
              <StatCard value={totalPhotos} label="Photos" />
              <StatCard value={latestYear || "—"} label="Latest" />
            </div>

            <div className="mt-9">
              <a
                href="#event-collection"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#03045e] shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-cyan-50"
              >
                Explore Events
                <ArrowRight size={17} className="ml-2" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {featuredEvent && heroImages.length > 0 && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
              className="relative min-h-[430px] lg:min-h-[560px]"
              aria-label={`${featuredEvent.title} photo collage`}
            >
              <div className="absolute left-0 top-8 h-[78%] w-[72%] overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-2 shadow-2xl shadow-black/35 backdrop-blur">
                <EventImage
                  src={heroImages[0].src}
                  alt={heroImages[0].alt}
                  className="rounded-[1.5rem]"
                  priority
                  sizes="(max-width: 1024px) 90vw, 45vw"
                />
                <div className="absolute inset-x-2 bottom-2 rounded-b-[1.5rem] bg-black/45 p-6 backdrop-blur-sm">
                  <p className="text-sm uppercase tracking-[0.22em] text-white/65">Featured</p>
                  <h2 className="mt-1 text-2xl font-semibold">{featuredEvent.title}</h2>
                </div>
              </div>
              <div className="absolute right-0 top-0 h-44 w-44 overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/10 p-2 shadow-xl backdrop-blur sm:h-56 sm:w-56">
                <EventImage
                  src={(heroImages[1] || heroImages[0]).thumb || (heroImages[1] || heroImages[0]).src}
                  alt={(heroImages[1] || heroImages[0]).alt}
                  className="rounded-[1.2rem]"
                  sizes="(max-width: 1024px) 45vw, 18vw"
                />
              </div>
              <div className="absolute bottom-0 right-6 h-52 w-48 overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/10 p-2 shadow-xl backdrop-blur sm:h-64 sm:w-60">
                <EventImage
                  src={(heroImages[2] || heroImages[0]).thumb || (heroImages[2] || heroImages[0]).src}
                  alt={(heroImages[2] || heroImages[0]).alt}
                  className="rounded-[1.2rem]"
                  sizes="(max-width: 1024px) 45vw, 20vw"
                />
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <section id="event-collection" className="px-4 py-16 sm:px-6 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#0192D3]">Annual Events</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-5xl">
                Browse by event
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Each event keeps its own gallery, so new annual events can be added by updating the central event data file.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-500 lg:justify-end">
              <span className="rounded-full border border-slate-200 bg-white px-4 py-2">
                {events.length} events
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-4 py-2">
                {totalPhotos} photographs
              </span>
            </div>
          </div>

          {events.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {events.map((event, index) => (
                <EventCard key={event.id} event={event} index={index} shouldReduceMotion={shouldReduceMotion} />
              ))}
            </div>
          ) : (
            <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
              No annual events have been added yet.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-4 backdrop-blur">
      <div className="text-2xl font-semibold sm:text-3xl">{value}</div>
      <div className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-white/55">{label}</div>
    </div>
  );
}

function EventCard({ event, index, shouldReduceMotion }) {
  const photoCount = getAnnualEventImageCount(event);

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.24 }}
      transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : index * 0.07, ease: "easeOut" }}
      className="group rounded-[1.75rem] bg-white p-3 shadow-[0_22px_70px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/70 transition hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(3,4,94,0.18)]"
    >
      <Link href={`/annual-events/${event.slug}`} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0192D3] focus-visible:ring-offset-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem]">
          <EventImage
            src={event.coverThumb || event.coverImage}
            alt={event.coverAlt || event.title}
            imageClassName="transition duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-[#03045e] shadow-lg">
            {event.year}
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-white">
            <span className="inline-flex items-center rounded-full bg-black/35 px-3 py-1.5 text-xs font-medium backdrop-blur">
              <Images size={15} className="mr-1.5" aria-hidden="true" />
              {photoCount} photos
            </span>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#03045e] transition group-hover:translate-x-1">
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="px-2 pb-3 pt-5">
          <h3 className="text-2xl font-semibold tracking-[-0.02em] text-slate-950">{event.title}</h3>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500">
            {event.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={16} aria-hidden="true" />
                {event.location}
              </span>
            )}
          </div>
          <p className="mt-4 min-h-[56px] text-sm leading-7 text-slate-600">{event.description}</p>
          <span className="mt-5 inline-flex items-center text-sm font-semibold text-[#0192D3]">
            View Gallery
            <ArrowRight size={16} className="ml-2 transition group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
