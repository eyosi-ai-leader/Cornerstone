import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import { team } from "@/data/team";

export default function TeamGrid() {
  return (
    <section className="section wrap">
      <SectionHeading eyebrow="Our team" title="Meet the instructors" />
      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m, i) => (
          <div key={i} className="card">
            <Photo
              src={m.photo}
              label={`PHOTO: ${m.name}`}
              alt={m.name}
              sizes="(max-width: 768px) 100vw, 25vw"
              className="mb-4 h-[240px]"
              rounded="rounded-[18px]"
            />
            <h3 className="mb-1 text-xl font-bold">{m.name}</h3>
            <p className="text-[15px] text-mut">{m.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}