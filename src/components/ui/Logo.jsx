import Image from "next/image";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const glow = "drop-shadow-[0_0_5px_rgba(255,255,255,.7)]";

// onDark = true for places that are always dark (like the footer)
export default function Logo({ onDark = false, className }) {
  const { light, dark } = siteConfig.logo;
  const common = { alt: siteConfig.name, width: 700, height: 275, priority: true };

  if (onDark) {
    return <Image src={dark} {...common} className={cn("w-auto", glow, className)} />;
  }
  return (
    <>
      <Image src={light} {...common} className={cn("w-auto dark:hidden", className)} />
      <Image src={dark} {...common} className={cn("hidden w-auto dark:block", glow, className)} />
    </>
  );
}