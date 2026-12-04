import SectionHeading from "@/components/ui/SectionHeading";
import ServicesGrid from "@/components/sections/ServicesGrid";

export default function ServicesIntro() {
  return (
    <section className="section wrap">
      <SectionHeading
        eyebrow="Services"
        title="Everything you need to learn, teach and translate"
      />
      <div className="mt-7">
        <ServicesGrid />
      </div>
    </section>
  );
}