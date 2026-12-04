import { getImages } from "@/lib/images";
import Hero from "@/components/home/Hero";
import ServicesIntro from "@/components/home/ServicesIntro";
import MethodPreview from "@/components/home/MethodPreview";
import TranslationBand from "@/components/home/TranslationBand";
import GalleryPreview from "@/components/home/GalleryPreview";
import ReviewsPreview from "@/components/home/ReviewsPreview";
import Stats from "@/components/sections/Stats";
import CtaBanner from "@/components/sections/CtaBanner";

export default function Home() {
  const heroImages = getImages("hero");
  const galleryImages = getImages("gallery").slice(0, 4);

  return (
    <>
      <Hero images={heroImages} />
      <Stats />
      <ServicesIntro />
      <MethodPreview />
      <TranslationBand />
      <GalleryPreview images={galleryImages} />
      <ReviewsPreview />
      <CtaBanner />
    </>
  );
}