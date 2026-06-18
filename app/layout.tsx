import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import SmoothScroll from "./components/SmoothScroll";
import "./globals.css";

// Body / editorial serif pairing for Cabinet Grotesk (loaded via Fontshare in <head>).
const reader = Newsreader({
  variable: "--font-reader",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Hundred — Neighborhood Wellness on S Center St, Orange NJ",
  description:
    "Hundred is a small health and wellness shop in City of Orange, New Jersey. Botanicals, clean supplements, everyday nourishment and honest guidance, kept simple. Open weekdays. Call (347) 949-0230.",
  openGraph: {
    title: "Hundred · Wellness in Orange, NJ",
    description: "A small health and wellness shop on S Center St. Botanicals, clean supplements, honest guidance.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${reader.variable} antialiased`}>
      <head>
        <link
          rel="preconnect"
          href="https://api.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,700,800,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-shell text-ink min-h-screen paper-grain">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
