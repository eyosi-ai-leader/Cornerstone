import { getImages } from "@/lib/images";
import { reviews } from "@/data/reviews";
import Hero from "@/components/home/Hero";
import MethodPreview from "@/components/home/MethodPreview";
import TranslationBand from "@/components/home/TranslationBand";
import GalleryPreview from "@/components/home/GalleryPreview";
import Stats from "@/components/sections/Stats";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ReviewsRail from "@/components/sections/ReviewsRail";
import CtaBanner from "@/components/sections/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function Home() {
  const [heroImage] = getImages("hero");
  const galleryImages = getImages("gallery");

  return (
    <>
      <Hero image={heroImage} />
      <Stats />

      <section className="section wrap">
        <SectionHeading
          eyebrow="Services"
          title="Everything you need to learn, teach and translate"
        />
        <div className="mt-7">
          <ServicesGrid />
        </div>
      </section>

      <MethodPreview />
      <TranslationBand />
      <GalleryPreview images={galleryImages.slice(0, 4)} />

      <section className="section bg-cream">
        <div className="wrap">
          <SectionHeading eyebrow="Reviews" title="What our students say" />
          <div className="mt-6">
            <ReviewsRail reviews={reviews} />
          </div>
          <div className="mt-5">
            <Button href="/services#reviews" variant="outline">Read all reviews</Button>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}