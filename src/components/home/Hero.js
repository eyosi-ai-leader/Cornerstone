import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { siteConfig } from "@/data/site";

export default function Hero({ image }) {
  return (
    <section className="wrap grid items-center gap-12 pb-20 pt-12 lg:grid-cols-[1.05fr_.95fr]">
      <div>
        <span className="eyebrow">
          Urdu lessons &amp; translation · {siteConfig.cities.join(" · ")}
        </span>
        <h1 className="text-[clamp(36px,5.4vw,62px)] font-extrabold leading-[1.08] tracking-tight">
          Learn Urdu through <em className="not-italic text-accent">culture</em>, stories and real conversation.
        </h1>
        <p className="lead mt-5">
          Taught by experienced instructors using the Growing Participator Approach and Modern
          Language Building. Online or face to face, for newcomers and seasoned educators alike.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <Button href="/contact" size="lg">
            Book a trial lesson <ArrowRight className="h-[18px] w-[18px]" />
          </Button>
          <Button href="/prices" variant="outline" size="lg">See prices</Button>
        </div>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <span className="chip">Est. {siteConfig.founded}</span>
          <span className="chip">Students from 25 nations</span>
          <span className="chip">Online &amp; in person</span>
        </div>
      </div>

      <div className="relative h-[420px] md:h-[480px]">
        <div className="absolute right-0 top-0 h-[270px] w-[270px] rounded-full bg-brand md:h-[360px] md:w-[360px]" />
        <div className="absolute right-[22px] top-[22px] h-[226px] w-[226px] -rotate-[20deg] rounded-full border-[10px] border-gold border-b-transparent border-l-transparent md:right-[30px] md:top-[30px] md:h-[300px] md:w-[300px]" />
        <Photo
          src={image}
          priority
          label="HERO PHOTO"
          alt="Students and a teacher in an Urdu lesson"
          rounded="rounded-[32px]"
          className="absolute bottom-0 left-0 right-[60px] top-[60px]"
        />
        <div className="bubble absolute -left-4 top-[50px] text-3xl text-accent">
          A <span className="text-base font-semibold text-hd">&nbsp;Hello</span>
        </div>
        <div className="bubble font-urdu absolute -right-1.5 top-[150px] bg-gold px-7 py-1.5 text-[34px] leading-[2] text-navy">
          سلام
        </div>
        <div className="bubble absolute bottom-7 left-7 max-w-[250px] text-[15px] font-semibold text-hd">
          <span className="text-xs tracking-[.1em] text-accent">PHASE 1</span>
          <br />“Here and Now”
          <br />
          <span className="font-medium text-mut">Toys, pictures &amp; survival phrases</span>
        </div>
      </div>
    </section>
  );
}