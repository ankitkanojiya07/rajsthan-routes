import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import { travelAgencyLd } from "@/lib/seo";

// Same typefaces as the parent site, ranthamboreroutes.com.
const plexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-serif",
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Rajasthan Tour Packages 2026–27 | RajasthanRoutes", template: "%s | RajasthanRoutes" },
  description:
    "Private Rajasthan tours with a car, driver and hand-picked hotels. Jaipur, Udaipur, Jodhpur, Jaisalmer and Ranthambore. Get a free itinerary in 24 hours.",
  applicationName: site.name,
  formatDetection: { telephone: true, email: true, address: false },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#11202a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${plexSerif.variable} ${cormorant.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] btn-dark">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <JsonLd data={travelAgencyLd()} />
      </body>
    </html>
  );
}
