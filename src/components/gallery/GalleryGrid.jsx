"use client";
import { useCallback, useState } from "react";
import Image from "next/image";
import Photo from "@/components/ui/Photo";
import Lightbox from "./Lightbox";
import { cn } from "@/lib/utils";

// Repeating pattern: every 10 photos get a big tile and a few wide tiles
function span(i) {
  const k = i % 10;
  if (k === 0) return "col-span-2 row-span-2";
  if (k === 3 || k === 6 || k === 7) return "md:col-span-2";
  return "";
}

const grid =
  "grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[210px] md:grid-cols-4 md:gap-4";

export default function GalleryGrid({ images = [] }) {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  // no photos yet: show placeholders
  if (!images.length) {
    return (
      <div className={grid}>
        {Array.from({ length: 10 }, (_, i) => (
          <Photo
            key={i}
            label={`GALLERY ${i + 1}`}
            rounded="rounded-[20px]"
            className={cn("h-full w-full", span(i))}
          />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className={grid}>
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={`Open photo ${i + 1}`}
            onClick={() => setOpen(i)}
            className={cn("group relative overflow-hidden rounded-[20px]", span(i))}
          >
            <Image
              src={src}
              alt={`Cornerstone gallery photo ${i + 1}`}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <Lightbox images={images} index={open} onClose={close} onChange={setOpen} />
      )}
    </>
  );
}