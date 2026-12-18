import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "../styles/berij-tokens.css";
import "../styles/berij-ui.css";
import { ThemeScript } from "@/components/brand/theme-script";

// Type system (all SIL OFL 1.1, see public/fonts/LICENSES.md):
// - Open Sauce One — display, recovered from the Marco Ditto capture (/public/fonts)
// - Inter — text, used by both Marco and Finozest; loaded via next/font for full
//   glyph coverage (the captured Inter files are partial unicode-range subsets)
// - Fragment Mono — labels, recovered from the Marco Ditto capture
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Berij design system v1: geometric display face that echoes the logotype.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Berij Financial Services | Your growth starts here",
  description:
    "Berij Financial Services — online and offline stock market courses, live trading streaming, advisory and portfolio management, mutual funds, insurance, unlisted shares and pre-IPO investments, and one-to-one mentorship.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
