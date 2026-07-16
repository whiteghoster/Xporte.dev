import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Xporte — India's Premium Manufacturing Network",
    template: "%s | Xporte",
  },
  description:
    "Xporte connects verified Indian manufacturers with global enterprise buyers through institutional-grade verification, transparent pricing, and end-to-end export management.",
  keywords: ["B2B sourcing", "India manufacturing", "export suppliers", "RFQ", "wholesale India", "verified exporters"],
  openGraph: {
    type: "website",
    siteName: "Xporte",
    title: "Xporte — India's Premium Manufacturing Network",
    description:
      "Connect with verified Indian supply partners. Institutional-grade verification, transparent pricing, and end-to-end export management.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Xporte — India's Premium Manufacturing Network",
    description: "Connect with verified Indian supply partners for global enterprise sourcing.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Xporte",
    url: SITE_URL,
    description: "B2B sourcing platform connecting verified Indian manufacturers with global enterprise buyers.",
  };

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans">
        {/* eslint-disable-next-line react/no-danger */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
