/**
 * Footer — the deep-teal theatre the site closes on.
 * A glowing ECG trace runs across the top edge, the wordmark is
 * watermarked into the background, and every link points at a
 * real page or section (the site is Home + Pricing only).
 *
 * Contact details come from lib/site-config.ts — edit them there.
 * This is a server component, so the year is rendered once on the
 * server and can never cause a hydration mismatch.
 */

import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Logo from "./Logo";
import { EcgLine } from "./ui";
import { siteConfig } from "@/lib/site-config";

const PRODUCT = [
  { label: "Features", href: "/#features" },
  { label: "Product screens", href: "/#screens" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
] as const;

const COMPANY = [
  { label: "Home", href: "/" },
  { label: "Pricing", href: "/pricing" },
  { label: "Book a Demo", href: "/#demo" },
  { label: "Questions & answers", href: "/#faq" },
] as const;

function Column({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.26em] text-aqua">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={`${title}-${link.label}`}>
            <Link
              href={link.href}
              className="group inline-flex items-center gap-2 text-sm font-medium text-mint/75 transition-colors hover:text-white"
            >
              <span className="h-px w-0 bg-aqua transition-all duration-300 group-hover:w-4" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const telHref = `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`;

  return (
    <footer className="mesh-dark relative overflow-hidden text-white">
      {/* Clinical grid + breathing light behind everything. */}
      <div className="grid-lines-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="breathe pointer-events-none absolute -top-32 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-aqua/20 blur-3xl"
        aria-hidden="true"
      />

      {/* The heartbeat the page ends on. */}
      <div className="relative">
        <div className="glow-line" aria-hidden="true" />
        <EcgLine className="mx-auto h-14 w-full max-w-5xl text-aqua opacity-80" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          {/* Brand */}
          <div>
            <Link href="/" aria-label="Atriowings HMS — home" className="inline-block rounded-2xl">
              <Logo dark />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mint/70">
              One hospital management system for the whole building — OPD and
              inpatient care, EMR, laboratory and radiology, pharmacy, billing
              and insurance, HR and governance — on a single patient record.
            </p>
            <Link
              href="/#demo"
              className="btn-shine group mt-7 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,#d5ffff,#5dc1b9)] px-5 py-3 text-sm font-bold text-ink shadow-[inset_0_1px_0_rgba(255,255,255,1),0_5px_0_rgba(0,89,84,0.9),0_22px_40px_-14px_rgba(93,193,185,0.9)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0.5"
            >
              <span className="relative z-[2]">Book a Demo</span>
              <ArrowRight
                className="relative z-[2] h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <Column title="Product" links={PRODUCT} />
          <Column title="Company" links={COMPANY} />

          {/* Contact — values from lib/site-config.ts (placeholders for now). */}
          <div>
            <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.26em] text-aqua">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-start gap-3 text-mint/75 transition-colors hover:text-white"
                >
                  <span className="glass-dark flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-aqua">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="pt-2 font-medium">{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={telHref}
                  className="group flex items-start gap-3 text-mint/75 transition-colors hover:text-white"
                >
                  <span className="glass-dark flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-aqua">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="pt-2 font-medium">{siteConfig.phone}</span>
                </a>
              </li>
              {siteConfig.whatsapp ? (
                <li>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 text-mint/75 transition-colors hover:text-white"
                  >
                    <span className="glass-dark flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-aqua">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="pt-2 font-medium">Chat on WhatsApp</span>
                  </a>
                </li>
              ) : null}
              <li className="flex items-start gap-3 text-mint/75">
                <span className="glass-dark flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-aqua">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="pt-2 font-medium leading-relaxed">{siteConfig.address}</span>
              </li>
            </ul>
            {/* EDIT HERE: remove this note once real details are in site-config.ts */}
            <p className="mt-5 text-xs italic text-mint/45">
              Contact details are placeholders, to be updated.
            </p>
          </div>
        </div>

        {/* Watermark wordmark, cut off by the bottom bar. */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-14 select-none overflow-hidden text-center font-display text-[13.5vw] font-bold leading-[0.78] tracking-tight text-mint/[0.06] lg:text-[9.5rem]"
        >
          Atriowings
        </div>

        <div className="relative -mt-4 flex flex-col items-center justify-between gap-4 border-t border-aqua/20 pt-7 text-xs text-mint/55 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-aqua" aria-hidden="true" />
            Hospital management software for clinics, hospitals and groups.
          </p>
          <nav aria-label="Footer" className="flex items-center gap-5 font-semibold">
            <Link href="/" className="text-mint/70 transition-colors hover:text-white">
              Home
            </Link>
            <Link href="/pricing" className="text-mint/70 transition-colors hover:text-white">
              Pricing
            </Link>
            <Link href="/#demo" className="text-aqua transition-colors hover:text-mint">
              Book a Demo
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
