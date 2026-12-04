import Link from "next/link";
import { services } from "@/data/services";

export default function ServicesGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {services.map(({ title, text, icon: Icon, href }) => (
        <Link
          key={title}
          href={href}
          className="card block transition duration-200 hover:-translate-y-1 hover:border-brand"
        >
          <div className="mb-4 flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-tint text-accent">
            <Icon size={26} strokeWidth={1.8} />
          </div>
          <h3 className="mb-2 text-xl font-bold">{title}</h3>
          <p className="text-[15px] text-mut">{text}</p>
        </Link>
      ))}
    </div>
  );
}