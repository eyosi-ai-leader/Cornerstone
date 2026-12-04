import { getImages } from "@/lib/images";
import PageHeader from "@/components/ui/PageHeader";
import ServiceRows from "@/components/services/ServiceRows";
import HowItWorks from "@/components/services/HowItWorks";
import ReviewsSection from "@/components/sections/ReviewsSection";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata = {
  title: "Services | Cornerstone Language & Translation Centre",
  description:
    "Online and face-to-face Urdu lessons, translation, training, observation and supervisory lessons.",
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
      <ServiceRows images={images} />
      <HowItWorks />
      <ReviewsSection />
      <CtaBanner title="Not sure which service fits?" />
    </>
  );
}