import Photo from "@/components/ui/Photo";
import { siteConfig } from "@/data/site";

export default function AboutStory({ image }) {
  return (
    <section className="section wrap grid items-center gap-12 md:grid-cols-2">
      <div>
        <h2 className="section-title">Our story</h2>
        <p className="mb-3.5 text-mut">
          Cornerstone Language Centre began in 2013, after the closure of Murree Language, as a
          home for highly qualified instructors in Lahore, Karachi and Islamabad.
        </p>
        <p className="mb-5 text-mut">
          Our instructors share cultural understanding as well as grammar and vocabulary, and
          mentor new team members through comprehensive training.
        </p>
        <div className="flex flex-wrap gap-3">
          {siteConfig.cities.map((c) => (
            <span key={c} className="chip">{c}</span>
          ))}
        </div>
      </div>
      <Photo
        src={image}
        label="ABOUT PHOTO"
        alt="The Cornerstone team"
        className="h-[320px] md:h-[380px]"
      />
    </section>
  );
}