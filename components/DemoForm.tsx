"use client";

/**
 * Book a Demo. On submit the form posts to /api/enquiry, which emails
 * the sales inbox server-side (credentials in env vars only). If email
 * is unavailable, the visitor sees the sales address instead. Plan
 * preselection arrives as /?plan=Pro#demo from the Pricing page.
 */

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CalendarCheck2,
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  PencilLine,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { EcgLine, Reveal } from "@/components/ui";
import { siteConfig } from "@/lib/site-config";

const PLAN_OPTIONS = ["Standard", "Pro", "Premium"] as const;
type PlanOption = (typeof PLAN_OPTIONS)[number];

type Fields = {
  name: string;
  hospital: string;
  email: string;
  phone: string;
  plan: PlanOption;
  message: string;
};
type Errors = Partial<Record<"name" | "hospital" | "email" | "phone", string>>;

const inputCls =
  "w-full rounded-2xl border border-borderline bg-white/95 px-4 py-3 text-[15px] text-ink shadow-[inset_0_2px_6px_rgba(0,89,84,0.06)] outline-none transition placeholder:text-muted placeholder:opacity-100 hover:border-aqua/80 focus:border-hover focus:ring-4 focus:ring-aqua/25";
const labelCls = "mb-1.5 block text-[13px] font-bold tracking-wide text-ink";

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please tell us your name.";
  if (f.hospital.trim().length < 2) e.hospital = "Which hospital or clinic is this for?";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
    e.email = "That email does not look complete.";
  const digits = f.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15)
    e.phone = "Enter a reachable phone number (10 digits or more).";
  return e;
}

