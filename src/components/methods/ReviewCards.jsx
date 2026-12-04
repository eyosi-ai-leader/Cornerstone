import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { reviews } from "@/data/reviews";

export default function ReviewCards() {
  return (
    <section className="section wrap">
      <SectionHeading eyebrow="Reviews" title="What our students say" />
      <div className="mt-6 columns-1 gap-5 md:columns-2 lg:columns-3">
        {reviews.map((r) => (
          <figure key={r.id} className="card mb-5 break-inside-avoid p-6">
            <div className="mb-3 flex items-center gap-0.5" aria-label={`${r.rating} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  size={18}
                  className={n <= r.rating ? "fill-gold text-gold" : "text-line"}
                />
              ))}
            </div>
            <blockquote className="whitespace-pre-line text-mut">{r.text}</blockquote>
            <figcaption className="mt-4 font-bold text-hd">
              {r.name}
              {r.meta ? <span className="block text-sm font-medium text-mut">{r.meta}</span> : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}