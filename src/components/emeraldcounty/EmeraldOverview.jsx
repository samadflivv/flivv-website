'use client'

import { useEffect, useRef, useState } from "react"
import { animate, useInView } from "framer-motion"
import { images, project, stats, layoutFeatures } from "./emeraldCountyData"
import { Eyebrow, Img, Reveal, SectionTitle, serif } from "./ui"

function Counter({ to, decimals = 0, suffix = "" }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setVal(v) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>
}

export default function EmeraldOverview() {
  return (
    <section id="overview" className="scroll-mt-4 bg-[#f6efe6] py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <Img src={images.overview} alt="Emerald County layout" className="aspect-[4/5] w-full rounded-t-[10rem] rounded-b-2xl object-cover" />
            <div className="absolute -bottom-6 right-4 max-w-[14rem] rounded-xl bg-[#0b3d2e] p-5 text-[#f6efe6] shadow-xl sm:-right-6">
              {project.approvals.map((a) => (
                <p key={a.label} className="text-xs leading-relaxed">
                  <span className="text-[#d9b88f]">{a.key}</span> {a.prefix} {a.value}
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-6">
          <Reveal>
            <Eyebrow>The development</Eyebrow>
            <SectionTitle>The Emerald County layout</SectionTitle>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#2c241b]/80">{project.intro}</p>
          </Reveal>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-y border-[#0b3d2e]/15 py-8">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <dt className={`${serif.className} text-5xl text-[#0b3d2e] sm:text-6xl`}>
                  <Counter to={s.value} decimals={s.decimals} suffix={s.suffix} />
                </dt>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#2c241b]/60">{s.label}</dd>
              </Reveal>
            ))}
          </dl>

          <div className="mt-12">
            <Reveal><Eyebrow>Layout features</Eyebrow></Reveal>
            <div className="grid gap-8 sm:grid-cols-2">
              {layoutFeatures.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.1}>
                  <h3 className={`${serif.className} text-3xl text-[#0b3d2e]`}>{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-[#2c241b]/75">{f.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
