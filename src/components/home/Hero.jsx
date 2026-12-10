import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import HeroSlider from "./HeroSlider";
import TypedTagline from "./TypedTagline";
import { translations } from "@/data/hero";

export default function Hero({ images = [] }) {
  return (
    <section className="relative isolate flex min-h-[700px] items-end overflow-hidden bg-[#0A1A44] lg:min-h-[640px] lg:items-center">
      <HeroSlider images={images} />

      {/* navy panel fading into the photo (see .hero-navy in globals.css) */}
      <div className="hero-navy absolute inset-0 z-[1]" />

      {/* crimson + gold corner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 130"
        className="pointer-events-none absolute bottom-0 right-0 z-[2] w-[200px] md:w-[360px] lg:w-[420px]"
      >
        <path d="M120 130 C220 110 330 70 400 0 L400 22 C340 85 230 125 170 130 Z" fill="#E6A91A" />
        <path d="M170 130 C230 125 340 85 400 22 L400 130 Z" fill="#A3112B" />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pb-16 pt-[300px] md:px-7 lg:py-20">
        <div className="max-w-[640px]">
          <h1 className="text-[clamp(40px,5.6vw,72px)] font-extrabold leading-[1.06] tracking-tight text-white">
            Learn the Language 
            <br />
            and explore the Culture.
          </h1>

          <span className="mt-5 block h-1 w-20 rounded-full bg-gold" />

          <TypedTagline lines={translations} />

          <p className="mt-3 max-w-lg text-lg text-white/90 md:text-xl">
            Urdu lessons and professional translation that connect people, cultures and
            opportunities.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button href="/contact" variant="gold" size="lg">
              Get a Quote <ArrowRight className="h-[18px] w-[18px]" />
            </Button>
            <Button
              href="/services"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-navy"
            >
              Explore Services <ArrowRight className="h-[18px] w-[18px]" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}