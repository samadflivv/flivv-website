'use client'

import { location } from "./emeraldCountyData"
import { Eyebrow, Reveal, SectionTitle, serif } from "./ui"

export default function EmeraldLocation() {
  return (
    <section id="location" className="scroll-mt-4 bg-[#eadfd0] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <Eyebrow>Location</Eyebrow>
          <SectionTitle>{location.heading}</SectionTitle>
          <p className="mt-4 text-lg text-[#2c241b]/75">{location.road}</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-3 gap-4 border-y border-[#0b3d2e]/20 py-8">
          {location.keyDistances.map((d, i) => (
            <Reveal key={d.label} delay={i * 0.1}>
              <p className={`${serif.className} text-4xl text-[#0b3d2e] sm:text-6xl lg:text-7xl`}>{d.value}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#2c241b]/60 sm:text-xs">{d.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#0b3d2e]/15 bg-white shadow-xl">
              <iframe
                title="Emerald County location map"
                src={location.mapEmbedUrl}
                className="block h-[22rem] w-full sm:h-[30rem] lg:h-[34rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="mt-4 flex flex-col justify-between gap-3 text-sm text-[#2c241b]/75 sm:flex-row sm:items-center">
              <p>
                <span className="font-semibold text-[#0b3d2e]">Google Maps project pin:</span> {location.coordinates}
                <br />
                {location.address}
              </p>
              <a href={location.mapLinkUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-full bg-[#0b3d2e] px-6 py-3 text-center text-xs font-semibold uppercase tracking-widest text-[#f6efe6] transition hover:bg-[#a8693c]">
                Open in Google Maps
              </a>
            </div>
          </Reveal>

          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {location.groups.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.07}>
                <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#a8693c]">{g.title}</h3>
                <ul className="divide-y divide-[#0b3d2e]/10 border-t border-[#0b3d2e]/10">
                  {g.items.map((it) => (
                    <li key={it.name} className="flex items-baseline justify-between gap-4 py-2.5 text-[#2c241b]">
                      <span>{it.name}</span>
                      {it.distance && <span className={`${serif.className} shrink-0 text-xl text-[#0b3d2e]`}>{it.distance}</span>}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
