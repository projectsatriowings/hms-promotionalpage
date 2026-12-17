/**
 * ============================================================
 *  EDIT HERE — everything the team needs to change, in one file.
 * ============================================================
 *  Contact details, demo inbox, plan names, prices and the
 *  feature-comparison table all live below. No other file needs
 *  to be touched to update them.
 *
 *  ⚠️  PLACEHOLDERS: the email, phone, address and every price
 *      in this file are placeholders, not real company details
 *      or approved pricing. Replace them before going live.
 * ============================================================
 */

export const siteConfig = {
  /** Product name, used in the nav, footer, page titles and SEO. */
  name: "Atriowings HMS",
  /** EDIT HERE: public contact email (placeholder). */
  email: "hello@example.com",
  /** EDIT HERE: public phone number, shown as written (placeholder). */
  phone: "+91 00000 00000",
  /**
   * EDIT HERE: WhatsApp number in international format with no
   * spaces or "+", e.g. "919876543210". Leave empty ("") to hide
   * every WhatsApp button on the site.
   */
  whatsapp: "",
  /** EDIT HERE: office address (placeholder). */
  address: "Address to be updated",
  /** EDIT HERE: inbox that "Book a Demo" enquiries are sent to. */
  demoEmail: "hello@example.com",
} as const;

/* ------------------------------------------------------------
   Pricing
   ------------------------------------------------------------ */

export type Plan = {
  /** Stable key — also used as ?plan= in demo links. Don't rename lightly. */
  id: string;
  name: string;
  /** One line saying who the plan is for. */
  tagline: string;
  /** EDIT HERE: price per month in INR, numbers only (no ₹, no commas). */
  monthly: number;
  /** EDIT HERE: price per year in INR, numbers only. */
  yearly: number;
  /** Set on exactly one plan to give it the highlighted 3D card. */
  popular?: boolean;
  /** Button label. */
  cta: string;
  /** Bullet list shown on the card, in order. Keep to ~8–10 lines. */
  features: string[];
};

/**
 * EDIT HERE: plans and prices.
 * Prices are PLACEHOLDER INR figures for layout only — replace
 * `monthly` / `yearly` with the approved numbers. Yearly is set
 * to ten months, so the "2 months free" saving stays true if you
 * keep that ratio.
 */
export const plans: Plan[] = [
  {
    id: "standard",
    name: "Standard",
    tagline: "For clinics and small hospitals moving OPD and billing off paper.",
    monthly: 4999,
    yearly: 49990,
    cta: "Book a Demo",
    features: [
      "Patient registration with one master patient index (UHID)",
      "Appointments, doctor schedules and a live OPD queue",
      "OPD queue TV display for the waiting area",
      "EMR with SOAP notes, vitals and e-prescriptions",
      "OPD billing, receipts, discounts and day-end collection",
      "Medical documents attached to the patient record",
      "Doctor, nurse and front-desk role dashboards",
      "Core reports: footfall, collections and doctor-wise OPD",
      "1 hospital / branch, role-based access control",
      "Email support and staff onboarding",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For full hospitals running inpatient, diagnostics and pharmacy.",
    monthly: 9999,
    yearly: 99990,
    popular: true,
    cta: "Book a Demo",
    features: [
      "Everything in Standard",
      "IPD admissions with a live bed board, transfers and discharge",
      "ICU and OT scheduling with nursing charts and orders",
      "Laboratory and radiology: orders, samples, reports, turnaround",
      "Pharmacy with FEFO batches, expiry alerts and stock control",
      "Insurance and TPA desk: pre-auth, claims and settlements",
      "Emergency / casualty workflow and ambulance log",
      "Inventory, purchase orders and vendor management",
      "HR, duty rosters, attendance and payroll",
      "Patient portal for reports, bills and appointments",
      "Advanced MIS: revenue, occupancy, department performance",
      "Priority support",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "For hospital groups that need multi-branch control and governance.",
    monthly: 19999,
    yearly: 199990,
    cta: "Talk to Sales",
    features: [
      "Everything in Pro",
      "Multi-hospital / multi-branch with a central command view",
      "Shared patient record across branches",
      "Audit trail on every clinical and financial action",
      "DPDP-aligned consent, access logs and data controls",
      "Quality, incident and compliance registers (NABH-ready)",
      "Custom roles, approval workflows and discount authority",
      "API and integration support for devices and third parties",
      "Data migration from your existing system",
      "Dedicated account manager and on-site training",
      "Custom reports and SLA-backed support",
    ],
  },
];

/* ------------------------------------------------------------
   Feature comparison table (Pricing page)
   EDIT HERE: true = included, false = not included,
   or a short string when the honest answer is "how much".
   ------------------------------------------------------------ */

export type ComparisonRow = {
  feature: string;
  standard: boolean | string;
  pro: boolean | string;
  premium: boolean | string;
};

export const comparisonRows: ComparisonRow[] = [
  {
    feature: "Hospitals / branches",
    standard: "1",
    pro: "1",
    premium: "Multi-branch",
  },
  {
    feature: "Master patient index, registration and UHID",
    standard: true,
    pro: true,
    premium: true,
  },
  {
    feature: "Appointments, OPD queue and queue TV display",
    standard: true,
    pro: true,
    premium: true,
  },
  {
    feature: "EMR — SOAP notes, vitals, e-prescriptions",
    standard: true,
    pro: true,
    premium: true,
  },
  {
    feature: "Billing, receipts and day-end collections",
    standard: true,
    pro: true,
    premium: true,
  },
  {
    feature: "IPD bed board, admissions and discharge",
    standard: false,
    pro: true,
    premium: true,
  },
  {
    feature: "ICU, OT scheduling and nursing charts",
    standard: false,
    pro: true,
    premium: true,
  },
  {
    feature: "Laboratory and radiology",
    standard: false,
    pro: true,
    premium: true,
  },
  {
    feature: "Pharmacy with FEFO, batches and expiry alerts",
    standard: false,
    pro: true,
    premium: true,
  },
  {
    feature: "Insurance / TPA pre-auth and claims",
    standard: false,
    pro: true,
    premium: true,
  },
  {
    feature: "Inventory, purchase and vendors",
    standard: false,
    pro: true,
    premium: true,
  },
  {
    feature: "HR, duty rosters, attendance and payroll",
    standard: false,
    pro: true,
    premium: true,
  },
  {
    feature: "Patient portal — reports, bills, appointments",
    standard: false,
    pro: true,
    premium: true,
  },
  {
    feature: "Reports and MIS",
    standard: "Core",
    pro: "Advanced",
    premium: "Advanced + custom",
  },
  {
    feature: "Audit trail and DPDP consent controls",
    standard: "Access control",
    pro: true,
    premium: true,
  },
  {
    feature: "Quality, incident and compliance registers",
    standard: false,
    pro: false,
    premium: true,
  },
  {
    feature: "API, integrations and data migration",
    standard: false,
    pro: "On request",
    premium: true,
  },
  {
    feature: "Support",
    standard: "Email",
    pro: "Priority",
    premium: "Dedicated manager + SLA",
  },
];

/**
 * Format an INR amount the Indian way (₹4,999 / ₹1,99,990).
 * Fixed "en-IN" locale on both server and client, so the markup
 * always matches and React never reports a hydration mismatch.
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
