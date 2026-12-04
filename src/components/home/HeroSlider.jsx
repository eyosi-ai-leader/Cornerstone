"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function HeroSlider({ images = [], interval = 6000 }) {
  const [current, setCurrent] = useState(0);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (images.length < 2 || reduce) return;
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % images.length), interval);
    return () => clearTimeout(timer);
  }, [current, images.length, interval, reduce]);

  return (
    <>
      {/* photos: crossfade + slow zoom */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {images.map((src, i) => (
          <div
            key={src}
            className={cn(
              "absolute inset-0 [transition:opacity_1400ms_ease,transform_8000ms_ease-out]",
              i === current ? "scale-105 opacity-100 motion-reduce:scale-100" : "scale-100 opacity-0"
            )}
          >
            <Image src={src} alt="" fill priority={i === 0} sizes="100vw" className="object-cover" />
          </div>
        ))}
      </div>

      {/* story-style progress bars */}
      {images.length > 1 && (
        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              onClick={() => setCurrent(i)}
              className="h-1.5 w-9 overflow-hidden rounded-full bg-white/45 shadow-[0_0_0_1px_rgba(0,0,0,.15)] md:w-14"
            >
              <span
                key={`${i}-${current}`}
                className={cn("block h-full bg-gold", i < current && "w-full", i > current && "w-0")}
                style={
                  i === current
                    ? reduce
                      ? { width: "100%" }
                      : { animation: `seg-fill ${interval}ms linear forwards` }
                    : undefined
                }
              />
            </button>
          ))}
        </div>
      )}
    </>
  );
}