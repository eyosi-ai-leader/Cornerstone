"use client";
import { useEffect, useState } from "react";
import Logo from "@/components/ui/Logo"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // close the mobile menu whenever the page changes
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="relative mx-auto flex max-w-[1200px] items-center gap-4 px-5 py-2.5 md:px-7">
        <Link href="/" aria-label={siteConfig.name} className="shrink-0">
          <Logo className="h-[46px] sm:h-[54px]" />
        </Link>

        {/* Desktop menu */}
        <nav
          aria-label="Main"
          className="ml-auto hidden items-center gap-1 text-[14.5px] font-semibold min-[1180px]:flex"
        >
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3 py-2 transition",
                  active ? "bg-brand text-white" : "hover:bg-tint"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Buttons on the right */}
        <div className="ml-auto flex items-center gap-2.5 min-[1180px]:ml-0">
          <ThemeToggle />
          <Button
            href="/contact"
            variant="gold"
            className="cta-pulse hidden min-h-[52px] gap-2.5 px-6 text-base font-extrabold sm:inline-flex"
          >
            Get a free quote <ArrowRight className="h-[18px] w-[18px]" />
          </Button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex h-12 w-12 items-center justify-center rounded-[14px] border-[1.5px] border-line bg-card text-hd min-[1180px]:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav
            aria-label="Mobile"
            className="absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-line bg-bg px-5 pb-5 pt-3 font-semibold shadow-lg min-[1180px]:hidden"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2.5",
                    active ? "bg-brand text-white" : "hover:bg-tint"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Button href="/contact" variant="gold" size="lg" className="mt-3 w-full">
              Get a free quote <ArrowRight className="h-[18px] w-[18px]" />
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}