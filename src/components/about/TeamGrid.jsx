import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { team } from "@/data/team";

export default function TeamGrid({ images = [] }) {
  return (
    <section className="section wrap">
      <SectionHeading eyebrow="Our team" title="Meet the instructors" />
      <div className="mt-7 grid gap-5 md:grid-cols-3">
        {team.map((m, i) => (
          <div key={i} className="card">
            <Photo
              src={images[i]}
              label={`PHOTO: instructor ${i + 1}`}
              alt={m.name}
              sizes="(max-width: 768px) 100vw, 33vw"
              className="mb-4 h-[240px]"
              rounded="rounded-[18px]"
            />
            <h3 className="mb-1 text-xl font-bold">{m.name}</h3>
            <p className="text-[15px] text-mut">{m.role} · {m.city}</p>
          </div>
        ))}
      </div>
    </section>
  );
}