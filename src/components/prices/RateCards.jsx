import { rates } from "@/data/prices";

const fmt = (n) => n.toLocaleString("en-US");

export default function RateCards() {
  return (
    <section className="section wrap">
      <div className="grid items-stretch gap-5 md:grid-cols-2">
        <div className="card p-7">
          <h3 className="mb-2 text-xl font-bold">Average rate</h3>
          <div className="text-[44px] font-extrabold leading-tight text-accent">
            {fmt(rates.standard)} PKR <small className="text-base font-semibold text-mut">/ hour</small>
          </div>
          <p className="mt-2 text-[15px] text-mut">
            About USD {Math.round(rates.standard / rates.pkrPerUsd)} per hour, subject to current
            exchange rates.
          </p>
        </div>

        <div className="card border-2 border-gold p-7">
          <h3 className="mb-2 text-xl font-bold">With eligible discounts</h3>
          <div className="text-[44px] font-extrabold leading-tight text-accent">
            {fmt(rates.discount)} PKR <small className="text-base font-semibold text-mut">/ hour</small>
          </div>
          <p className="mt-2 text-[15px] text-mut">
            About USD {Math.round(rates.discount / rates.pkrPerUsd)} per hour.
          </p>
        </div>
      </div>
    </section>
  );
}