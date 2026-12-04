"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { phases } from "@/data/phases";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";

const hours = ["100 hours", "150 hours", "250 hours", "500 hours", "500 hours", "Lifelong"];

export default function PhaseExplorer() {
  const [i, setI] = useState(0);
  const phase = phases[i];
  const last = phases.length - 1;

  return (
    <section className="section wrap">
      <span className="eyebrow">Growing Participator Approach</span>
      <h2 className="section-title">Six phases. Tap each one.</h2>

      <div
        role="progressbar"
        aria-label="Phase progress"
        aria-valuemin={1}
        aria-valuemax={phases.length}
        aria-valuenow={i + 1}
        className="mb-6 mt-5 h-2 overflow-hidden rounded-full bg-line"
      >
        <div
          className="h-full rounded-full bg-gold transition-[width] duration-300"
          style={{ width: `${((i + 1) / phases.length) * 100}%` }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        {/* phase buttons */}
        <div className="grid content-start gap-2.5">
          {phases.map((p, k) => (
            <button
              key={p.title}
              type="button"
              onClick={() => setI(k)}
              aria-current={k === i ? "true" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-2xl border-[1.5px] px-3.5 py-3 text-left font-semibold transition",
                k === i ? "border-brand bg-brand text-white" : "border-line bg-card hover:border-brand"
              )}
            >
              <span
                className={cn(
                  "flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full font-extrabold",
                  k === i ? "bg-gold text-navy" : k < i ? "bg-gold/30 text-hd" : "bg-tint text-accent"
                )}
              >
                {k < i ? <Check size={16} /> : k + 1}
              </span>
              {p.title}
            </button>
          ))}
        </div>

        {/* phase details */}
        <div aria-live="polite">
          <div key={i} className="card fade-in grid gap-6 p-7 md:grid-cols-[1fr_200px] md:p-9">
            <div>
              <span className="eyebrow">
                Phase {i + 1} of {phases.length} · {hours[i]}
              </span>
              <h3 className="mb-3 text-[28px] font-extrabold md:text-[32px]">{phase.title}</h3>
              <p className="mb-4 text-lg text-mut">{phase.text}</p>
              <p className="mb-6 font-bold text-hd">Outcome: {phase.outcome}</p>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  disabled={i === 0}
                  onClick={() => setI(i - 1)}
                  className="disabled:pointer-events-none disabled:opacity-40"
                >
                  <ArrowLeft className="h-[18px] w-[18px]" /> Previous
                </Button>
                <Button
                  disabled={i === last}
                  onClick={() => setI(i + 1)}
                  className="disabled:pointer-events-none disabled:opacity-40"
                >
                  Next phase <ArrowRight className="h-[18px] w-[18px]" />
                </Button>
              </div>
            </div>
            <Image
              src={`/images/methods/phases/phase-${i + 1}.jpg`}
              alt={`Phase ${i + 1} book cover: ${phase.title}`}
              width={400}
              height={560}
              className="mx-auto h-auto w-full max-w-[200px] self-start rounded-xl border border-line shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}