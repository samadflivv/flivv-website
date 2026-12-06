"use client";

import React, { useEffect, useRef, useState } from "react";

// Fallback data, used when the CMS is not connected or returns nothing
const fallbackStats = [
  { value: "11", label: "Projects" },
  { value: "450+", label: "Registrations" },
  { value: "100+", label: "Acres Sold" },
  { value: "650+", label: "Growing Customers" },
  { value: "15+", label: "Years of Legacy" },
  { value: "5+", label: "Years of Real Estate" },
  { value: "100%", label: "Satisfaction Rate" },
];

const AnimatedNumber = ({ targetStr, duration = 2000, delay = 0, trigger = false }) => {
  const [display, setDisplay] = useState("0");
  const rafId = useRef(null);

  useEffect(() => {
    if (!trigger) return;

    const full = String(targetStr).trim();
    const numMatch = full.match(/[\d,.]+/);
    if (!numMatch) {
      setDisplay(full);
      return;
    }

    const numStr = numMatch[0].replace(/,/g, "");
    const targetNum = parseFloat(numStr);
    const suffix = full.replace(numMatch[0], "");
    // Keep leading zeros while counting (e.g. "08" counts 00 -> 01 -> ... -> 08)
    const padLength = numStr.startsWith("0") ? numStr.length : 0;

    let start = null;
    const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const step = (ts) => {
      if (!start) start = ts;
      const elapsed = ts - start - delay;
      if (elapsed < 0) {
        rafId.current = requestAnimationFrame(step);
        return;
      }

      const progress = Math.min(1, elapsed / duration);
      const current = Math.floor(targetNum * easeOutExpo(progress));

      setDisplay(String(current).padStart(padLength, "0") + suffix);

      if (progress < 1) {
        rafId.current = requestAnimationFrame(step);
      } else {
        setDisplay(numStr + suffix); // exact final value
      }
    };

    rafId.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId.current);
  }, [trigger, targetStr, duration, delay]);

  return <span>{display}</span>;
};

const StatisticsSection = ({ stats = fallbackStats }) => {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative px-4 sm:px-8 md:px-6 mt-20 mb-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* flex-wrap + justify-center keeps each row centered,
            including a short last row (4 + 3 for 7 stats) */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group w-[calc(50%-0.5rem)] md:w-[calc(25%-1.125rem)]"
            >
              <div
                className="relative h-full flex flex-col items-center justify-center text-center
                           rounded-2xl border border-neutral-200 bg-white/70 backdrop-blur-sm
                           px-4 py-8 md:py-10 shadow-sm
                           transition-all duration-300 ease-out
                           hover:-translate-y-1 hover:shadow-lg hover:border-neutral-300"
              >
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal leading-none tabular-nums bg-gradient-to-b from-neutral-900 to-neutral-500 bg-clip-text text-transparent">
                  <AnimatedNumber
                    targetStr={stat.value}
                    duration={1500 + index * 300}
                    delay={index * 150}
                    trigger={inView}
                  />
                </h1>

                {/* Accent line */}
                <span className="mt-4 h-0.5 w-8 rounded-full bg-neutral-300 transition-all duration-300 group-hover:w-14 group-hover:bg-neutral-900" />

                <h2 className="mt-4 text-sm sm:text-base md:text-lg font-semibold text-neutral-700">
                  {stat.label}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;