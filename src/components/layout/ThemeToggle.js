"use client";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Switch between light and dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-line bg-card text-hd transition duration-200 hover:rotate-12 hover:border-gold"
    >
      <Moon className="h-[22px] w-[22px] dark:hidden" />
      <Sun className="hidden h-[22px] w-[22px] dark:block" />
    </button>
  );
}