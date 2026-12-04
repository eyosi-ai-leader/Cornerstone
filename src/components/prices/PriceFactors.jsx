import { Clock, Laptop, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { priceFactors } from "@/data/prices";

const icons = [Laptop, Users, Clock];

export default function PriceFactors() {
  return (
    <section className="section bg-cream">
      <div className="wrap">
        <SectionHeading eyebrow="Your price" title="What affects it" />
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {priceFactors.map((f, i) => {
            const Icon = icons[i];
            return (
              <div key={f.title} className="card">
                <div className="mb-4 flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-tint text-accent">
                  <Icon size={26} strokeWidth={1.8} />
                </div>
                <h3 className="mb-2 text-xl font-bold">{f.title}</h3>
                <p className="text-[15px] text-mut">{f.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}