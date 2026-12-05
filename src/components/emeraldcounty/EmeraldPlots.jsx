'use client'

import { useMemo, useState } from "react"
import { images, availablePlots, pricing, stats } from "./emeraldCountyData"
import { Eyebrow, Img, Reveal, SectionTitle, serif } from "./ui"

const FACINGS = ["All", ...Array.from(new Set(availablePlots.map((p) => p.facing)))]

export default function EmeraldPlots() {
  const [facing, setFacing] = useState("All")
  const [sort, setSort] = useState("plot")

  const rows = useMemo(() => {
    const list = facing === "All" ? availablePlots : availablePlots.filter((p) => p.facing === facing)
    return [...list].sort((a, b) => (sort === "plot" ? a.plotNo - b.plotNo : a.area - b.area))
  }, [facing, sort])

  return (
    <section id="plots" className="scroll-mt-4 bg-[#f6efe6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow>Plot plan</Eyebrow>
            <SectionTitle>Pricing &amp; availability</SectionTitle>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className={`${serif.className} text-6xl text-[#0b3d2e]`}>{pricing.amount}</p>
            <p className="text-xs uppercase tracking-[0.25em] text-[#2c241b]/60">{pricing.unit}</p>
            <p className="mt-2 text-sm text-[#2c241b]/70">{stats[2].value} available · {stats[0].value} plots in total</p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <figure className="overflow-hidden rounded-2xl bg-white shadow-lg">
              <Img src={images.layoutPlan} alt="Emerald County layout plan" className="max-h-[44rem] w-full object-contain" />
              <figcaption className="px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#2c241b]/60">Layout plan</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.1}>
            <figure className="overflow-hidden rounded-2xl bg-white shadow-lg">
              <Img src={images.landscapeVisual} alt="Landscaping visualization" className="max-h-[44rem] w-full object-cover" />
              <figcaption className="px-5 py-3 text-xs uppercase tracking-[0.2em] text-[#2c241b]/60">
                Landscaping visualization · grass added digitally to the site photograph
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Availability</Eyebrow>
              <h3 className={`${serif.className} text-4xl text-[#0b3d2e] sm:text-5xl`}>Plot schedule</h3>
              <p className="mt-1 text-sm text-[#2c241b]/70">{availablePlots.length} available plots</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {FACINGS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFacing(f)}
                  className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-widest transition ${
                    facing === f ? "border-[#0b3d2e] bg-[#0b3d2e] text-[#f6efe6]" : "border-[#0b3d2e]/25 text-[#0b3d2e] hover:border-[#0b3d2e]"
                  }`}
                >
                  {f}
                </button>
              ))}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort plots"
                className="rounded-full border border-[#0b3d2e]/25 bg-transparent px-4 py-1.5 text-xs uppercase tracking-widest text-[#0b3d2e]"
              >
                <option value="plot">Sort: plot no.</option>
                <option value="area">Sort: area</option>
              </select>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-[#0b3d2e]/15 bg-white">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="bg-[#0b3d2e] text-[11px] uppercase tracking-[0.2em] text-[#f6efe6]">
                <tr>
                  <th className="px-5 py-4 font-medium">Plot no.</th>
                  <th className="px-5 py-4 font-medium">Area (sq yd)</th>
                  <th className="px-5 py-4 font-medium">Facing</th>
                  <th className="px-5 py-4 font-medium">Dimensions</th>
                  <th className="px-5 py-4" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0b3d2e]/10 text-[#2c241b]">
                {rows.map((p) => (
                  <tr key={p.plotNo} className="transition hover:bg-[#f6efe6]">
                    <td className={`${serif.className} px-5 py-3 text-2xl text-[#0b3d2e]`}>{p.plotNo}</td>
                    <td className="px-5 py-3">{p.area}</td>
                    <td className="px-5 py-3">{p.facing}</td>
                    <td className="px-5 py-3">{p.dimensions}</td>
                    <td className="px-5 py-3 text-right">
                      <a href="#enquire" className="text-xs font-semibold uppercase tracking-widest text-[#a8693c] hover:underline">Enquire</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
