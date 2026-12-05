'use client'

import { flivv, project } from "./emeraldCountyData"
import { Eyebrow, Reveal, SectionTitle, serif } from "./ui"

export default function EmeraldAboutFlivv() {
  return (
    <section id="about-flivv" className="scroll-mt-4 bg-[#f6efe6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <Eyebrow>Marketed by {project.marketedBy}</Eyebrow>
          <SectionTitle className="max-w-4xl">{flivv.heading}</SectionTitle>
        </Reveal>

        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-[#0b3d2e]/15 sm:grid-cols-3 lg:grid-cols-6">
          {flivv.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="bg-[#f6efe6] p-5 sm:p-6">
              <dt className={`${serif.className} text-4xl text-[#0b3d2e] sm:text-5xl`}>{s.value}</dt>
              <dd className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#2c241b]/60">{s.label}</dd>
            </Reveal>
          ))}
        </dl>

        <Reveal className="mt-16">
          <Eyebrow>Our projects</Eyebrow>
          <ol className="divide-y divide-[#0b3d2e]/10 border-y border-[#0b3d2e]/10">
            {flivv.projects.map((p, i) => (
              <li
                key={p.name}
                className={`grid grid-cols-[2.5rem_1fr] items-baseline gap-x-3 gap-y-1 px-2 py-4 sm:grid-cols-[3rem_1fr_1fr_1fr] ${
                  p.current ? "bg-[#0b3d2e] text-[#f6efe6]" : "transition hover:bg-[#eadfd0]/60"
                }`}
              >
                <span className={`text-sm ${p.current ? "text-[#d9b88f]" : "text-[#a8693c]"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`${serif.className} text-2xl sm:text-3xl`}>
                  {p.name}
                  {p.current && <span className="ml-3 align-middle text-[10px] uppercase tracking-[0.25em] text-[#d9b88f]">New</span>}
                </span>
                <span className="col-start-2 text-sm opacity-80 sm:col-start-auto">{p.detail}</span>
                <span className="col-start-2 text-sm opacity-60 sm:col-start-auto">{p.place}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <p className="max-w-md text-sm leading-relaxed text-[#2c241b]/75">
            Site visits &amp; enquiries — {flivv.office}
          </p>
          <a href={flivv.contactUrl} className="self-start rounded-full bg-[#0b3d2e] px-8 py-4 text-xs font-semibold uppercase tracking-widest text-[#f6efe6] transition hover:bg-[#a8693c]">
            Contact Flivv
          </a>
        </Reveal>

        <p className="mt-12 text-xs leading-relaxed text-[#2c241b]/50">
          {project.disclaimer} Final layout ref. {project.finalLayoutRef}.
        </p>
      </div>
    </section>
  )
}