function FieldError({ children }: { children?: string }) {
  return (
    <AnimatePresence>
      {children && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-1.5 text-[13px] font-semibold text-emergency"
          role="alert"
        >
          {children}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function DemoFormInner() {
  const searchParams = useSearchParams();
  const initialPlan = useMemo<PlanOption>(() => {
    const p = (searchParams.get("plan") ?? "").toLowerCase();
    return PLAN_OPTIONS.find((o) => o.toLowerCase() === p) ?? "Standard";
  }, [searchParams]);

  const [fields, setFields] = useState<Fields>({
    name: "",
    hospital: "",
    email: "",
    phone: "",
    plan: initialPlan,
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");
  const [website, setWebsite] = useState(""); // honeypot, stays empty

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const summary = [
    `Demo request — ${siteConfig.name}`,
    "",
    `Name: ${fields.name.trim()}`,
    `Hospital / clinic: ${fields.hospital.trim()}`,
    `Email: ${fields.email.trim()}`,
    `Phone: ${fields.phone.trim()}`,
    `Plan of interest: ${fields.plan}`,
    ...(fields.message.trim() ? ["", "Message:", fields.message.trim()] : []),
  ].join("\n");

  const mailto = `mailto:${siteConfig.demoEmail}?subject=${encodeURIComponent(
    `Demo request — ${fields.hospital.trim() || siteConfig.name} (${fields.plan})`,
  )}&body=${encodeURIComponent(summary)}`;

  const whatsappDigits = String(siteConfig.whatsapp).replace(/\D/g, "");
  const whatsappHref = String(siteConfig.whatsapp).startsWith("http")
    ? String(siteConfig.whatsapp)
    : whatsappDigits.length >= 10
      ? `https://wa.me/${whatsappDigits}`
      : undefined;

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate(fields);
    setErrors(e);
    setServerError("");
    if (Object.keys(e).length > 0) return;
    setSending(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && data?.ok) setSubmitted(true);
      else setServerError(data?.error || "Your enquiry could not be sent.");
    } catch {
      setServerError("Your enquiry could not be sent.");
    } finally {
      setSending(false);
    }
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = summary;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const contacts = [
    { icon: Mail, label: "Email us", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: Phone, label: "Call us", value: siteConfig.phone, href: `tel:${String(siteConfig.phone).replace(/[^+\d]/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", value: siteConfig.phone, href: whatsappHref },
    { icon: MapPin, label: "Visit", value: siteConfig.address, href: undefined },
  ].filter((c) => String(c.value).trim().length > 0); // e.g. WhatsApp hidden until a number is set in config

  return (
    <section id="demo" className="mesh relative overflow-hidden bg-canvas py-10 sm:py-14">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-mint/70 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-aqua/20 blur-3xl" />
        <EcgLine className="absolute bottom-10 left-0 h-14 w-full text-aqua/35" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-0">
          {/* contact side panel — the dark, raised half */}
          <Reveal className="relative z-10">
            <div className="mesh-dark relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-ink to-ink p-8 text-white shadow-depth sm:p-10 lg:rounded-r-none">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-aqua/25 blur-3xl" aria-hidden />
              <p className="relative flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-aqua">
                <CalendarCheck2 className="h-4 w-4" /> Book a demo
              </p>
              <h2 className="relative mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                See your hospital&apos;s day, running on Atriowings.
              </h2>
              <p className="relative mt-4 leading-relaxed text-mint/80">
                A walkthrough of the real product — registration to discharge, with a demo
                hospital and sample data — mapped to your departments, branches and modules.
                Bring your toughest front-desk questions.
              </p>

              <ul className="relative mt-9 space-y-3">
                {contacts.map(({ icon: Icon, label, value, href }) => {
                  const body = (
                    <>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-b from-[#10A37F] to-[#059669] text-white shadow-tile">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-aqua">{label}</span>
                        <span className="block font-semibold leading-snug text-white">{value}</span>
                      </span>
                    </>
                  );
                  const cls =
                    "flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 backdrop-blur transition hover:border-aqua/50 hover:bg-white/[0.1]";
                  return (
                    <li key={label}>
                      {href ? (
                        <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                          {body}
                        </a>
                      ) : (
                        <div className={cls}>{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <p className="relative mt-auto flex items-start gap-2.5 pt-9 text-[13px] leading-relaxed text-mint/60">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-aqua" />
                Your enquiry goes straight to our sales team — we will reply to the email
                and phone you share here.
              </p>
            </div>
          </Reveal>

          {/* glass form card */}
          <Reveal delay={0.12} className="relative">
            <div className="glass card3d h-full rounded-[2rem] border border-white/70 p-8 shadow-depth sm:p-10 lg:-ml-4 lg:rounded-l-[2rem]">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="grid h-16 w-16 place-items-center rounded-[1.25rem] bg-gradient-to-b from-aqua to-primary text-white shadow-glow">
                      <Check className="h-8 w-8" strokeWidth={2.6} />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                      Thank you — your demo request is in, {fields.name.trim().split(" ")[0]}.
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted">
                      Your enquiry has been emailed to {siteConfig.demoEmail}. Our team will
                      contact you to schedule the walkthrough. A copy of what you sent is below.
                    </p>
                    <pre className="mt-6 whitespace-pre-wrap rounded-2xl border border-borderline bg-ice/80 p-5 font-sans text-sm leading-relaxed text-ink shadow-[inset_0_2px_8px_rgba(0,89,84,0.07)]">
                      {summary}
                    </pre>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={copySummary}
                        className="inline-flex items-center gap-2 rounded-full border border-borderline bg-white px-6 py-3.5 font-display text-sm font-bold text-primary shadow-depth transition hover:-translate-y-0.5 hover:border-aqua"
                      >
                        {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                        {copied ? "Copied" : "Copy summary"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-sm font-bold text-muted transition hover:text-primary"
                      >
                        <PencilLine className="h-4 w-4" /> Edit details
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                  >
                    <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                      Request your walkthrough
                    </h3>
                    <p className="mt-1.5 text-sm text-muted">
                      Four details and we can prepare a demo around your hospital, not a generic tour.
                    </p>

                    <input
                      type="text"
                      name="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="demo-name" className={labelCls}>Your name *</label>
                        <input
                          id="demo-name"
                          autoComplete="name"
                          placeholder="Your full name"
                          value={fields.name}
                          onChange={(e) => set("name", e.target.value)}
                          className={`${inputCls} ${errors.name ? "border-emergency/60" : ""}`}
                        />
                        <FieldError>{errors.name}</FieldError>
                      </div>
                      <div>
                        <label htmlFor="demo-hospital" className={labelCls}>
                          <Building2 className="mr-1 inline h-3.5 w-3.5 text-hover" />
                          Hospital / clinic *
                        </label>
                        <input
                          id="demo-hospital"
                          autoComplete="organization"
                          placeholder="Hospital name, city"
                          value={fields.hospital}
                          onChange={(e) => set("hospital", e.target.value)}
                          className={`${inputCls} ${errors.hospital ? "border-emergency/60" : ""}`}
                        />
                        <FieldError>{errors.hospital}</FieldError>
                      </div>
                      <div>
                        <label htmlFor="demo-email" className={labelCls}>Work email *</label>
                        <input
                          id="demo-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@yourhospital.in"
                          value={fields.email}
                          onChange={(e) => set("email", e.target.value)}
                          className={`${inputCls} ${errors.email ? "border-emergency/60" : ""}`}
                        />
                        <FieldError>{errors.email}</FieldError>
                      </div>
                      <div>
                        <label htmlFor="demo-phone" className={labelCls}>Phone / WhatsApp *</label>
                        <input
                          id="demo-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+91 …"
                          value={fields.phone}
                          onChange={(e) => set("phone", e.target.value)}
                          className={`${inputCls} ${errors.phone ? "border-emergency/60" : ""}`}
                        />
                        <FieldError>{errors.phone}</FieldError>
                      </div>
                    </div>

                    <div className="mt-5">
                      <span className={labelCls} id="demo-plan-label">Plan you are considering</span>
                      <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-labelledby="demo-plan-label">
                        {PLAN_OPTIONS.map((p) => (
                          <button
                            key={p}
                            type="button"
                            role="radio"
                            aria-checked={fields.plan === p}
                            onClick={() => set("plan", p)}
                            className={`rounded-2xl px-3 py-3 font-display text-sm font-bold transition-all duration-300 ${
                              fields.plan === p
                                ? "-translate-y-0.5 bg-gradient-to-r from-[#059669] to-[#10A37F] text-white shadow-glow"
                                : "border border-borderline bg-white/90 text-muted shadow-depth hover:-translate-y-0.5 hover:border-aqua hover:text-primary"
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5">
                      <label htmlFor="demo-message" className={labelCls}>
                        What should the demo focus on? <span className="font-semibold text-muted/70">(optional)</span>
                      </label>
                      <textarea
                        id="demo-message"
                        rows={4}
                        placeholder="Beds, departments, branches, current system — anything that helps us prepare."
                        value={fields.message}
                        onChange={(e) => set("message", e.target.value)}
                        className={`${inputCls} resize-y`}
                      />
                    </div>

                    {serverError && (
                      <p className="mt-5 rounded-2xl border border-emergency/40 bg-white px-4 py-3 text-sm font-semibold text-emergency" role="alert">
                        {serverError} Please email us at{" "}
                        <a href={mailto} className="underline">{siteConfig.demoEmail}</a> or call{" "}
                        {siteConfig.phone}.
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-shine mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#059669] to-[#10A37F] px-8 py-4 font-display text-base font-bold text-white shadow-depth transition hover:-translate-y-0.5 hover:from-[#005954] hover:to-[#059669] hover:shadow-glow sm:w-auto"
                    >
                      {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : <CalendarCheck2 className="h-5 w-5" />}
                      {sending ? "Sending…" : "Book my demo"}
                    </button>
                    <p className="mt-4 text-[13px] leading-relaxed text-muted/85">
                      Submitting emails your enquiry to{" "}
                      <span className="font-semibold text-primary">{siteConfig.demoEmail}</span>. We use
                      your details only to arrange your demo.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function DemoForm() {
  return (
    <Suspense fallback={<section id="demo" className="bg-canvas py-24" aria-label="Book a demo" />}>
      <DemoFormInner />
    </Suspense>
  );
}
