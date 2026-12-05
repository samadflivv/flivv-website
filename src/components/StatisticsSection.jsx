"use client";

import React, { useEffect, useRef, useState } from "react";

// Fallback data, used when the CMS is not connected or returns nothing
const fallbackStats = [
  { value: "11", label: "Projects" },
  { value: "450+", label: "Registrations Done" },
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
    <section ref={sectionRef} className="px-4 sm:px-8 md:px-6 mt-20 mb-24">
      {/* 3 columns = 2 rows for 6 stats */}
      <div className="mx-auto max-w-5xl grid grid-cols-3 text-center">
        {stats.map((stat, index) => {
          const isFirstRow = index < 3;
          const isFirstInRow = index % 3 === 0;

          return (
            <div
              key={index}
              className={[
                "flex flex-col items-center justify-center px-2 md:px-6 py-8 md:py-12",
                isFirstRow ? "border-b border-neutral-300/60" : "",
                !isFirstInRow ? "border-l border-neutral-300/60" : "",
              ].join(" ")}
            >
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-normal leading-none tabular-nums">
                <AnimatedNumber
                  targetStr={stat.value}
                  duration={1500 + index * 300}
                  delay={index * 150}
                  trigger={inView}
                />
              </h1>
              <h2 className="text-sm sm:text-base md:text-xl font-semibold mt-3 md:mt-6">
                {stat.label}
              </h2>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default StatisticsSection;