import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  red: "btn-red",
  outline: "btn-outline",
  gold: "btn-gold",
};

export default function Button({
  href,
  variant = "red",
  size,
  className,
  children,
  ...props
}) {
  const classes = cn("btn", variants[variant], size === "lg" && "btn-lg", className);

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}