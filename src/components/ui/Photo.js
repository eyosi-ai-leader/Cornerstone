import Image from "next/image";
import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Photo({
  src,
  alt = "",
  label = "PHOTO",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  rounded = "rounded-[26px]",
  className,
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        rounded,
        !src && "photo-ph flex flex-col items-center justify-center gap-1.5 p-4 text-center text-sm font-bold",
        className
      )}
    >
      {src ? (
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      ) : (
        <>
          <Camera className="h-9 w-9" strokeWidth={1.6} />
          <span>[{label}]</span>
        </>
      )}
    </div>
  );
}