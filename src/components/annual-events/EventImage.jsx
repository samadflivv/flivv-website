"use client";

import Image from "next/image";
import { ImageOff } from "lucide-react";
import { useState } from "react";

export default function EventImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  fit = "cover",
}) {
  const [hasError, setHasError] = useState(!src);

  if (hasError) {
    return (
      <div
        className={`relative flex h-full min-h-[220px] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-[#03045e] text-center text-white ${className}`}
      >
        <div className="absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_30%_20%,rgba(1,146,211,0.55),transparent_32%),radial-gradient(circle_at_75%_70%,rgba(255,255,255,0.18),transparent_28%)]" />
        <div className="relative z-10 flex max-w-[220px] flex-col items-center gap-3 px-6">
          <span className="rounded-full border border-white/15 bg-white/10 p-3 backdrop-blur">
            <ImageOff size={24} aria-hidden="true" />
          </span>
          <span className="text-sm font-medium text-white/80">
            Image preview unavailable
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-slate-900 ${className}`}>
      <Image
        src={src}
        alt={alt || "Flivv Developers event photograph"}
        fill
        priority={priority}
        sizes={sizes}
        className={`${fit === "contain" ? "object-contain" : "object-cover"} ${imageClassName}`}
        onError={() => setHasError(true)}
        unoptimized
      />
    </div>
  );
}
