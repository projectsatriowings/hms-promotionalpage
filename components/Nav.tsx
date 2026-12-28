"use client";

/**
 * Sticky glass navigation.
 * The bar starts almost invisible over the hero and gains depth —
 * a stronger frost, a teal shadow and a lit rim — as soon as the
 * page scrolls. A glowing aqua line along its bottom edge tracks
 * reading progress, like a monitor trace filling the screen.
 *
 * The site is Home + Pricing only, so every link below is a real
 * page or a real section anchor. There are no dead "#" links.
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, CalendarCheck, Menu, X } from "lucide-react";
import Logo from "./Logo";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "Screens", href: "/#screens" },
  { label: "FAQ", href: "/#faq" },
  { label: "Pricing", href: "/pricing" },
] as const;

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close the mobile menu on navigation and on Escape. */
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/pricing" ? pathname === "/pricing" : href === "/" && pathname === "/";

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-borderline/80 bg-white/95 shadow-[0_1px_0_rgba(255,255,255,1)_inset,0_18px_40px_-22px_rgba(0,46,43,0.45)] backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-canvas/90 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Atriowings HMS — home"
          className="shrink-0 rounded-2xl"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>

        {/* Desktop links, sitting in a shallow glass track. */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-borderline/80 bg-white/80 p-1.5 shadow-[inset_0_1px_2px_rgba(0,89,84,0.08),inset_0_-1px_0_rgba(255,255,255,1)] backdrop-blur lg:flex"
        >
          {LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                  active
                    ? "bg-[linear-gradient(180deg,#10A37F,#059669)] text-white shadow-[inset_0_1px_0_rgba(205,238,226,0.5),0_3px_0_rgba(0,66,62,0.55),0_12px_22px_-10px_rgba(0,89,84,0.65)]"
                    : "text-muted hover:bg-ice hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#demo"
            className="btn-3d btn-shine hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold sm:inline-flex"
          >
            <CalendarCheck className="relative z-[2] h-4 w-4" aria-hidden="true" />
            <span className="relative z-[2]">Book a Demo</span>
            <ArrowRight className="relative z-[2] h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="tile3d inline-flex h-11 w-11 items-center justify-center rounded-2xl text-primary lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Reading progress: a glowing trace filling the bottom edge. */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-[2.5px] origin-left bg-gradient-to-r from-[#005954] via-[#059669] to-[#10A37F] shadow-[0_0_12px_rgba(16,163,127,0.6)]"
      />

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-borderline/80 bg-white/90 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="space-y-1.5 px-4 py-4 sm:px-6">
              {LINKS.map((link, index) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.05, duration: 0.35 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-base font-semibold transition-colors ${
                        active
                          ? "bg-ice text-primary shadow-[inset_0_0_0_1px_#7FB5B2]"
                          : "text-ink hover:bg-ice hover:text-primary"
                      }`}
                    >
                      {link.label}
                      <ArrowRight className="h-4 w-4 text-aqua" aria-hidden="true" />
                    </Link>
                  </motion.div>
                );
              })}

              <Link
                href="/#demo"
                onClick={() => setOpen(false)}
                className="btn-3d btn-shine mt-3 flex items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-bold"
              >
                <CalendarCheck className="relative z-[2] h-4 w-4" aria-hidden="true" />
                <span className="relative z-[2]">Book a Demo</span>
              </Link>
              <p className="px-4 pb-1 pt-3 text-center text-xs text-muted">
                One system for OPD, inpatient, diagnostics, pharmacy and billing.
              </p>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
