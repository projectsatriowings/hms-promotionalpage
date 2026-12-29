import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./preview.css";

export const metadata: Metadata = {
  title: "Enterprise HMS — Hospital Management Software",
  description:
    "Atriowings HMS is hospital management software for clinics and hospitals. It is used for patient registration, appointments, OPD, IPD, laboratory, radiology, pharmacy, billing, HR and reports. Patients also get a portal to view their reports and bills.",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/favicon-32x32.png?v=2", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Enterprise HMS — Hospital Management Software",
    description:
      "Hospital management software for clinics and hospitals, covering patient registration, appointments, OPD, IPD, laboratory, radiology, pharmacy, billing and a patient portal.",
    type: "website",
    images: [{ url: "/hero-3d-hospital.webp", alt: "Atriowings HMS hospital" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#005954",
  colorScheme: "only light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=2" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=2" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
