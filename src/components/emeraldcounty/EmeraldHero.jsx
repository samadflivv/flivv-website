'use client'

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { images, project, pricing } from "./emeraldCountyData"
import { Img, serif } from "./ui"

export default function EmeraldHero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])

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

        <motion.ul
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.18, delayChildren: 0.45 } } }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          {project.approvals.map((a) => (
            <motion.li
              key={a.key}
              variants={{ hidden: { opacity: 0, y: 24, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1 } }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-xl border border-[#d9b88f]/60 bg-[#06261c]/70 px-5 py-4 backdrop-blur-md"
            >
              <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#d9b88f]/30 to-transparent [animation:emerald-shine_4.5s_ease-in-out_infinite]" />
              <span className="relative flex items-center gap-4">
                {a.logoUrl ? (
                  <Img src={a.logoUrl} alt={a.key} loading="eager" className="h-10 w-auto rounded bg-white/90 p-1" />
                ) : (
                  <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d9b88f] text-[#d9b88f]">
                    <span className="absolute inset-0 animate-ping rounded-full border border-[#d9b88f]/50" />
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </span>
                )}
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.25em] text-[#d9b88f]">{a.label}</span>
                  <span className={`${serif.className} block text-2xl text-[#f6efe6]`}>
                    {a.prefix} {a.value}
                  </span>
                </span>
              </span>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <a href="#enquire" className="rounded-full bg-[#d9b88f] px-8 py-4 text-center text-sm font-semibold uppercase tracking-widest text-[#06261c] transition hover:bg-[#f6efe6]">
            Enquire now
          </a>
          <a href="#layout" className="rounded-full border border-[#f6efe6]/40 px-8 py-4 text-center text-sm font-semibold uppercase tracking-widest transition hover:border-[#d9b88f] hover:text-[#d9b88f]">
            View layout plan
          </a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#f6efe6]/15 bg-[#f6efe6]/15 backdrop-blur-sm lg:grid-cols-4"
        >
          {[
            { v: "82", l: "Total plots" },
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
