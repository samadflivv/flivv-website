'use client'

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { gallery } from "./emeraldCountyData"
import { Eyebrow, Img, Reveal, SectionTitle, serif } from "./ui"

// Fixed-size viewer + single scrolling thumbnail strip: the section height never
// changes, whether the data file has 3 images or 300.
export default function EmeraldGallery() {
  const [index, setIndex] = useState(0)
  const stripRef = useRef(null)
  const count = gallery.length
  const active = gallery[index]

  const go = (i) => setIndex((i + count) % count)

  useEffect(() => {
    const el = stripRef.current?.children[index]
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" })
  }, [index])

  if (!count) return null

  return (
    <section id="gallery" className="scroll-mt-4 bg-[#0b3d2e] py-20 text-[#f6efe6] sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <Eyebrow light>Gallery</Eyebrow>
            <SectionTitle light>Life among the green</SectionTitle>
          </div>
          <p className={`${serif.className} hidden text-3xl text-[#d9b88f] sm:block`}>
            {String(index + 1).padStart(2, "0")} <span className="text-[#f6efe6]/40">/ {String(count).padStart(2, "0")}</span>
          </p>
        </Reveal>

        <div
          className="mt-10 outline-none"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(index + 1)
            if (e.key === "ArrowLeft") go(index - 1)
          }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#06261c] sm:aspect-[16/9] lg:h-[34rem] lg:aspect-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0"
              >
                <Img src={active.src} alt={active.title} className="h-full w-full object-cover" />
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5 pr-28 sm:p-7">
              <p className={`${serif.className} text-2xl sm:text-3xl`}>{active.title}</p>
              {active.note && <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-[#d9b88f]">{active.note}</p>}
            </div>

            {count > 1 && (
              <div className="absolute bottom-4 right-4 flex gap-2 sm:bottom-6 sm:right-6">
                {[["Previous image", -1, "M15 6l-6 6 6 6"], ["Next image", 1, "M9 6l6 6-6 6"]].map(([label, dir, path]) => (
                  <button
                    key={label}
                    onClick={() => go(index + dir)}
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f6efe6]/50 bg-black/30 backdrop-blur transition hover:border-[#d9b88f] hover:text-[#d9b88f]"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div ref={stripRef} className="mt-4 flex h-20 gap-3 overflow-x-auto overflow-y-hidden pb-1 sm:h-24 [scrollbar-width:thin]">
            {gallery.map((item, i) => (
              <button
                key={`${item.title}-${i}`}
                onClick={() => setIndex(i)}
                aria-label={item.title}
                aria-current={i === index}
                className={`relative h-full aspect-[4/3] shrink-0 overflow-hidden rounded-lg border-2 transition ${
                  i === index ? "border-[#d9b88f]" : "border-transparent opacity-55 hover:opacity-100"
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
