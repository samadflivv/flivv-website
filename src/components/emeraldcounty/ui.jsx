'use client'

import { motion } from "framer-motion"
import { Cormorant_Garamond } from "next/font/google"

export const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

// Image slot: plain <img> so any link (any host) can be pasted into the data file.
export function Img({ src, alt = "", className = "", ...rest }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={className} {...rest} />
}

export function Reveal({ children, delay = 0, y = 28, className = "", as = "div" }) {
  const Tag = motion[as]
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Tag>
  )
}

export function Eyebrow({ children, light = false }) {
  return (
    <p
      className={`mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] ${
        light ? "text-[#d9b88f]" : "text-[#a8693c]"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-[#d9b88f]" : "bg-[#a8693c]"}`} />
      {children}
    </p>
  )
}

export function SectionTitle({ children, light = false, className = "" }) {
  return (
    <h2
      className={`${serif.className} text-4xl leading-[1.05] sm:text-5xl lg:text-6xl ${
        light ? "text-[#f6efe6]" : "text-[#0b3d2e]"
      } ${className}`}
    >
      {children}
    </h2>
  )
}
