import Button from "@/components/ui/Button";

export default function TranslationBand() {
  return (
    <section className="section bg-navy text-white">
      <div className="wrap grid items-center gap-12 md:grid-cols-2">
        <div>
          <span className="eyebrow text-gold">Translation</span>
          <h2 className="section-title text-white">Translators who are also teachers</h2>
          <p className="mb-6 text-[#D5DBF0]">
            We have translated 11 Moody Global Campus courses for laypeople in Pakistan,
            alongside many articles and booklets.
          </p>
          <Button href="/translation" variant="gold">Learn more</Button>
        </div>
        <div className="flex items-center justify-center gap-4">
          <div className="bubble bg-brand px-10 py-6 text-[54px] text-white">A</div>
          <div className="bubble bg-gold px-10 py-6 text-[54px] text-navy">文</div>
        </div>
      </div>
    </section>
  );
}