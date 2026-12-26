"use client";

/**
 * The Product Stage — a cinematic, manual-only 3D coverflow of the ten
 * real Atriowings HMS screenshots. No auto-rotation: the visitor drives
 * it with filters, arrows, keyboard, drag, or the thumbnail rail.
 * Clicking the centre screen opens it flat and full-size in a lightbox.
 */

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  MousePointerClick,
  X,
} from "lucide-react";
import { EcgLine, Reveal, SectionHead } from "@/components/ui";

type Category =
  | "Overview"
  | "Clinical"
  | "Diagnostics & Pharmacy"
  | "Billing & Records"
  | "Role Dashboards";

type Screen = {
  src: string;
  title: string;
  caption: string;
  categories: Category[];
  bullets: [string, string, string];
};

const FILTERS: ("All 10 Screens" | Category)[] = [
  "All 10 Screens",
  "Overview",
  "Clinical",
  "Diagnostics & Pharmacy",
  "Billing & Records",
  "Role Dashboards",
];

const SCREENS: Screen[] = [
  {
    src: "/screens/01-admin-dashboard.png",
    title: "Admin Dashboard",
    caption:
      "The whole hospital at a glance — today's flow, occupancy and collections on one calm screen, before the first meeting of the day.",
    categories: ["Overview", "Role Dashboards"],
    bullets: [
      "Live OPD, admission and bed-occupancy picture for the day",
      "Revenue and pending-billing signals without opening a report",
      "Branch-aware view, so each facility sees only its own numbers",
    ],
  },
  {
    src: "/screens/02-master-patient-index.png",
    title: "Master Patient Index",
    caption:
      "One patient, one MRN, one history. Every visit, report and bill hangs off a single, searchable identity — no duplicate files at the front desk.",
    categories: ["Clinical", "Billing & Records"],
    bullets: [
      "Single MRN across OPD, IPD, lab, pharmacy and billing",
      "Fast search by name, MRN or mobile at registration",
      "Visit history and documents gathered on one patient record",
    ],
  },
  {
    src: "/screens/03-appointments-schedules.png",
    title: "Appointments & Schedules",
    caption:
      "Doctor schedules, slots and the live queue in one place — so the waiting room runs on tokens, not on shouting names.",
    categories: ["Overview", "Clinical"],
    bullets: [
      "Doctor-wise slots with walk-ins folded into the same queue",
      "Queue tokens that move patients from waiting to consultation",
      "Reschedules and no-shows visible to the front desk instantly",
    ],
  },
  {
    src: "/screens/04-clinical-laboratory.png",
    title: "Clinical Laboratory",
    caption:
      "From order to sample to verified report, every test carries its status with it — nothing sits in a tray wondering where it belongs.",
    categories: ["Diagnostics & Pharmacy"],
    bullets: [
      "Sample collection, processing and verification in one pipeline",
      "Abnormal values flagged against reference ranges",
      "Verified reports flow straight back to the doctor and patient record",
    ],
  },
  {
    src: "/screens/05-doctor-dashboard.png",
    title: "Doctor Dashboard",
    caption:
      "The consulting room, digitised: today's queue, the patient in front of you, and their full history — without hunting through paper files.",
    categories: ["Clinical", "Role Dashboards"],
    bullets: [
      "SOAP consultation notes structured for fast, consistent entry",
      "Prescriptions, lab orders and follow-ups from one screen",
      "Past visits, reports and allergies a glance away",
    ],
  },
  {
    src: "/screens/06-nurse-dashboard.png",
    title: "Nurse Dashboard",
    caption:
      "Ward work organised around the bed board — who needs vitals, whose medicine is due, and which bed just freed up.",
    categories: ["Clinical", "Role Dashboards"],
    bullets: [
      "Live bed board across wards, rooms and ICU",
      "Vitals charting and nursing tasks tied to each admission",
      "Medicine administration due-lists from doctor's orders",
    ],
  },
  {
    src: "/screens/07-pharmacist-dashboard.png",
    title: "Pharmacy & Dispensing",
    caption:
      "Prescriptions arrive as a dispensing queue; stock leaves by expiry, not by guesswork. The counter stays fast and the shelf stays honest.",
    categories: ["Diagnostics & Pharmacy", "Role Dashboards"],
    bullets: [
      "FEFO dispensing — first-expiry, first-out, batch by batch",
      "Prescription queue direct from the consulting room",
      "Low-stock and near-expiry alerts before they become problems",
    ],
  },
  {
    src: "/screens/08-revenue-billing.png",
    title: "Revenue & Billing",
    caption:
      "OPD bills, IPD running bills, deposits and dues — every rupee traceable from the service that created it to the receipt that closed it.",
    categories: ["Billing & Records"],
    bullets: [
      "GST-ready invoices with service-wise breakup",
      "Deposits, part-payments, refunds and outstanding dues tracked",
      "Day collections reconciled by counter and payment mode",
    ],
  },
  {
    src: "/screens/09-medical-documents.png",
    title: "Medical Documents",
    caption:
      "Discharge summaries, reports and certificates generated from the record itself — consistent formats, no re-typing, no lost files.",
    categories: ["Billing & Records", "Clinical"],
    bullets: [
      "Discharge summaries built from the admission record",
      "Reports and certificates in consistent hospital formats",
      "Every document filed against the patient's MRN",
    ],
  },
  {
    src: "/screens/10-opd-overview.png",
    title: "OPD Overview",
    caption:
      "The outpatient day as a living board — registrations, waiting, in-consultation and completed, department by department.",
    categories: ["Overview", "Clinical"],
    bullets: [
      "Department-wise OPD load visible in real time",
      "Token status from registration to consultation complete",
      "Bottlenecks spotted while there is still time to fix them",
    ],
  },
];

