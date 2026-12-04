"use client";
import { ThemeProvider as NextThemes } from "next-themes";

export default function ThemeProvider({ children }) {
  return (
    <NextThemes
      attribute="data-theme"
      defaultTheme="light"
      enableSystem={false}
      storageKey="cl_theme"
    >
      {children}
    </NextThemes>
  );
}