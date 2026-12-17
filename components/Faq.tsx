"use client";

/**
 * Animated FAQ accordion + the questions used on Home and Pricing.
 * Answers describe how the product works — no invented prices,
 * guarantees, certifications or customer numbers. Edit freely.
 */

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string };

export const homeFaqs: FaqItem[] = [
  {
    q: "Who is Atriowings HMS for?",
    a: "Clinics, nursing homes and multi-speciality hospitals that want registration, OPD, IPD, laboratory, pharmacy, billing and records working from one patient identity instead of separate registers and spreadsheets. Role dashboards mean the front desk, doctors, nurses, lab, pharmacy and management each see the work that belongs to them — and only that work.",
  },
  {
    q: "We have more than one branch. Does each branch stay separate?",
    a: "Yes. Atriowings HMS is branch-aware: patients, queues, beds, stock, bills and reports belong to a facility, and staff work inside the branch they are assigned to. That keeps one branch's day from leaking into another's, while management can still review each facility on its own terms.",
  },
  {
    q: "Can patients see their own reports and bills?",
    a: "That is what the patient portal is for — appointments, verified lab reports, prescriptions, bills and documents tied to the patient's own MRN, instead of phone calls to the front desk and photocopies at discharge. Ask us in the demo which portal features are included in the plan you are considering.",
  },
  {
    q: "We already have patient data. How does import work?",
    a: "Imports run as a dry-run first: your existing patient, doctor, service and stock lists are checked and reported on — duplicates, missing fields and mismatches shown to you before anything is written. Only when the dry-run looks right is the data actually imported, so a bad spreadsheet never becomes a bad database.",
  },
  {
    q: "How are privacy, DPDP readiness and audit trails handled?",
    a: "Access is role-based, so a billing counter does not see clinical notes it has no reason to open, and sensitive actions are recorded in an audit trail — who did what, and when. The product is designed with India's DPDP Act in mind: collect what care needs, restrict who can see it, and be able to account for it. Your hospital's own policies and consent practices still matter, and we will walk through both in the demo.",
  },
  {
    q: "Is it built for Indian hospitals — dates, GST, formats?",
    a: "Yes. Dates read the Indian way (DD/MM/YYYY), invoices carry a GST-ready service-wise breakup, and everyday flows — queue tokens, deposits and part-payments, pharmacy batches with expiry — match how Indian OPDs, wards and counters actually run, rather than being a foreign template with a rupee sign added.",
  },
  {
    q: "Do we have to buy every module on day one?",
    a: "No. Modules are licensed as entitlements, so a hospital can start with the core — registration, OPD, appointments and billing, for example — and switch on laboratory, pharmacy, IPD or the patient portal as the team is ready. The Pricing page shows how modules map to Standard, Pro and Premium.",
  },
  {
    q: "How do we see it before deciding?",
    a: "Request a demo from this page. We will walk your team through the real product with a demo hospital and sample data — the same screens shown above — and map the modules to how your hospital actually works, so you can judge the fit before any commitment.",
  },
];

export const pricingFaqs: FaqItem[] = [
  {
    q: "Are the prices on this page final?",
    a: "No — the amounts shown are editable placeholders while final pricing is being set (they live in one file, lib/site-config.ts). Your actual quote depends on your hospital's size, branches and modules, and we will confirm it in writing after the demo. Nothing on this page is a price guarantee.",
  },
  {
    q: "What is the difference between monthly and yearly?",
    a: "The same plan, two billing rhythms: monthly if you prefer to pay as you go, yearly if one annual payment suits your budgeting better. Use the toggle above to compare — the yearly view also shows the per-month equivalent so the two are easy to weigh side by side.",
  },
  {
    q: "What does “module entitlements” mean for my plan?",
    a: "Your plan switches on a defined set of modules — for example core OPD and billing at one level, with laboratory, pharmacy, IPD or the patient portal added at higher levels. The comparison table above shows exactly what each plan includes, so you are never paying for screens your hospital does not use.",
  },
  {
    q: "Can we start on one plan and move up later?",
    a: "Yes. Because modules are entitlements rather than separate products, moving from Standard to Pro or Premium switches on more of the same system — your patients, MRNs and history stay where they are. Tell us where you expect to grow and we will suggest a sensible starting point.",
  },
  {
    q: "Does the plan cover more than one branch?",
    a: "Branch coverage depends on the plan and your setup — each facility runs as its own isolated branch with its own queues, beds, stock and bills. Mention your branches in the demo request and the quote will state clearly what is covered.",
  },
  {
    q: "How do we get an exact quote?",
    a: "Request a demo and pick the plan you are leaning towards (or “Not sure”). After we understand your beds, departments, branches and modules, you get a written quote for your hospital — not a number copied from a web page.",
  },
];

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={`card3d overflow-hidden rounded-3xl border transition-all duration-300 ${
              isOpen
                ? "border-aqua/70 bg-white shadow-glow"
                : "border-borderline bg-white/80 shadow-depth hover:-translate-y-0.5 hover:border-aqua/60"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-7"
            >
              <span
                className={`hidden shrink-0 font-display text-sm font-bold tabular-nums sm:block ${
                  isOpen ? "text-hover" : "text-aqua"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 font-display text-base font-bold tracking-tight text-ink sm:text-lg">
                {item.q}
              </span>
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl shadow-tile transition-all duration-300 ${
                  isOpen
                    ? "rotate-45 bg-gradient-to-b from-hover to-primary text-white"
                    : "bg-ice text-primary"
                }`}
              >
                <Plus className="h-[18px] w-[18px]" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="px-5 pb-6 sm:px-7 sm:pl-[4.25rem]">
                    <span className="mb-4 block h-px bg-gradient-to-r from-aqua via-borderline to-transparent" aria-hidden />
                    <p className="leading-relaxed text-muted">{item.a}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