function BrowserFrame({
  screen,
  priority = false,
  dim = false,
}: {
  screen: Screen;
  priority?: boolean;
  dim?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/20 bg-ink shadow-depth">
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.06] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-emergency/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
        </span>
        <span className="mx-auto hidden max-w-[70%] truncate rounded-full bg-ink/60 px-4 py-1 text-[11px] font-medium tracking-wide text-mint/80 sm:block">
          Atriowings HMS · {screen.title}
        </span>
        <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-aqua shadow-glow sm:ml-0" aria-hidden />
      </div>
      <div className="relative aspect-[1366/768] w-full bg-canvas">
        <Image
          src={screen.src}
          alt={`Atriowings HMS — ${screen.title} screenshot (demo hospital, sample data)`}
          fill
          sizes="(max-width: 768px) 94vw, (max-width: 1280px) 74vw, 900px"
          priority={priority}
          draggable={false}
          className={`select-none object-cover object-top ${dim ? "opacity-70" : ""}`}
        />
        {dim && (
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
        )}
      </div>
    </div>
  );
}

export default function Screens() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All 10 Screens");
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const dragged = useRef(false);

  const visible = useMemo(
    () =>
      filter === "All 10 Screens"
        ? SCREENS
        : SCREENS.filter((s) => s.categories.includes(filter)),
    [filter],
  );
  const safeIndex = Math.min(index, visible.length - 1);
  const current = visible[safeIndex];
  const prevScreen = visible[(safeIndex - 1 + visible.length) % visible.length];
  const nextScreen = visible[(safeIndex + 1) % visible.length];

  const go = useCallback(
    (dir: 1 | -1) =>
      setIndex((i) => (Math.min(i, visible.length - 1) + dir + visible.length) % visible.length),
    [visible.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const choose = (f: (typeof FILTERS)[number]) => {
    setFilter(f);
    setIndex(0);
  };

  return (
    <section id="screens" className="mesh-dark relative overflow-hidden bg-ink py-10 text-white sm:py-14">
      {/* aqua ECG horizon + stage light */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-24 h-96 w-[56rem] -translate-x-1/2 rounded-full bg-aqua/15 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-primary/60 blur-3xl" />
        <div className="absolute -right-40 top-1/3 h-80 w-80 rounded-full bg-hover/25 blur-3xl" />
        <EcgLine className="absolute left-0 top-16 h-16 w-full text-aqua/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          dark
          eyebrow="The real product"
          title="Ten screens from the real product."
          sub="Not mockups — the actual Atriowings HMS, shown with a demo hospital and sample data. Step through it the way your team would work through a day."
        />

        {/* category filters */}
        <Reveal className="mt-10">
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter screenshots">
            {FILTERS.map((f) => {
              const active = f === filter;
              const count = f === "All 10 Screens" ? SCREENS.length : SCREENS.filter((s) => s.categories.includes(f)).length;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => choose(f)}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                    active
                      ? "bg-gradient-to-b from-aqua to-hover text-ink shadow-glow"
                      : "border border-white/15 bg-white/[0.05] text-mint/85 backdrop-blur hover:-translate-y-0.5 hover:border-aqua/50 hover:text-white"
                  }`}
                >
                  {f}
                  <span className={`ml-2 rounded-full px-1.5 py-0.5 text-[11px] font-bold ${active ? "bg-ink/15 text-ink" : "bg-white/10 text-aqua"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* ---- 3D coverflow stage ---- */}
        <div className="relative mt-8 [perspective:1700px] sm:px-2 lg:px-4">
          {/* floor glow / pedestal */}
          <div className="pointer-events-none absolute inset-x-8 -bottom-4 h-16 rounded-[100%] bg-aqua/25 blur-2xl" aria-hidden />
          <div className="pointer-events-none absolute inset-x-24 -bottom-1 h-px bg-gradient-to-r from-transparent via-aqua/70 to-transparent" aria-hidden />

          <div className="relative flex items-center justify-center gap-4 lg:gap-[2%]">
            {/* left side screen — flex item so it never clips or hides under center */}
            {visible.length > 1 && (
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={`Previous screen: ${prevScreen.title}`}
                className="hidden w-[20%] shrink-0 cursor-pointer text-left transition-opacity hover:opacity-100 lg:block"
                style={{
                  transform: "rotateY(14deg) scale(0.96)",
                  transformOrigin: "center",
                  opacity: 0.88,
                }}
              >
                <BrowserFrame screen={prevScreen} dim />
                <span className="mt-2 block break-words px-1 text-center text-[11px] font-semibold leading-snug text-aqua">
                  ← {prevScreen.title}
                </span>
              </button>
            )}

            {/* centre screen */}
            <div className="relative z-10 w-full sm:w-[90%] lg:w-[56%] shrink-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.src}
                  initial={{ opacity: 0, rotateY: 10, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, rotateY: 0, y: 0, scale: 1 }}
                  exit={{ opacity: 0, rotateY: -8, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformStyle: "preserve-3d" }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.14}
                  onDrag={(_, info) => {
                    if (Math.abs(info.offset.x) > 6) dragged.current = true;
                  }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -70) go(1);
                    else if (info.offset.x > 70) go(-1);
                    window.setTimeout(() => (dragged.current = false), 80);
                  }}
                  className="group relative cursor-grab active:cursor-grabbing"
                >
                  <div className="rounded-2xl shadow-glow">
                    <BrowserFrame screen={current} priority={safeIndex === 0} />
                  </div>
                  <button
                    type="button"
                    aria-label={`Open ${current.title} full size`}
                    onClick={() => {
                      if (!dragged.current) setLightbox(true);
                    }}
                    className="absolute inset-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
                  >
                    <span className="glass absolute bottom-4 right-4 flex translate-y-1 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold text-ink opacity-0 shadow-depth transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5 text-primary" /> View full size
                    </span>
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* right side screen — flex item so it never clips or hides under center */}
            {visible.length > 1 && (
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={`Next screen: ${nextScreen.title}`}
                className="hidden w-[20%] shrink-0 cursor-pointer text-right transition-opacity hover:opacity-100 lg:block"
                style={{
                  transform: "rotateY(-14deg) scale(0.96)",
                  transformOrigin: "center",
                  opacity: 0.88,
                }}
              >
                <BrowserFrame screen={nextScreen} dim />
                <span className="mt-2 block break-words px-1 text-center text-[11px] font-semibold leading-snug text-aqua">
                  {nextScreen.title} →
                </span>
              </button>
            )}
          </div>

          {/* arrows */}
          <div className="relative z-20 mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous screen"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-white/[0.07] text-mint backdrop-blur transition hover:-translate-x-0.5 hover:border-aqua/60 hover:bg-hover hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="min-w-28 text-center">
              <p className="font-display text-lg font-bold tabular-nums">
                {String(safeIndex + 1).padStart(2, "0")}
                <span className="text-mint/50"> / {String(visible.length).padStart(2, "0")}</span>
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-aqua">{filter}</p>
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next screen"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-white/[0.07] text-mint backdrop-blur transition hover:translate-x-0.5 hover:border-aqua/60 hover:bg-hover hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* caption + real features */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src + "-caption"}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mx-auto mt-10 grid max-w-5xl items-start gap-8 md:grid-cols-[1.05fr_1fr]"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-aqua">
                {current.categories.join(" · ")}
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">{current.title}</h3>
              <p className="mt-3 leading-relaxed text-mint/80">{current.caption}</p>
              <p className="mt-4 flex items-center gap-2 text-xs font-medium text-mint/55">
                <MousePointerClick className="h-4 w-4 text-aqua" />
                Click the screen to read it full size · drag or use ← → keys · demo hospital with sample data
              </p>
            </div>
            <ul className="space-y-3">
              {current.bullets.map((b) => (
                <li
                  key={b}
                  className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-sm leading-relaxed text-mint/90 backdrop-blur transition hover:border-aqua/40 hover:bg-white/[0.08]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-aqua" />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        {/* thumbnail rail — 5x2 grid on desktop (zero edge clipping), left-aligned scroll strip on mobile */}
        <div className="mt-8 flex justify-start gap-3 overflow-x-auto px-2 pb-3 pt-2 [scrollbar-width:thin] lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-4">
          {visible.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${s.title}`}
              aria-current={i === safeIndex}
              className={`group w-36 shrink-0 text-left transition-all duration-300 lg:w-full ${
                i === safeIndex ? "-translate-y-1" : "opacity-75 hover:-translate-y-0.5 hover:opacity-100"
              }`}
            >
              <span
                className={`relative block aspect-[1366/768] overflow-hidden rounded-xl border ${
                  i === safeIndex ? "border-aqua shadow-glow ring-2 ring-aqua/60" : "border-white/20"
                }`}
              >
                <Image src={s.src} alt="" fill sizes="(max-width: 1024px) 144px, 240px" className="object-cover object-top" />
              </span>
              <span className={`mt-1.5 block text-center text-[11px] font-semibold leading-snug lg:text-xs ${i === safeIndex ? "text-white" : "text-mint/85"}`}>
                {s.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ---- flat full-size lightbox ---- */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${current.title} — full size screenshot`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col bg-ink/95 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setLightbox(false)}
          >
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{current.title}</h3>
                <p className="text-xs font-medium text-mint/60">Atriowings HMS · demo hospital with sample data · Esc to close</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(false)}
                aria-label="Close full-size view"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:rotate-90 hover:bg-emergency"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <motion.div
              initial={{ scale: 0.96, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.97, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative max-h-full w-full overflow-auto rounded-2xl border border-white/20 bg-canvas shadow-glow">
                <Image
                  src={current.src}
                  alt={`Atriowings HMS — ${current.title}, full size (demo hospital, sample data)`}
                  width={1366}
                  height={768}
                  sizes="100vw"
                  className="h-auto w-full"
                />
              </div>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous screen"
                className="absolute -left-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-primary text-white shadow-depth transition hover:bg-hover sm:-left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next screen"
                className="absolute -right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-primary text-white shadow-depth transition hover:bg-hover sm:-right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
