import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { mlbStages } from "@/data/mlb";

export default function MlbStages() {
  return (
    <section className="section bg-cream">
      <div className="wrap">
        <SectionHeading eyebrow="Modern Language Building" title="Three stages of books" />
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {mlbStages.map((s) => (
            <div key={s.stage} className="rounded-[20px] border-2 border-dashed border-hd p-6">
              <span className="mb-4 block text-xs font-bold uppercase tracking-[.1em] text-accent">
                Stage {s.stage}
              </span>
              <ul className="grid gap-5">
                {s.books.map((b) => (
                  <li key={b.title} className="flex items-center gap-4">
                    <Image
                      src={b.image}
                      alt={b.title}
                      width={120}
                      height={160}
                      className="h-auto w-[84px] shrink-0 rounded-lg border border-line shadow-sm"
                    />
                    <span className="font-bold text-hd">{b.title}</span>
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