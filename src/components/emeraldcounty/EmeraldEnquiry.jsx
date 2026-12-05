'use client'

import { useEffect, useRef } from "react"
import { hubspot, project, stats } from "./emeraldCountyData"
import { Eyebrow, Reveal, SectionTitle } from "./ui"

const SCRIPT_ID = "hs-embed-21626983-na2"

function buildFrame() {
  const el = document.createElement("div")
  el.className = "hs-form-frame"
  el.setAttribute("data-region", hubspot.region)
  el.setAttribute("data-form-id", hubspot.formId)
  el.setAttribute("data-portal-id", hubspot.portalId)
  return el
}

export default function EmeraldEnquiry() {
  const holder = useRef(null)

  useEffect(() => {
    const node = holder.current
    if (!node || node.childElementCount) return // guards StrictMode double-run
    const frame = buildFrame()
    node.appendChild(frame)

    const existing = document.getElementById(SCRIPT_ID)
    if (!existing) {
      // First load: the embed script scans the page for .hs-form-frame elements.
      const s = document.createElement("script")
      s.id = SCRIPT_ID
      s.src = hubspot.scriptSrc
      s.defer = true
      document.body.appendChild(s)
    } else if (window.hbspt?.forms?.create) {
      // Script already loaded (client-side navigation back to this page): render without re-adding it.
      frame.className = ""
      frame.id = "emerald-hs-form"
      window.hbspt.forms.create({
        region: hubspot.region,
        portalId: hubspot.portalId,
        formId: hubspot.formId,
        target: "#emerald-hs-form",
      })
    }
  }, [])

  return (
    <section id="enquire" className="relative scroll-mt-4 overflow-hidden bg-[#06261c] py-20 text-[#f6efe6] sm:py-28">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#0a5c36]/40 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Eyebrow light>Enquire</Eyebrow>
          <SectionTitle light>Ask about a site visit</SectionTitle>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#f6efe6]/75">
            Share your details and the Flivv team will get in touch with plot availability, the plot schedule and site-visit options for {project.name}.
          </p>
          <ul className="mt-8 space-y-3 text-[#f6efe6]/85">
            <li>• {stats[2].value} plots currently available</li>
            <li>• HMDA LP No. {project.approvals[0].value}</li>
            <li>• TS RERA {project.approvals[1].value}</li>
          </ul>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="rounded-2xl bg-white p-4 text-[#1f1f1f] shadow-2xl sm:p-8">
            <div ref={holder} className="min-h-[24rem] w-full [&_iframe]:max-w-full" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
