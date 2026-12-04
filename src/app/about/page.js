import { getImages } from "@/lib/images";
import { siteConfig } from "@/data/site";
import { team } from "@/data/team";
import { journey, beliefs } from "@/data/about";
import PageHeader from "@/components/ui/PageHeader";
import Photo from "@/components/ui/Photo";
import CountUp from "@/components/ui/CountUp";
import QuoteCard from "@/components/ui/QuoteCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Stats from "@/components/sections/Stats";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata = {
  title: "About | Cornerstone Language & Translation Centre",
  description: "Founded in 2013 by Mohsin Hanif. Highly qualified Urdu instructors in Lahore, Karachi and Islamabad.",
};

export default function AboutPage() {
  const [aboutImage] = getImages("about");
  const teamImages = getImages("team");

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A cornerstone for language and culture"
        text="Founded in 2013 by Mohsin Hanif, bringing highly qualified instructors together across Pakistan."
      />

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
            {siteConfig.cities.map((c) => <span key={c} className="chip">{c}</span>)}
          </div>
        </div>
        <Photo src={aboutImage} label="ABOUT PHOTO" alt="The Cornerstone team" className="h-[320px] md:h-[380px]" />
      </section>

      <Stats />

      <section className="section wrap">
        <SectionHeading eyebrow="Our journey" title="From a founding idea to a global classroom" />
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {journey.map((j) => (
            <div key={j.title} className="card">
              <div className="text-[44px] font-extrabold leading-tight text-accent">
                <CountUp to={j.value} suffix={j.suffix} />
              </div>
              <h3 className="mb-2 text-xl font-bold">{j.title}</h3>
              <p className="text-[15px] text-mut">{j.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-cream">
        <div className="wrap grid items-center gap-12 md:grid-cols-2">
          <QuoteCard quote="Culture helps to understand the language." author="Mohsin Hanif · Founder" />
          <div>
            <h2 className="section-title">What we believe</h2>
            <ul className="mt-5 grid gap-3">
              {beliefs.map((b) => (
                <li
                  key={b}
                  className="relative pl-8 font-semibold before:absolute before:left-0 before:top-1 before:h-5 before:w-5 before:rounded-full before:bg-gold before:content-['']"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <SectionHeading eyebrow="Our team" title="Meet the instructors" />
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {team.map((m, i) => (
            <div key={i} className="card">
              <Photo
                src={teamImages[i]}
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

      <CtaBanner title="Ready to start learning Urdu?" />
    </>
  );
}