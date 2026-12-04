import { translationStrengths } from "@/data/translation";

export default function TrackRecord() {
  return (
    <section className="section wrap grid items-center gap-12 md:grid-cols-2">
      <div>
        <h2 className="section-title">Our track record</h2>
        <p className="mb-5 text-mut">
          We have translated 11 Moody Global Campus courses for laypeople in Pakistan, along with
          many articles and booklets, and received wonderful feedback.
        </p>
        <ul className="grid gap-3">
          {translationStrengths.map((s) => (
            <li
              key={s}
              className="relative pl-8 font-semibold before:absolute before:left-0 before:top-1 before:h-5 before:w-5 before:rounded-full before:bg-gold before:content-['']"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-center gap-4">
        <div className="bubble bg-brand px-11 py-7 text-6xl text-white">A</div>
        <div className="bubble bg-gold px-11 py-7 text-6xl text-navy">文</div>
      </div>
    </section>
  );
}