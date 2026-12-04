"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// ---- speed settings (milliseconds) ----
const TYPE_SPEED = 100;
const ERASE_SPEED = 35;
const HOLD_TIME = 4000;

const styles = {
  ur: "font-urdu text-[24px] leading-[2] md:text-[28px]",
  ar: "font-arabic text-[24px] font-bold leading-[1.7] md:text-[28px]",
};

export default function TypedTagline({ lines }) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [mode, setMode] = useState("type");
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const total = Array.from(lines[index].text).length;
    let timer;

    if (mode === "type") {
      if (count < total) timer = setTimeout(() => setCount(count + 1), TYPE_SPEED);
      else timer = setTimeout(() => setMode("erase"), HOLD_TIME);
    } else if (count > 0) {
      timer = setTimeout(() => setCount(count - 1), ERASE_SPEED);
    } else {
      setIndex((index + 1) % lines.length);
      setMode("type");
    }
    return () => clearTimeout(timer);
  }, [count, mode, index, reduce, lines]);

  const line = lines[index];
  const shown = reduce ? line.text : Array.from(line.text).slice(0, count).join("");

  return (
    <p
      aria-hidden="true"
      dir={line.dir}
      lang={line.lang}
      className={cn("mt-4 min-h-[3.4rem] text-gold", styles[line.lang])}
    >
      {shown}
      <span className="caret mx-1 inline-block h-[0.8em] w-[3px] translate-y-[0.1em] bg-gold" />
    </p>
  );
}