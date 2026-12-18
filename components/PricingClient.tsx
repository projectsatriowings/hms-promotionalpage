"use client";

/**
 * Pricing — plans, comparison and FAQ, all driven by lib/site-config.ts.
 * Prices are editable placeholders (labelled as such on the page);
 * every CTA goes to the demo form with the plan preselected.
 */

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  Check,
  Crown,
  Layers,
  Minus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { EcgLine, Reveal, SectionHead } from "@/components/ui";
import { Faq, pricingFaqs } from "@/components/Faq";
import { comparisonRows, plans } from "@/lib/site-config";

type Billing = "monthly" | "yearly";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const PLAN_ICONS = [Building2, Sparkles, Crown];

function Cell({ value, highlight }: { value: boolean | string; highlight?: boolean }) {
  if (value === true)
    return (
      <span
        className={`mx-auto grid h-7 w-7 place-items-center rounded-full shadow-tile ${
          highlight ? "bg-gradient-to-b from-aqua to-hover text-ink" : "bg-ice text-primary"
        }`}
        aria-label="Included"
      >
        <Check className="h-4 w-4" strokeWidth={3} />
      </span>
    );
  if (value === false)
    return <Minus className="mx-auto h-4 w-4 text-muted/40" aria-label="Not included" />;
  return <span className={`text-sm font-semibold ${highlight ? "text-primary" : "text-muted"}`}>{value}</span>;
}

