import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function CtaBanner({ title = "Ready to start with Cornerstone?" }) {
  return (
    <section className="section wrap">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-brand p-8 md:p-12">
        <h2 className="text-[28px] font-extrabold text-white md:text-[32px]">{title}</h2>
        <Button href="/contact" variant="gold" size="lg">
          Get a free quote <ArrowRight className="h-[18px] w-[18px]" />
        </Button>
      </div>
    </section>
  );
}