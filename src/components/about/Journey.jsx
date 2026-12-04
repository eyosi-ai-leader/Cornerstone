import CountUp from "@/components/ui/CountUp";
import SectionHeading from "@/components/ui/SectionHeading";
import { journey } from "@/data/about";

export default function Journey() {
  return (
    <section className="section wrap">
      <SectionHeading eyebrow="Our journey" title="From a founding idea to a global classroom" />
      <div className="mt-7 grid gap-5 md:grid-cols-3">
        {journey.map((j) => (
          <div key={j.title} className="card">
            <div className="text-[44px] font-extrabold leading-tight text-accent">
              <CountUp to={j.value} suffix={j.suffix} />
            </div>
            <h3 className="mb-2 text-xl font-bold">{j.title}</h3>
            <p className="text-[15px] text-mut">{j.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}