import CountUp from "@/components/ui/CountUp";
import { stats } from "@/data/stats";

export default function Stats() {
  return (
    <section className="bg-navy">
      <div className="wrap grid grid-cols-2 gap-6 py-11 text-center md:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="last:col-span-2 md:last:col-span-1">
            <b className="block text-4xl font-extrabold leading-tight text-gold md:text-[42px]">
              <CountUp to={s.value} suffix={s.suffix} />
            </b>
            <span className="text-sm text-[#D5DBF0]">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}