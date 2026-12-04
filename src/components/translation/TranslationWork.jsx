import CountUp from "@/components/ui/CountUp";
import SectionHeading from "@/components/ui/SectionHeading";
import { translationWork } from "@/data/translation";

export default function TranslationWork() {
  return (
    <section className="section bg-cream">
      <div className="wrap">
        <SectionHeading eyebrow="What we translate" title="Courses, articles and booklets" />
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {translationWork.map((w) => (
            <div key={w.label} className="card">
              <div className="text-[44px] font-extrabold leading-tight text-accent">
                {w.value ? <CountUp to={w.value} /> : w.big}
              </div>
              <h3 className="mb-2 text-xl font-bold">{w.label}</h3>
              <p className="text-[15px] text-mut">
                Translated with strong grammar and clear structure.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}