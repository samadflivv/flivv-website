'use client'

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { gallery } from "./emeraldCountyData"
import { Eyebrow, Img, Reveal, SectionTitle, serif } from "./ui"

export default function EmeraldGallery() {
  const tabs = Object.entries(gallery)
  const [tabKey, setTabKey] = useState(tabs[0][0])
  const [index, setIndex] = useState(0)
  const tab = gallery[tabKey]
  const active = tab.items[index] ?? tab.items[0]

  const switchTab = (key) => {
    setTabKey(key)
    setIndex(0)
  }

  return (
    <section id="gallery" className="scroll-mt-4 bg-[#0b3d2e] py-20 text-[#f6efe6] sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow light>Gallery</Eyebrow>
            <SectionTitle light>Life among the green</SectionTitle>
          </div>
          <div className="flex gap-2 self-start rounded-full border border-[#f6efe6]/20 p-1">
            {tabs.map(([key, t]) => (
              <button
                key={key}
                onClick={() => switchTab(key)}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-widest transition sm:px-5 ${
                  key === tabKey ? "bg-[#d9b88f] text-[#06261c]" : "text-[#f6efe6]/70 hover:text-[#f6efe6]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_16rem]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#06261c] sm:aspect-[16/10]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${tabKey}-${index}`}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Img src={active.src} alt={active.title} className="h-full w-full object-cover" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 sm:p-7">
              <p className={`${serif.className} text-2xl sm:text-3xl`}>{active.title}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-[#d9b88f]">{tab.note}</p>
            </div>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {tab.items.map((item, i) => (
              <button
                key={item.title}
                onClick={() => setIndex(i)}
                aria-label={item.title}
                className={`relative aspect-[4/3] w-36 shrink-0 overflow-hidden rounded-xl border-2 transition lg:w-full ${
                  i === index ? "border-[#d9b88f]" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Img src={item.src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
