import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Noto_Serif_Myanmar } from "next/font/google";
import "./globals.css";

// Self-hosted by next/font at build time (no requests to Google from the guest's phone).
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const jost = Jost({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jost", display: "swap" });
// Only downloaded when Burmese text is on the page (unicode-range).
const myanmar = Noto_Serif_Myanmar({ subsets: ["myanmar"], weight: ["400", "600"], variable: "--font-myanmar", display: "swap", preload: false });

export const metadata: Metadata = {
  // Browser auto-translation rewrites names and dates and breaks the page.
  other: { google: "notranslate" },
};

export const viewport: Viewport = {
  themeColor: "#17151f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The couple's page sets its own lang on its wrapper (en or my).
    <html lang="en" translate="no" className={`${cormorant.variable} ${jost.variable} ${myanmar.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
