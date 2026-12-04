import { getImages } from "@/lib/images";
import { services } from "@/data/services";
import { reviews } from "@/data/reviews";
import { quoteSteps } from "@/data/steps";
import { cn } from "@/lib/utils";
import PageHeader from "@/components/ui/PageHeader";
import Photo from "@/components/ui/Photo";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import ReviewsSection from "@/components/sections/ReviewsSection";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata = {
  title: "Services | Cornerstone Language & Translation Centre",
  description: "Online and face-to-face Urdu lessons, translation, training, observation and supervisory lessons.",
};

export default function ServicesPage() {
  const images = getImages("services");

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything you need to learn, teach and translate"
        text="Six ways we help you grow in Urdu."
      />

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

      <section className="section wrap">
        <SectionHeading eyebrow="How it works" title="Start in three steps" />
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {quoteSteps.map((s, i) => (
            <div key={s.title} className="card">
              <b className="mb-3.5 flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white">
                {i + 1}
              </b>
              <h3 className="mb-2 text-xl font-bold">{s.title}</h3>
              <p className="text-[15px] text-mut">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <ReviewsSection reviews={reviews} />

      <CtaBanner title="Not sure which service fits?" />
    </>
  );
}