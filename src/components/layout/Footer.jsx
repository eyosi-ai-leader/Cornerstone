import Logo from "@/components/ui/Logo";
import Link from "next/link";
import { navLinks, siteConfig } from "@/data/site";

// Cached so the build doesn't fail on `new Date()` (Cache Components is enabled)
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="bg-[#0E1B40] py-12 text-sm text-[#C6CEE8]">
      <div className="wrap grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo onDark className="h-[52px]" />
          <p className="mt-4 max-w-xs">
            {siteConfig.tagline} in {siteConfig.cities.join(", ")}. Online and face to face
            since {siteConfig.founded}.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-base font-bold text-white">Explore</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 font-semibold">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="hover:text-gold">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-base font-bold text-white">Contact</h3>
          <p>Phone: {siteConfig.contact.phone}</p>
          <p>Email: {siteConfig.contact.email}</p>
          <p>{siteConfig.cities.join(" · ")}</p>
        </div>
      </div>

      <div className="wrap mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
        <p>
          © <CurrentYear /> {siteConfig.name}
        </p>
        <p>
          Developer:{" "}
          <a
            href="https://eyosiyas-portifolio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white hover:text-gold"
          >
            Eyosiyas H/michael
          </a>
          {" · "}
          <a
            href="mailto:eyosiyas.tesema.ai@gmail.com"
            className="hover:text-gold"
          >
            eyosiyas.tesema.ai@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
}