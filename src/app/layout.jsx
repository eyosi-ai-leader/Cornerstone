import { Plus_Jakarta_Sans, Noto_Nastaliq_Urdu, Cairo } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/providers/ThemeProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/Chatbot_AI/Chatbot";
import { SpeedInsights } from "@vercel/speed-insights/next"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["500", "700"],
  variable: "--font-nastaliq",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["600", "800"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata = {
  title: "Cornerstone Language & Translation Centre",
  description:
    "Urdu lessons and translation in Lahore, Karachi and Islamabad. Online and face to face.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${nastaliq.variable} ${cairo.variable}`}
    >
      <body>
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <Chatbot />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}