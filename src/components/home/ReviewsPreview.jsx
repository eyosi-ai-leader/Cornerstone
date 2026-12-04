import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import ReviewsRail from "@/components/sections/ReviewsRail";
import { reviews } from "@/data/reviews";

export default function ReviewsPreview() {
  return (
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
  );
}