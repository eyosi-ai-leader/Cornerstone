"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Star, X } from "lucide-react";

function Stars({ rating, size = 18 }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? "fill-[#C98F0A] text-[#C98F0A]" : "text-line"}
        />
      ))}
    </div>
  );
}

function Author({ r }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-tint font-extrabold text-accent">
        {r.name.replace("[", "")[0]}
      </span>
      <span>
        <b className="text-hd">{r.name}</b>
        <br />
        <span className="text-[13px] text-mut">{r.meta}</span>
      </span>
    </div>
  );
}

function ReviewCard({ r, onOpen, decorative = false }) {
  const textRef = useRef(null);
  const [truncated, setTruncated] = useState(false);

  // Show "Read more" only when the text is actually cut off
  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const check = () => setTruncated(el.scrollHeight > el.clientHeight + 1);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [r.text]);

  return (
    <div className="card flex w-[280px] shrink-0 flex-col sm:w-[340px]">
      <Stars rating={r.rating} />

      <p ref={textRef} className="mt-2 line-clamp-4 text-base">
        {r.text}
      </p>

      <div className="mt-2 h-6">
        {truncated && (
          <button
            type="button"
            tabIndex={decorative ? -1 : 0}
            onClick={() => onOpen(r)}
            className="text-sm font-bold text-accent hover:underline"
          >
            Read more
          </button>
        )}
      </div>

      {/* mt-auto keeps the author row at the bottom, so all cards line up */}
      <div className="mt-auto pt-3">
        <Author r={r} />
      </div>
    </div>
  );
}

function ReviewModal({ r, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Review by ${r.name}`}
        onClick={(e) => e.stopPropagation()}
        className="card relative max-h-[85vh] w-full max-w-[520px] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-full p-1.5 text-mut hover:bg-tint"
        >
          <X size={20} />
        </button>
        <Stars rating={r.rating} size={20} />
        <p className="mt-3 whitespace-pre-line text-base">{r.text}</p>
        <div className="mt-5">
          <Author r={r} />
        </div>
      </div>
    </div>
  );
}

export default function ReviewsRail({ reviews }) {
  const ref = useRef(null);
  const lockedRef = useRef(false);
  const [active, setActive] = useState(null);

  // Stop auto-scroll while the popup is open
  useEffect(() => {
    lockedRef.current = !!active;
  }, [active]);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pos = el.scrollLeft;
    let paused = false;
    let raf;
    let timer;

    const tick = () => {
      const half = el.scrollWidth / 2;
      if (paused || lockedRef.current || half <= 0) {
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
    <>
      <div
        ref={ref}
        className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ WebkitMaskImage: fade, maskImage: fade }}
      >
        <div className="flex w-max gap-5 px-1.5 py-2">
          {reviews.map((r) => (
            <ReviewCard key={r.id} r={r} onOpen={setActive} />
          ))}
          <div className="contents" aria-hidden="true">
            {reviews.map((r) => (
              <ReviewCard key={`copy-${r.id}`} r={r} onOpen={setActive} decorative />
            ))}
          </div>
        </div>
      </div>

      {active && <ReviewModal r={active} onClose={() => setActive(null)} />}
    </>
  );
}