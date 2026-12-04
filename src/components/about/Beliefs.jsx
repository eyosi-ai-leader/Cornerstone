import QuoteCard from "@/components/ui/QuoteCard";
import { beliefs } from "@/data/about";

export default function Beliefs() {
  return (
    <section className="section bg-cream">
      <div className="wrap grid items-center gap-12 md:grid-cols-2">
        <QuoteCard quote="Culture helps to understand the language." author="Mohsin Hanif · Founder" />
        <div>
          <h2 className="section-title">What we believe</h2>
          <ul className="mt-5 grid gap-3">
            {beliefs.map((b) => (
              <li
                key={b}
                className="relative pl-8 font-semibold before:absolute before:left-0 before:top-1 before:h-5 before:w-5 before:rounded-full before:bg-gold before:content-['']"
              >
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}