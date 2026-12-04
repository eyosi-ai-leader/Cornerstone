import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export default function ServiceRows({ images = [] }) {
  return (
    <div className="wrap">
      {services.map((s, i) => (
        <div
          key={s.title}
          className="grid items-center gap-8 border-b border-line py-11 md:grid-cols-2 md:gap-12"
        >
          <Photo
            src={images[i]}
            label={`PHOTO: ${s.title.toLowerCase()}`}
            alt={s.title}
            className={cn("h-[260px] md:h-[280px]", i % 2 === 1 && "md:order-2")}
          />
          <div>
            <span className="eyebrow">0{i + 1}</span>
            <h2 className="section-title">{s.title}</h2>
            <p className="mb-5 text-mut">{s.text}</p>
            <Button href={s.href} variant="outline">Ask about this</Button>
          </div>
        </div>
      ))}
    </div>
  );
}