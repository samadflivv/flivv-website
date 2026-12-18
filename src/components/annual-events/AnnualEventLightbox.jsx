"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import EventImage from "./EventImage";

export default function AnnualEventLightbox({ images, currentIndex, onClose, onChange, eventTitle }) {
  const shouldReduceMotion = useReducedMotion();
  const [touchStart, setTouchStart] = useState(null);
  const isOpen = currentIndex !== null && currentIndex !== undefined;
  const total = images.length;
  const currentImage = isOpen ? images[currentIndex] : null;
  const hasManyImages = total > 1;

  const goToPrevious = useCallback(() => {
    if (!hasManyImages) return;
    onChange((currentIndex - 1 + total) % total);
  }, [currentIndex, hasManyImages, onChange, total]);

  const goToNext = useCallback(() => {
    if (!hasManyImages) return;
    onChange((currentIndex + 1) % total);
  }, [currentIndex, hasManyImages, onChange, total]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") goToPrevious();
      if (event.key === "ArrowRight") goToNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrevious, isOpen, onClose]);

  const handleTouchEnd = (event) => {
    if (touchStart === null || !hasManyImages) return;

    const touchEnd = event.changedTouches[0].clientX;
    const delta = touchStart - touchEnd;

    if (Math.abs(delta) > 50) {
      if (delta > 0) goToNext();
      else goToPrevious();
    }

    setTouchStart(null);
  };

  return (
    <AnimatePresence>
      {isOpen && currentImage && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 px-4 py-6 text-white backdrop-blur-md sm:px-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${eventTitle} image viewer`}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-3 text-white/80 transition hover:bg-white hover:text-slate-950 sm:right-8 sm:top-8"
            aria-label="Close image viewer"
          >
            <X size={24} aria-hidden="true" />
          </button>

          <div className="absolute left-4 top-4 z-20 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/80 sm:left-8 sm:top-8">
            {currentIndex + 1} of {total}
          </div>

          {hasManyImages && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white hover:text-slate-950 md:block"
              aria-label="Previous image"
            >
              <ChevronLeft size={30} aria-hidden="true" />
            </button>
          )}

          <motion.div
            key={currentImage.id || currentImage.src || currentIndex}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="relative z-10 flex h-full max-h-[86vh] w-full max-w-6xl flex-col items-center justify-center gap-4"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
            onTouchEnd={handleTouchEnd}
          >
            <div className="relative h-[72vh] w-full overflow-hidden rounded-2xl bg-white/5 shadow-2xl shadow-black/40">
              <EventImage
                src={currentImage.src || currentImage}
                alt={currentImage.alt || `${eventTitle} photograph ${currentIndex + 1}`}
                className="rounded-2xl"
                imageClassName="object-contain"
                sizes="100vw"
                priority
              />
            </div>
            <p className="max-w-3xl text-center text-sm leading-6 text-white/70">
              {currentImage.alt || `${eventTitle} photograph ${currentIndex + 1}`}
            </p>

            {hasManyImages && (
              <div className="flex gap-3 md:hidden">
                <button
                  type="button"
                  onClick={goToPrevious}
                  className="rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-950"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  className="rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-950"
                >
                  Next
                </button>
              </div>
            )}
          </motion.div>

          {hasManyImages && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                goToNext();
              }}
              className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white hover:text-slate-950 md:block"
              aria-label="Next image"
            >
              <ChevronRight size={30} aria-hidden="true" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
