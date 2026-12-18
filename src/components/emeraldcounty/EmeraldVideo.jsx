'use client'

import { useEffect, useRef, useState } from "react"
import { video } from "./emeraldCountyData"
import { Eyebrow, serif } from "./ui"


export default function EmeraldVideo() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  const src = (isMobile && video.mobileSrc) || video.src

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const el = videoRef.current
    if (!section || !el || !src) return
    el.muted = true
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {})
        else el.pause()
      },
      { threshold: 0.5 }
    )
    io.observe(section)
    return () => io.disconnect()
  }, [src])

  if (!video.src) {
    if (process.env.NODE_ENV === "production") return null
    return (
      <section id="video" className="flex h-[100svh] items-center justify-center bg-[#06261c] px-6 text-center text-[#f6efe6]">
        <p>Video section: set <code>video.src</code> in emeraldCountyData.js</p>
      </section>
    )
  }

  const togglePlay = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) el.play().catch(() => {})
    else el.pause()
  }

  const seekBy = (delta) => {
    const el = videoRef.current
    if (!el) return
    const d = el.duration
    el.currentTime = Number.isFinite(d) ? Math.min(Math.max(el.currentTime + delta, 0), d) : Math.max(el.currentTime + delta, 0)
  }

  const iconProps = { viewBox: "0 0 24 24", className: "h-5 w-5", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }
  const btn = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#f6efe6]/50 bg-black/30 text-[#f6efe6] backdrop-blur transition hover:border-[#d9b88f] hover:text-[#d9b88f]"

  return (
    <section id="video" ref={sectionRef} className="relative h-[100svh] w-full overflow-hidden bg-black text-[#f6efe6]">
      {/* phones: blurred full-bleed backdrop so the contained 16:9 frame never looks like a letterbox */}
      {isMobile && (
        <video
          src={src}
          muted
          loop
          autoPlay
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-2xl"
        />
      )}

      <video
        ref={videoRef}
        src={src}
        poster={video.poster || undefined}
        muted
        loop
        playsInline
        preload="metadata"
        controls={false}
        controlsList="nodownload noplaybackrate noremoteplayback"
        disablePictureInPicture
        disableRemotePlayback
        onContextMenu={(e) => e.preventDefault()}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full ${isMobile ? "object-contain" : "object-cover"}`}
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />

      {video.title && (
        <div className="pointer-events-none absolute bottom-24 left-5 right-5 sm:bottom-28 sm:left-10">
          {video.eyebrow && <Eyebrow light>{video.eyebrow}</Eyebrow>}
          <p className={`${serif.className} text-3xl sm:text-5xl`}>{video.title}</p>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-3 sm:bottom-8">
        <button onClick={() => seekBy(-10)} aria-label="Rewind 10 seconds" className={btn}>
          <svg {...iconProps}><path d="M3 12a9 9 0 109-9H8M8 3L5 6l3 3" /></svg>
        </button>
        <button onClick={togglePlay} aria-label={playing ? "Pause video" : "Play video"} className={btn}>
          <svg {...iconProps}>{playing ? <path d="M9 5v14M15 5v14" /> : <path d="M7 5l12 7-12 7z" />}</svg>
        </button>
        <button onClick={() => seekBy(10)} aria-label="Forward 10 seconds" className={btn}>
          <svg {...iconProps}><path d="M21 12a9 9 0 11-9-9h4M16 3l3 3-3 3" /></svg>
        </button>
      </div>
    </section>
  )
}