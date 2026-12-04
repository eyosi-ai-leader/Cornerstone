"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { rates } from "@/data/prices";

const fmt = (n) => n.toLocaleString("en-US");

export default function CostEstimator() {
  const [hours, setHours] = useState(rates.defaultHours);
  const [discount, setDiscount] = useState(false);

  const rate = discount ? rates.discount : rates.standard;
  const total = hours * rate;
  const usd = Math.round(total / rates.pkrPerUsd);

  return (
    <section className="wrap pb-14 md:pb-20">
      <h2 className="section-title">Estimate your cost</h2>

      <div className="mt-6 grid items-center gap-8 rounded-[28px] bg-navy p-7 text-white md:grid-cols-[1.1fr_.9fr] md:gap-10 md:p-10">
        <div>
          <label htmlFor="hours" className="mb-3 block font-bold">
            Hours of lessons: <span className="text-gold">{hours}</span>
          </label>
          <input
            id="hours"
            type="range"
            min={rates.minHours}
            max={rates.maxHours}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-gold"
          />
          <div className="mt-1 flex justify-between text-xs text-[#D5DBF0]">
            <span>{rates.minHours}</span>
            <span>{rates.maxHours}</span>
          </div>

          <label className="mt-6 flex cursor-pointer items-center gap-3 font-semibold">
            <input
              type="checkbox"
              checked={discount}
              onChange={(e) => setDiscount(e.target.checked)}
              className="h-5 w-5 accent-gold"
            />
            I qualify for a discount
          </label>
        </div>

        <div>
          <span className="text-[#D5DBF0]">Estimated total</span>
          <div aria-live="polite" className="text-[44px] font-extrabold leading-tight text-gold md:text-[52px]">
            {fmt(total)} PKR
          </div>
          <p className="mb-5 text-sm text-[#D5DBF0]">
            About USD {fmt(usd)} · estimate only
          </p>
          <Button href="/contact" variant="gold">
            Get my personalised quote <ArrowRight className="h-[18px] w-[18px]" />
          </Button>
        </div>
      </div>
    </section>
  );
}