export default function PricingClient() {
  const [billing, setBilling] = useState<Billing>("monthly");
  // Truthful yearly saving, computed from the actual config prices:
  // yearly = 10 x monthly, so this is 2 months free (~17% saved).
  const monthsFree = Math.min(...plans.map((p) => 12 - p.yearly / p.monthly));
  const yearlyBadge =
    monthsFree >= 0.95
      ? `${Math.round(monthsFree)} month${Math.round(monthsFree) > 1 ? "s" : ""} free`
      : null;

  return (
    <>
      {/* ---------- hero + plans ---------- */}
      <section className="mesh relative overflow-hidden bg-canvas pb-14 pt-5 sm:pt-6">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute left-1/2 top-0 h-80 w-[52rem] -translate-x-1/2 rounded-full bg-mint/80 blur-3xl" />
          <div className="absolute -left-32 top-64 h-72 w-72 rounded-full bg-aqua/20 blur-3xl" />
          <div className="absolute -right-32 top-40 h-72 w-72 rounded-full bg-aqua/15 blur-3xl" />
          <EcgLine className="absolute left-0 top-0 h-8 w-full text-aqua/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          {/* Compact head: pricing must be on the first screen, not below it. */}
          <SectionHead
            eyebrow="Pricing"
            title="Pricing for the hospital you run."
            sub="Standard, Pro and Premium — the same system, with modules switched on as you grow."
            className="[&_h2]:!mt-2.5 [&_h2]:!text-[1.65rem] sm:[&_h2]:!text-[2.1rem] lg:[&_h2]:!text-[2.35rem] [&>div]:!mt-2.5 [&_p]:!mt-2 [&_p]:!max-w-2xl [&_p]:!text-[15px]"
          />

          {/* Large Monthly / Yearly toggle — the visual hero of this page,
              visible immediately under the compact heading. */}
          <Reveal className="mt-5 flex flex-col items-center">
            <div
              className="relative flex w-full max-w-md rounded-full border border-borderline bg-white/85 p-2 shadow-[inset_0_2px_10px_rgba(0,89,84,0.14),0_18px_36px_-16px_rgba(0,89,84,0.45)] backdrop-blur sm:max-w-lg"
              role="radiogroup"
              aria-label="Billing period"
            >
              {(["monthly", "yearly"] as Billing[]).map((b) => (
                <button
                  key={b}
                  type="button"
                  role="radio"
                  aria-checked={billing === b}
                  onClick={() => setBilling(b)}
                  className={`relative flex-1 rounded-full px-4 py-4 font-display text-base font-bold capitalize transition-colors duration-300 sm:px-8 sm:text-lg ${
                    billing === b ? "text-white" : "text-muted hover:text-primary"
                  }`}
                >
                  {billing === b && (
                    <motion.span
                      layoutId="billing-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-b from-hover via-primary to-primary shadow-glow"
                    />
                  )}
                  <span className="relative flex items-center justify-center gap-2">
                    {b}
                    {b === "yearly" && yearlyBadge && (
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold normal-case tracking-normal ${
                          billing === "yearly"
                            ? "bg-gradient-to-b from-mint to-aqua text-ink"
                            : "bg-ice text-primary"
                        }`}
                      >
                        {yearlyBadge}
                      </span>
                    )}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-2.5 h-5 text-sm font-semibold text-muted" aria-live="polite">
              {billing === "yearly"
                ? "One annual payment — per-month equivalent shown under each price."
                : "Pay as you go, month by month."}
            </p>
          </Reveal>

          {/* plan cards */}
          <div className="mt-6 grid items-stretch gap-7 lg:grid-cols-3 lg:gap-6 xl:gap-8">
            {plans.map((plan, i) => {
              const popular = Boolean(plan.popular);
              const Icon = PLAN_ICONS[i % PLAN_ICONS.length];
              const price = billing === "monthly" ? plan.monthly : plan.yearly;
              return (
                <Reveal key={plan.id} delay={i * 0.12} className={popular ? "relative z-10 lg:-my-5" : ""}>
                  <article
                    className={`card3d relative flex h-full flex-col overflow-hidden rounded-[2rem] p-8 transition-transform duration-300 hover:-translate-y-1.5 ${
                      popular
                        ? "mesh-dark bg-gradient-to-b from-hover via-primary to-ink text-white shadow-glow ring-1 ring-aqua/60"
                        : "border border-borderline bg-white shadow-depth"
                    }`}
                  >
                    {popular && (
                      <>
                        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-aqua/35 blur-3xl" aria-hidden />
                        <EcgLine className="pointer-events-none absolute left-0 top-16 h-10 w-full text-aqua/35" />
                        <span className="absolute right-6 top-6 flex items-center gap-1.5 rounded-full bg-gradient-to-b from-mint to-aqua px-3.5 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-ink shadow-glow">
                          <Sparkles className="h-3.5 w-3.5" /> Most Popular
                        </span>
                      </>
                    )}

                    <span
                      className={`relative grid h-14 w-14 place-items-center rounded-2xl shadow-tile ${
                        popular
                          ? "bg-gradient-to-b from-mint to-aqua text-primary"
                          : "bg-gradient-to-b from-hover to-primary text-white"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className={`relative mt-6 font-display text-2xl font-bold tracking-tight ${popular ? "text-white" : "text-ink"}`}>
                      {plan.name}
                    </h3>
                    <p className={`relative mt-2 min-h-12 text-sm leading-relaxed ${popular ? "text-mint/85" : "text-muted"}`}>
                      {plan.tagline}
                    </p>

                    <div className="relative mt-6">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.p
                          key={billing}
                          initial={{ opacity: 0, y: 14, rotateX: 40 }}
                          animate={{ opacity: 1, y: 0, rotateX: 0 }}
                          exit={{ opacity: 0, y: -12, rotateX: -30 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="flex flex-wrap items-baseline gap-x-2"
                        >
                          <span className={`font-display text-[2.6rem] font-bold leading-none tracking-tight ${popular ? "text-white" : "text-primary"}`}>
                            {inr.format(price)}
                          </span>
                          <span className={`text-sm font-semibold ${popular ? "text-mint/75" : "text-muted"}`}>
                            / {billing === "monthly" ? "month" : "year"}
                          </span>
                        </motion.p>
                      </AnimatePresence>
                      <p className={`mt-2 h-5 text-[13px] font-medium ${popular ? "text-aqua" : "text-hover"}`}>
                        {billing === "yearly"
                          ? `≈ ${inr.format(Math.round(plan.yearly / 12))} per month, billed annually`
                          : "Billed monthly"}
                      </p>
                    </div>

                    <span className={`relative my-7 h-px ${popular ? "bg-gradient-to-r from-aqua/70 via-white/20 to-transparent" : "bg-gradient-to-r from-aqua via-borderline to-transparent"}`} aria-hidden />

                    <ul className="relative flex-1 space-y-3.5">
                      {plan.features.map((f) => (
                        <li key={f} className={`flex gap-3 text-sm leading-relaxed ${popular ? "text-mint/95" : "text-muted"}`}>
                          <span
                            className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                              popular ? "bg-aqua/25 text-aqua" : "bg-ice text-primary"
                            }`}
                          >
                            <Check className="h-3 w-3" strokeWidth={3.2} />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/?plan=${encodeURIComponent(plan.name)}#demo`}
                      className={`btn-shine relative mt-9 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 font-display text-sm font-bold transition hover:-translate-y-0.5 ${
                        popular
                          ? "bg-gradient-to-b from-mint to-aqua text-ink shadow-glow"
                          : "bg-gradient-to-b from-hover to-primary text-white shadow-depth hover:shadow-glow"
                      }`}
                    >
                      {plan.cta || "Request Demo"} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-12">
            <p className="mx-auto flex max-w-2xl items-start justify-center gap-2.5 text-center text-[13px] leading-relaxed text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-hover" />
              <span>
                Placeholder prices — edit them in <code className="rounded-md bg-ice px-1.5 py-0.5 font-semibold text-primary">lib/site-config.ts</code>.
                Your written quote after the demo reflects your beds, branches and modules.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- comparison ---------- */}
      <section className="relative bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Compare plans"
            title="Every module, side by side."
            sub="Module entitlements, plainly listed — what each plan switches on, with nothing hidden in a footnote."
          />
          <Reveal className="mt-12">
            <div className="card3d overflow-hidden rounded-[2rem] border border-borderline bg-white shadow-depth">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <thead>
                    <tr className="bg-gradient-to-r from-ink via-primary to-hover text-white">
                      <th scope="col" className="px-6 py-5 font-display text-sm font-bold uppercase tracking-[0.14em]">
                        <span className="flex items-center gap-2"><Layers className="h-4 w-4 text-aqua" /> Feature</span>
                      </th>
                      {plans.map((p) => (
                        <th key={p.id} scope="col" className={`px-4 py-5 text-center ${p.popular ? "bg-aqua/20" : ""}`}>
                          <span className="block font-display text-lg font-bold">{p.name}</span>
                          {p.popular && (
                            <span className="mt-1 inline-block rounded-full bg-aqua px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                              Most Popular
                            </span>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row, i) => (
                      <tr
                        key={row.feature}
                        className={`border-t border-borderline/70 transition hover:bg-ice/70 ${i % 2 ? "bg-canvas/70" : "bg-white"}`}
                      >
                        <th scope="row" className="px-6 py-4 text-sm font-semibold text-ink">{row.feature}</th>
                        <td className="px-4 py-4 text-center"><Cell value={row.standard} /></td>
                        <td className="bg-ice/80 px-4 py-4 text-center shadow-[inset_1px_0_0_rgba(93,193,185,0.35),inset_-1px_0_0_rgba(93,193,185,0.35)]">
                          <Cell value={row.pro} highlight />
                        </td>
                        <td className="px-4 py-4 text-center"><Cell value={row.premium} /></td>
                      </tr>
                    ))}
                    <tr className="border-t border-borderline bg-canvas">
                      <td className="px-6 py-5 text-sm font-semibold text-muted">Ready when you are</td>
                      {plans.map((p) => (
                        <td key={p.id} className={`px-4 py-5 text-center ${p.popular ? "bg-ice/80" : ""}`}>
                          <Link
                            href={`/?plan=${encodeURIComponent(p.name)}#demo`}
                            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 font-display text-[13px] font-bold transition hover:-translate-y-0.5 ${
                              p.popular
                                ? "bg-gradient-to-b from-hover to-primary text-white shadow-glow"
                                : "border border-borderline bg-white text-primary shadow-depth hover:border-aqua"
                            }`}
                          >
                            Request Demo <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="mesh relative overflow-hidden bg-canvas py-24 sm:py-28">
        <div className="pointer-events-none absolute -right-32 top-0 h-72 w-72 rounded-full bg-mint/80 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Pricing questions"
            title="Asked at every hospital. Answered plainly."
          />
          <div className="mt-12">
            <Faq items={pricingFaqs} />
          </div>
        </div>
      </section>

      {/* ---------- CTA band ---------- */}
      <section className="bg-canvas px-5 pb-24 sm:px-8">
        <Reveal className="mx-auto max-w-6xl">
          <div className="mesh-dark card3d relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-hover via-primary to-ink px-8 py-14 text-center text-white shadow-glow sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              <div className="absolute left-1/2 -top-24 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-aqua/30 blur-3xl" />
              <EcgLine className="absolute bottom-8 left-0 h-12 w-full text-aqua/45" />
            </div>
            <div className="relative">
              <span className="float-slow mx-auto grid h-16 w-16 place-items-center rounded-[1.25rem] bg-gradient-to-b from-mint to-aqua text-primary shadow-glow">
                <CalendarCheck2 className="h-7 w-7" />
              </span>
              <h2 className="mx-auto mt-7 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Not sure which plan fits your hospital?
              </h2>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-mint/85">
                That is exactly what the demo is for. Walk the real screens with us, tell us
                your beds, departments and branches — and get a written quote that matches.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3.5">
                <Link
                  href="/?plan=Not%20sure#demo"
                  className="btn-shine inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-mint to-aqua px-8 py-4 font-display text-sm font-bold text-ink shadow-glow transition hover:-translate-y-0.5"
                >
                  Book a demo <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/#screens"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-4 font-display text-sm font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-aqua"
                >
                  See the ten screens
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
