import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";

export default function GalleryPreview({ images = [] }) {
  const tiles = Array.from({ length: 4 }, (_, i) => images[i]);
  return (
    <section className="section wrap">
      <SectionHeading eyebrow="Gallery" title="Life at Cornerstone" />
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {tiles.map((src, i) => (
          <Photo
            key={i}
            src={src}
            label={`PHOTO ${i + 1}`}
            alt={`Cornerstone gallery photo ${i + 1}`}
            rounded="rounded-[20px]"
            sizes="(max-width: 768px) 50vw, 25vw"
            className="h-[200px]"
          />
        ))}
      </div>
      <div className="mt-6">
        <Button href="/gallery" variant="outline">View gallery</Button>
      </div>
    </section>
  );
}