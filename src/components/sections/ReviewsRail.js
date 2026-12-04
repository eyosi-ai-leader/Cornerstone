"use client";
import { useEffect, useRef } from "react";
import { Star } from "lucide-react";

function ReviewCard({ r }) {
  return (
    <div className="card w-[280px] shrink-0 sm:w-[340px]">
      <div className="mb-2 flex gap-0.5" aria-label={`${r.rating} stars`}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} size={18} className={i < r.rating ? "fill-[#C98F0A] text-[#C98F0A]" : "text-line"} />
        ))}
      </div>
      <p className="text-base">{r.text}</p>
      <div className="mt-4 flex items-center gap-3">
        <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-tint font-extrabold text-accent">
          {r.name.replace("[", "")[0]}
        </span>
        <span>
          <b className="text-hd">{r.name}</b>
          <br />
          <span className="text-[13px] text-mut">{r.meta}</span>
        </span>
      </div>
    </div>
  );
}

export default function ReviewsRail({ reviews }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pos = el.scrollLeft;
    let paused = false;
    let raf;
    let timer;

    const tick = () => {
      const half = el.scrollWidth / 2;
      if (paused || half <= 0) {
        pos = el.scrollLeft;
      } else {
        pos += 0.7;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    const pause = () => { clearTimeout(timer); paused = true; };
    const resume = () => { clearTimeout(timer); timer = setTimeout(() => (paused = false), 1800); };

    const on = ["mouseenter", "touchstart", "focusin"];
    const off = ["mouseleave", "touchend", "focusout"];
    on.forEach((e) => el.addEventListener(e, pause, { passive: true }));
    off.forEach((e) => el.addEventListener(e, resume, { passive: true }));
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      on.forEach((e) => el.removeEventListener(e, pause));
      off.forEach((e) => el.removeEventListener(e, resume));
    };
  }, []);

  const fade = "linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent)";

  return (
    <div
      ref={ref}
      className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      style={{ WebkitMaskImage: fade, maskImage: fade }}
    >
      <div className="flex w-max gap-5 px-1.5 py-2">
        {reviews.map((r) => <ReviewCard key={r.id} r={r} />)}
        <div className="contents" aria-hidden="true">
          {reviews.map((r) => <ReviewCard key={`copy-${r.id}`} r={r} />)}
        </div>
      </div>
    </div>
  );
}