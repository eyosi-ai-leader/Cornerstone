import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { phases } from "@/data/phases";

export default function MethodPreview() {
  return (
    <section className="section bg-cream">
      <div className="wrap">
        <SectionHeading eyebrow="Our method" title="Six phases from first words to lifelong growth" />
        <div className="my-5 flex flex-wrap gap-2.5">
          {phases.map((p, i) => (
            <span key={p.title} className="chip">{i + 1} · {p.title}</span>
          ))}
        </div>
        <Button href="/methods">Explore the methods</Button>
      </div>
    </section>
  );
}