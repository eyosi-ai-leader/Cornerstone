import SectionHeading from "@/components/ui/SectionHeading";
import { quoteSteps } from "@/data/steps";

export default function HowItWorks({
  eyebrow = "How it works",
  title = "Start in three steps",
  steps = quoteSteps,
}) {
  return (
    <section className="section wrap">
      <SectionHeading eyebrow={eyebrow} title={title} />
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <div key={s.title} className="card">
            <b className="mb-3.5 flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white">
              {i + 1}
            </b>
            <h3 className="mb-2 text-xl font-bold">{s.title}</h3>
            <p className="text-[15px] text-mut">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}