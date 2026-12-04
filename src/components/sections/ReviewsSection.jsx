import ReviewsRail from "./ReviewsRail";
import QuoteCard from "@/components/ui/QuoteCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { reviews } from "@/data/reviews";
import { founderQuote } from "@/data/about";

export default function ReviewsSection() {
  return (
    <section id="reviews" className="section bg-cream">
      <div className="wrap">
        <SectionHeading eyebrow="Reviews" title="What our students say" />
        <div className="mt-6">
          <ReviewsRail reviews={reviews} />
        </div>
        <div className="mt-10">
          <QuoteCard quote={founderQuote} author="Mohsin Hanif · Founder" />
        </div>
      </div>
    </section>
  );
}