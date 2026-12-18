"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarDays, Images, MapPin, Sparkles } from "lucide-react";
import {
  formatAnnualEventDate,
  getAnnualEventImageCount,
  getAnnualEventYears,
} from "@/data/annualEvents";
import EventImage from "./EventImage";

export default function AnnualEventsPage({ events }) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedYear, setSelectedYear] = useState("all");

  const years = useMemo(() => getAnnualEventYears(events), [events]);
  const featuredEvent = events.find((event) => event.featured) || events[0];
  const filteredEvents = useMemo(() => {
    if (selectedYear === "all") return events;
    return events.filter((event) => event.year === selectedYear);
  }, [events, selectedYear]);

  const totalPhotos = events.reduce((count, event) => count + getAnnualEventImageCount(event), 0);
  const heroImages = [featuredEvent?.coverImage, ...(featuredEvent?.images || []).map((image) => image.src)].filter(Boolean);

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f9fc] text-slate-950">
      <section className="relative overflow-hidden bg-[#020617] px-4 pb-20 pt-32 text-white sm:px-6 lg:px-20 lg:pb-28 lg:pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(1,146,211,0.28),transparent_30%),radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.16),transparent_25%),linear-gradient(135deg,#020617_0%,#03045e_58%,#001b36_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f7f9fc] to-transparent" />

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
              <StatCard value={years[0] || "—"} label="Latest" />
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#event-collection"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#03045e] shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-cyan-50"
              >
                Explore Events
                <ArrowRight size={17} className="ml-2" aria-hidden="true" />
              </a>
              {featuredEvent && (
                <Link
                  href={`/annual-events/${featuredEvent.slug}`}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/90 transition hover:-translate-y-0.5 hover:bg-white/10"
                >
                  View Latest Gallery
                </Link>
              )}
            </div>
          </motion.div>

          {featuredEvent && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
              className="relative min-h-[430px] lg:min-h-[560px]"
              aria-label={`${featuredEvent.title} photo collage`}
            >
              <div className="absolute left-0 top-8 h-[78%] w-[72%] overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-2 shadow-2xl shadow-black/35 backdrop-blur">
                <EventImage
                  src={heroImages[0]}
                  alt={featuredEvent.coverAlt || featuredEvent.title}
                  className="rounded-[1.5rem]"
                  priority
                  sizes="(max-width: 1024px) 90vw, 45vw"
                />
                <div className="absolute inset-x-2 bottom-2 rounded-b-[1.5rem] bg-gradient-to-t from-black/75 via-black/15 to-transparent p-6">
                  <p className="text-sm uppercase tracking-[0.22em] text-white/65">Featured</p>
                  <h2 className="mt-1 text-2xl font-semibold">{featuredEvent.title}</h2>
                </div>
              </div>
              <div className="absolute right-0 top-0 h-44 w-44 overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/10 p-2 shadow-xl backdrop-blur sm:h-56 sm:w-56">
                <EventImage
                  src={heroImages[1] || heroImages[0]}
                  alt={`${featuredEvent.title} highlight photograph`}
                  className="rounded-[1.2rem]"
                  sizes="(max-width: 1024px) 45vw, 18vw"
                />
              </div>
              <div className="absolute bottom-0 right-6 h-52 w-48 overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/10 p-2 shadow-xl backdrop-blur sm:h-64 sm:w-60">
                <EventImage
                  src={heroImages[2] || heroImages[0]}
                  alt={`${featuredEvent.title} candid photograph`}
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
                Each event has its own gallery, so new annual events can be added by updating the central event data file.
              </p>
            </div>

            {years.length > 1 && (
              <div className="flex flex-wrap gap-2" aria-label="Filter annual events by year">
                <FilterButton active={selectedYear === "all"} onClick={() => setSelectedYear("all")}>All</FilterButton>
                {years.map((year) => (
                  <FilterButton key={year} active={selectedYear === year} onClick={() => setSelectedYear(year)}>
                    {year}
                  </FilterButton>
                ))}
              </div>
            )}
          </div>

          {filteredEvents.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredEvents.map((event, index) => (
                <EventCard key={event.id} event={event} index={index} shouldReduceMotion={shouldReduceMotion} />
              ))}
            </div>
          ) : (
            <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
              No annual events are available for this year yet.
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

function FilterButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
        active
          ? "bg-[#03045e] text-white shadow-lg shadow-[#03045e]/20"
          : "border border-slate-200 bg-white text-slate-700 hover:border-[#0192D3] hover:text-[#03045e]"
      }`}
    >
      {children}
    </button>
  );
}

function EventCard({ event, index, shouldReduceMotion }) {
  const photoCount = getAnnualEventImageCount(event);
  const date = formatAnnualEventDate(event.date);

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
            src={event.coverImage}
            alt={event.coverAlt || event.title}
            imageClassName="transition duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-85" />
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
            {date && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={16} aria-hidden="true" />
                {date}
              </span>
            )}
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
