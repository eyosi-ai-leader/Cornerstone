import { BookOpen } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { mlbStages } from "@/data/mlb";

export default function MlbStages() {
  return (
    <section className="section bg-cream">
      <div className="wrap">
        <SectionHeading eyebrow="Modern Language Building" title="Three stages, three books each" />
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {mlbStages.map((s) => (
            <div key={s.stage} className="rounded-[20px] border-2 border-dashed border-hd p-6">
              <span className="mb-3 block text-xs font-bold uppercase tracking-[.1em] text-accent">
                Stage {s.stage}
              </span>
              <ul className="grid gap-2.5">
                {s.books.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 font-bold text-hd">
                    <BookOpen size={18} className="text-accent" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}