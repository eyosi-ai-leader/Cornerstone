import { getImages } from "@/lib/images";
import PageHeader from "@/components/ui/PageHeader";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata = {
  title: "Gallery | Cornerstone Language & Translation Centre",
  description: "Classrooms, culture and community at Cornerstone Language & Translation Centre.",
};

export default function GalleryPage() {
  const images = getImages("gallery");

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Life at Cornerstone"
        text="Classrooms, culture and community."
      />
      <section className="section wrap">
        <GalleryGrid images={images} />
      </section>
      <CtaBanner title="Ready to join our classroom?" />
    </>
  );
}