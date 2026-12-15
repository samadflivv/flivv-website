'use client'

import { useEffect, useState } from "react"
import { images, pricing } from "./emeraldCountyData"
import { Eyebrow, Img, Reveal, SectionTitle, serif } from "./ui"

export default function EmeraldLayout() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <section id="layout" className="scroll-mt-4 bg-[#f6efe6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Layout</Eyebrow>
            <SectionTitle>Emerald County layout plan</SectionTitle>
          </div>
          <div className="sm:text-right">
            <p className={`${serif.className} text-5xl text-[#0b3d2e]`}>{pricing.amount}</p>
            <p className="text-xs uppercase tracking-[0.25em] text-[#2c241b]/60">{pricing.unit}</p>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open layout plan full screen"
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-white shadow-xl"
          >
            {/* Shown as supplied: no cropping, no filters. */}
            <Img src={images.layoutPlan} alt="Emerald County layout plan" className="block h-auto w-full" />
            <span className="absolute bottom-3 right-3 rounded-full bg-[#06261c]/85 px-4 py-2 text-[11px] uppercase tracking-widest text-[#f6efe6] opacity-90 transition group-hover:bg-[#a8693c]">
              Tap to zoom
            </span>
          </button>
          <p className="mt-3 text-center text-xs text-[#2c241b]/55 sm:hidden">Tap the plan to open it full screen and pinch to zoom.</p>
        </Reveal>
      </div>

      {open && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-black/95" role="dialog" aria-modal="true" aria-label="Layout plan">
          <div className="flex items-center justify-between px-4 py-3 text-[#f6efe6]">
            <span className="text-xs uppercase tracking-[0.25em] text-[#d9b88f]">Layout plan</span>
            <button onClick={() => setOpen(false)} className="rounded-full border border-[#f6efe6]/40 px-4 py-1.5 text-xs uppercase tracking-widest hover:border-[#d9b88f]">
              Close
            </button>
          </div>
          {/* Scrollable at native size so every label stays crisp; pinch-zoom works on mobile. */}
          <div className="flex-1 overflow-auto" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
            <Img src={images.layoutPlan} alt="Emerald County layout plan" className="mx-auto block h-auto min-w-[900px] max-w-none md:min-w-0 md:w-full md:max-w-[1800px]" />
          </div>
        </div>
      )}
    </section>
  )
}
