import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import type { ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

/**
 * Type system: Sora for display (geometric, clinical, a little
 * futuristic), Inter for everything people actually read.
 * Self-hosted by next/font — no layout shift, no external request.
 */
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * EDIT HERE: set metadataBase to the real domain before launch,
 * e.g. new URL("https://atriowings.example") — social preview
 * images are resolved against it.
 */
export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Atriowings HMS — Hospital Management Software",
  description:
    "Atriowings HMS runs the whole hospital on one patient record: OPD queue and appointments, EMR, IPD bed board, ICU and OT, laboratory and radiology, pharmacy, billing and insurance, HR, audit and a patient portal — for clinics, hospitals and multi-branch groups.",
  keywords: [
    "hospital management software",
    "HMS software",
    "hospital information system",
    "OPD management software",
    "IPD bed management",
    "EMR software India",
    "hospital billing software",
    "pharmacy management software",
    "laboratory information system",
    "multi-branch hospital software",
    "Atriowings HMS",
  ],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Healthcare software",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.name,
    title: "Atriowings HMS — Hospital Management Software",
    description:
      "OPD to discharge, diagnostics to pharmacy, billing to governance — one system, one patient record. See the real screens and book a demo.",
    images: [
      {
        url: "/hero-hospital.webp",
        alt: "Atriowings HMS — hospital management software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atriowings HMS — Hospital Management Software",
    description:
      "One system for OPD, inpatient, EMR, diagnostics, pharmacy, billing and governance.",
    images: ["/hero-hospital.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#002E2B",
  colorScheme: "only light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" style={{ colorScheme: "only light" }}>
      <body
        className={`${sora.variable} ${inter.variable} bg-canvas font-sans text-ink antialiased`}
      >
        {/* Keyboard visitors can jump straight past the navigation. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#059669] focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
