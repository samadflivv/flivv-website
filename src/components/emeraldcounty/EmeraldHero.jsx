'use client'

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { images, project, stats, pricing } from "./emeraldCountyData"
import { Img, serif } from "./ui"

export default function EmeraldHero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])
  const available = stats.find((s) => s.label === "Available plots")

  return (
    <section ref={ref} className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-[#06261c] text-[#f6efe6]">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <Img src={images.hero} alt="" loading="eager" fetchPriority="high" className="h-[115%] w-full object-cover opacity-60" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06261c] via-[#06261c]/70 to-[#06261c]/30" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_10%,rgba(217,184,143,0.18),transparent_55%)]" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-10 pt-36 sm:px-8 sm:pt-44">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.3em] text-[#d9b88f]"
        >
          <span>Marketed by {project.marketedBy}</span>
          <span className="hidden h-px w-8 bg-[#d9b88f]/60 sm:block" />
          <span>{project.place}</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={`${serif.className} text-[3.6rem] leading-[0.95] sm:text-8xl lg:text-[9.5rem]`}
        >
          Emerald
          <br />
          <span className="italic text-[#d9b88f]">County</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-[#f6efe6]/80 sm:text-lg"
        >
          {project.tagline}. {project.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <a href="#enquire" className="rounded-full bg-[#d9b88f] px-8 py-4 text-center text-sm font-semibold uppercase tracking-widest text-[#06261c] transition hover:bg-[#f6efe6]">
            Enquire now
          </a>
          <a href="#plots" className="rounded-full border border-[#f6efe6]/40 px-8 py-4 text-center text-sm font-semibold uppercase tracking-widest transition hover:border-[#d9b88f] hover:text-[#d9b88f]">
            View available plots
          </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#f6efe6]/15 bg-[#f6efe6]/15 backdrop-blur-sm lg:grid-cols-4"
        >
          {[
            { v: String(available.value), l: "Plots available" },
            { v: "5.20", l: "Acres gross site area" },
            { v: pricing.amount, l: pricing.unit },
            { v: "2.5 km", l: "from NH-44" },
          ].map((s) => (
            <div key={s.l} className="bg-[#06261c]/70 p-5 sm:p-6">
              <dt className={`${serif.className} text-3xl text-[#d9b88f] sm:text-4xl`}>{s.v}</dt>
              <dd className="mt-1 text-xs uppercase tracking-[0.2em] text-[#f6efe6]/70">{s.l}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
