"use client";
import { useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function Lightbox({ images, index, onClose, onChange }) {
  const count = images.length;

  useEffect(() => {
    const step = (d) => onChange((index + d + count) % count);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [index, count, onChange, onClose]);

  const btn =
    "absolute z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
    >
      <button type="button" aria-label="Close" onClick={onClose} className={`${btn} right-4 top-4`}>
        <X size={24} />
      </button>

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => { e.stopPropagation(); onChange((index - 1 + count) % count); }}
            className={`${btn} left-3 top-1/2 -translate-y-1/2 md:left-6`}
          >
            <ChevronLeft size={26} />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => { e.stopPropagation(); onChange((index + 1) % count); }}
            className={`${btn} right-3 top-1/2 -translate-y-1/2 md:right-6`}
          >
            <ChevronRight size={26} />
          </button>
        </>
      )}

      <div className="relative h-[78vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <Image
          src={images[index]}
          alt={`Cornerstone gallery photo ${index + 1}`}
          fill
          sizes="100vw"
          className="object-contain"
        />
      </div>

      <span className="absolute bottom-5 left-0 right-0 text-center text-sm font-semibold text-white/80">
        {index + 1} / {count}
      </span>
    </div>
  );
}