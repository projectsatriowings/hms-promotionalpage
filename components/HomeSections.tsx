'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  Ambulance,
  ArrowRight,
  BadgeCheck,
  BedDouble,
  Bell,
  Building2,
  CalendarCheck,
  Check,
  ClipboardCheck,
  ClipboardList,
  Database,
  FileCheck,
  FlaskConical,
  HeartPulse,
  Hospital,
  KeyRound,
  Landmark,
  LayoutDashboard,
  Lock,
  Network,
  Pill,
  Receipt,
  Rocket,
  ScanLine,
  ScrollText,
  ShieldCheck,
  Stethoscope,
  Upload,
  UserCheck,
  Users,
  Wallet,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { EcgLine, IconTile, Reveal, SectionHead, Tilt } from '@/components/ui';

/* ===================================================================== */
/*  About — enterprise positioning + the three portals                  */
/* ===================================================================== */

const portals: {
  icon: LucideIcon;
  name: string;
  who: string;
  copy: string;
  points: string[];
}[] = [
  {
    icon: Hospital,
    name: 'Hospital & Staff Workspace',
    who: 'For every department',
    copy: 'The day-to-day medical and administrative workspace. When a staff member signs in, the software automatically adjusts to their role and branch.',
    points: [
      'Personalized dashboard with live daily workload',
      'Quick search across modules and patient records',
      'Real-time alerts for critical lab values & approvals',
      'OPD, IPD, diagnostics, pharmacy, billing & operations',
    ],
  },
  {
    icon: UserCheck,
    name: 'Patient Self-Service Portal',
    who: 'For patients',
    copy: 'Patients activate their account with their hospital MRN and date of birth, then carry their own records with them — no phone calls to the front desk.',
    points: [
      'Upcoming and past appointments, booking requests',
      'Prescriptions and verified lab & radiology reports',
      'Invoices and discharge summaries, downloadable',
      'Privacy consents and data requests, self-managed',
    ],
  },
  {
    icon: Network,
    name: 'Platform Administration Portal',
    who: 'For multi-hospital groups',
    copy: 'One control room for multiple hospital organizations, branches, active modules and licenses — with strict isolation between every hospital.',
    points: [
      'Guided hospital onboarding in a single flow',
      'Module entitlements switched on per organization',
      'Signed subscription licenses, issued and verified',
      'Platform health: database, cache, storage & tasks',
    ],
  },
];

const departments = [
  'Front desk',
  'Doctors',
  'Nurses',
  'Laboratory',
  'Radiology',
  'Pharmacy',
  'Billing',
  'Inpatient wards',
  'Operation theatre',
  'Emergency',
  'Operations',
  'HR',
  'Management',
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-canvas py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-mint/80 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-aqua/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="What is Atriowings HMS"
          title="One system to run the entire hospital"
          sub="An all-in-one Hospital Management Software designed to run an entire hospital, clinic, or multi-branch hospital group — so patient information flows smoothly without paper registers or repeated data entry."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3 lg:gap-7 [perspective:1400px]">
          {portals.map((portal, index) => (
            <Reveal key={portal.name} delay={index * 0.12} className="h-full">
              <Tilt max={5} className="h-full">
                <article className="card3d group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 sm:p-8">
                  {/* Raised glass cap + ghost index */}
                  <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ice to-transparent" />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-1 top-3 select-none font-display text-[6.5rem] font-extrabold leading-none text-primary/[0.07]"
                  >
                    0{index + 1}
                  </span>
                  <div aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent" />

                  <div className="relative">
                    <IconTile icon={portal.icon} />
                    <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-hover">{portal.who}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight text-ink">
                      {portal.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{portal.copy}</p>
                  </div>

                  <ul className="relative mt-6 space-y-3 border-t border-borderline pt-6">
                    {portal.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-sm leading-snug text-muted">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-aqua to-primary text-white shadow-tile">
                          <Check className="h-3 w-3" aria-hidden />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <EcgLine className="relative mt-7 h-6 w-full text-aqua/60" />
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="relative mt-8 overflow-hidden rounded-[1.75rem] bg-gradient-to-r from-primary via-primary to-hover p-7 shadow-depth sm:p-9">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-aqua/30 blur-3xl" />
            <EcgLine className="pointer-events-none absolute inset-x-0 top-1/2 h-20 w-full -translate-y-1/2 text-mint/20" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center">
              <div className="shrink-0 lg:max-w-xs">
                <p className="font-display text-xl font-bold leading-snug text-white">
                  Every department, on the same patient record
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mint/85">
                  Registered once, found instantly — by name, mobile number, or MRN.
                </p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {departments.map((department) => (
                  <li
                    key={department}
                    className="rounded-full border border-mint/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.35)] backdrop-blur transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    {department}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ===================================================================== */
/*  Journey — seven steps on a glowing ECG spine                         */
/* ===================================================================== */

const journey: { icon: LucideIcon; title: string; copy: string; detail: string }[] = [
  {
    icon: ClipboardList,
    title: 'Arrival & Registration',
    copy: 'A new patient is registered once and given a unique Medical Record Number (MRN), with duplicate-patient checks so the same person never gets multiple records.',
    detail: 'Returning patients found by name, mobile or MRN',
  },
  {
    icon: CalendarCheck,
    title: 'Appointment & Queue Check-In',
    copy: 'Reception books against the doctor’s actual working hours and leave calendar, preventing double-booking. On arrival, check-in generates a queue token such as T-001.',
    detail: 'Token appears on the waiting room TV display',
  },
  {
    icon: Stethoscope,
    title: 'Vitals & Doctor Consultation',
    copy: 'A nurse records height, weight, BMI, blood pressure, pulse, temperature and oxygen. The doctor sees allergies, alerts and vitals, writes SOAP notes, diagnoses, prescriptions and orders.',
    detail: 'Voice-assisted prescription support',
  },
  {
    icon: FlaskConical,
    title: 'Diagnostics & Pharmacy',
    copy: 'Ordered blood tests appear immediately in the laboratory worklist and scans in radiology. Prescribed medicines land in the pharmacy queue, nearest expiry first.',
    detail: 'No paper slips carried between departments',
  },
  {
    icon: Receipt,
    title: 'Billing & Payment',
    copy: 'Consultation fees, lab tests, scans and dispensed medicines flow into a single invoice. Billing collects payment and generates a printable receipt.',
    detail: 'Cash, card, UPI, bank transfer or advance',
  },
  {
    icon: BedDouble,
    title: 'Admission, Treatment & Discharge',
    copy: 'Patients are assigned an available ward and bed. Rounds, care plans, vitals, medications, diet and surgery are recorded; before discharge the summary is signed and billing clearance checked.',
    detail: 'Bed moves automatically to housekeeping',
  },
  {
    icon: HeartPulse,
    title: 'Follow-Up & Patient Portal',
    copy: 'Prescriptions, verified lab and radiology reports, invoices and discharge summaries wait for the patient in their portal — along with the next follow-up visit.',
    detail: 'The record stays with the patient',
  },
];

/** Vertical ECG trace: a calm line with a heartbeat spike at every step. */
const ECG_SPINE =
  'M50 0 L50 60 L38 82 L66 104 L44 122 L50 140 L50 260 L38 282 L66 304 L44 322 L50 340 ' +
  'L50 460 L38 482 L66 504 L44 522 L50 540 L50 660 L38 682 L66 704 L44 722 L50 740 ' +
  'L50 860 L38 882 L66 904 L44 922 L50 940 L50 1060 L38 1082 L66 1104 L44 1122 L50 1140 ' +
  'L50 1260 L38 1282 L66 1304 L44 1322 L50 1340 L50 1400';

export function Journey() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="journey" className="mesh-dark relative scroll-mt-24 overflow-hidden py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-aqua/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-24 h-80 w-80 rounded-full bg-hover/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          dark
          eyebrow="End-to-end patient journey"
          title="Follow one heartbeat, door to discharge"
          sub="Seven connected steps. The patient is registered once — every department after that works from the same live record."
        />

        <div className="relative mt-20">
          {/* Glowing ECG spine */}
          <div
            aria-hidden
            className="absolute bottom-6 left-6 top-2 w-14 -translate-x-1/2 lg:left-1/2 lg:w-24"
          >
            <svg viewBox="0 0 100 1400" preserveAspectRatio="none" className="h-full w-full overflow-visible">
              <path d={ECG_SPINE} fill="none" stroke="rgba(93,193,185,.18)" strokeWidth="5" vectorEffect="non-scaling-stroke" />
              <motion.path
                d={ECG_SPINE}
                fill="none"
                stroke="#5dc1b9"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                pathLength={1}
                strokeDasharray={1}
                style={{ filter: 'drop-shadow(0 0 8px rgba(93,193,185,.95))' }}
                initial={reduceMotion ? false : { strokeDashoffset: 1 }}
                whileInView={{ strokeDashoffset: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 2.6, ease: 'easeInOut' }}
              />
            </svg>
          </div>

          <ol className="space-y-10 lg:space-y-4">
            {journey.map((step, index) => {
              const left = index % 2 === 0;
              return (
                <li key={step.title} className="relative lg:grid lg:grid-cols-2 lg:gap-24">
                  {/* Raised numbered node, sitting on the trace */}
                  <span
                    aria-hidden
                    className="absolute left-6 top-8 z-10 -translate-x-1/2 lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2"
                  >
                    <span className="absolute inset-0 -m-2 animate-ping rounded-full bg-aqua/25" />
                    <span className="relative grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-mint via-aqua to-primary font-display text-base font-extrabold text-ink shadow-glow ring-4 ring-ink/40 lg:h-14 lg:w-14 lg:text-lg">
                      {index + 1}
                    </span>
                  </span>

                  <Reveal
                    delay={0.05}
                    className={`pl-16 sm:pl-20 lg:pl-0 ${left ? 'lg:col-start-1' : 'lg:col-start-2'}`}
                  >
                    <article
                      className={`group relative overflow-hidden rounded-[1.6rem] border border-mint/15 bg-white/[0.06] p-6 shadow-depth backdrop-blur-xl transition-transform duration-500 hover:-translate-y-1.5 sm:p-7 ${
                        left ? 'lg:mr-2' : 'lg:ml-2'
                      }`}
                    >
                      <div aria-hidden className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-aqua/80 to-transparent" />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -top-16 h-36 w-36 rounded-full bg-aqua/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100 lg:opacity-60"
                        style={left ? { right: '-2rem' } : { left: '-2rem' }}
                      />
                      <div className="relative flex items-start gap-4">
                        <IconTile icon={step.icon} className="shrink-0" />
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-aqua">
                            Step {String(index + 1).padStart(2, '0')}
                          </p>
                          <h3 className="mt-1.5 font-display text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl">
                            {step.title}
                          </h3>
                        </div>
                      </div>
                      <p className="relative mt-4 text-sm leading-relaxed text-mint/80">{step.copy}</p>
                      <p className="relative mt-5 inline-flex items-center gap-2 rounded-full border border-aqua/30 bg-aqua/10 px-3 py-1.5 text-xs font-semibold text-mint">
                        <BadgeCheck className="h-3.5 w-3.5 text-aqua" aria-hidden />
                        {step.detail}
                      </p>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ===================================================================== */
/*  Modules — interactive explorer, all ten module groups               */
/* ===================================================================== */

type ModuleGroup = {
  icon: LucideIcon;
  name: string;
  short: string;
  copy: string;
  features: { name: string; detail: string }[];
};

const moduleGroups: ModuleGroup[] = [
  {
    icon: LayoutDashboard,
    name: 'Core Overview',
    short: 'Dashboards & alerts',
    copy: 'Every sign-in opens on the work that actually needs that person today — not a generic menu.',
    features: [
      { name: 'Personalized Dashboard', detail: 'Today’s appointments, waiting patients, pending lab samples, prescriptions to dispense, admissions and new registrations.' },
      { name: 'Quick Search', detail: 'Instant search across modules and patient records from anywhere in the header.' },
      { name: 'Notifications & Alerts', detail: 'Real-time alerts for critical lab values, pending approvals and clinical updates.' },
    ],
  },
  {
    icon: Stethoscope,
    name: 'Clinical & Outpatient Services',
    short: 'OPD, queue, ER & telemedicine',
    copy: 'From the patient directory to a locked consultation, a live queue board and a five-level emergency triage.',
    features: [
      { name: 'Patients Directory & Profile', detail: 'Registration, Indian PIN/locality lookup, emergency contacts, allergies, alerts, timeline, documents and safe duplicate merging.' },
      { name: 'OPD Consultation Workspace', detail: 'Complaints, history, examination, assessment/plan, diagnoses, prescriptions, investigations and follow-ups — locked once completed.' },
      { name: 'Appointments, Schedules & Leave', detail: 'Slot-based booking, rescheduling, walk-ins, weekly shifts, slot durations and leave dates.' },
      { name: 'Queue Board & Waiting Room TV', detail: 'Waiting → Called → In Consultation → Completed, with a dedicated waiting-room display.' },
      { name: 'Video Consultations', detail: 'Remote consultations with secure patient join links and status tracking.' },
      { name: 'Emergency (ER)', detail: 'Fast registration, 5-level color triage, live wait times with escalation alerts, stabilization and direct admission.' },
      { name: 'Medical Documents', detail: 'Upload, preview and organize clinical documents, external reports and consent records per patient.' },
    ],
  },
  {
    icon: BedDouble,
    name: 'Inpatient Care & Surgery',
    short: 'Wards, nursing, ICU & OT',
    copy: 'Admissions, a visual bed board, NEWS2 early-warning scores and a guided discharge summary that cannot be silently edited.',
    features: [
      { name: 'IPD Overview & Admissions', detail: 'Admit from OPD, ER or directly; track active and discharged admissions and ward transfers.' },
      { name: 'Live Bed Board', detail: 'Available, Occupied, Cleaning, Reserved and Maintenance — across every ward, with allocation and release tracking.' },
      { name: 'Nursing Station', detail: 'Vitals charting, NEWS2 early-warning scoring, Medication Administration Record, assessments and shift notes.' },
      { name: 'Doctor Rounds & Care Plans', detail: 'Daily round notes, clinical progress and multidisciplinary care plans.' },
      { name: 'ICU', detail: 'Dedicated intensive care monitoring and severity scoring.' },
      { name: 'Discharge Summary', detail: 'Draft → Pending Approval → Completed, with amendments and an A4 PDF printout.' },
      { name: 'Operation Theatre (OT)', detail: 'Surgery requests, theatre scheduling, pre-op checklists and surgical records.' },
    ],
  },
  {
    icon: FlaskConical,
    name: 'Diagnostics',
    short: 'Laboratory & radiology',
    copy: 'Orders arrive the moment the doctor places them, and nothing reaches the patient before it is verified.',
    features: [
      { name: 'Laboratory', detail: 'Test catalog with parameters, units and normal/critical ranges; sample collection and accessioning; result entry.' },
      { name: 'Critical Value Handling', detail: 'Abnormal and critical flagging with acknowledgement, so a dangerous result is never just filed away.' },
      { name: 'Report Verification', detail: 'Doctor, lab and patient verification with A4 printable lab reports.' },
      { name: 'Radiology & Scans', detail: 'Study ordering and a modality worklist for X-Ray, CT, MRI, Ultrasound and more.' },
      { name: 'Radiologist Reporting', detail: 'Scan performance tracking, reporting and verification, image attachments and printable A4 reports.' },
    ],
  },
  {
    icon: Pill,
    name: 'Pharmacy & Supplies',
    short: 'Dispensing, stock, CSSD & diet',
    copy: 'Batch and expiry aware dispensing, stock that deducts itself, and the kitchen census that follows the ward.',
    features: [
      { name: 'Pharmacy', detail: 'Prescription dispensing queue, batch and expiry tracking, automatic stock deduction and printable medicine receipts.' },
      { name: 'Walk-in POS Counter', detail: 'Point-of-sale counter billing with GST calculation for walk-in sales.' },
      { name: 'Stock & Stores (Inventory)', detail: 'Multi-location inventory, batch management, low-stock and near-expiry alerts, movement ledgers.' },
      { name: 'Sterilization (CSSD)', detail: 'Instrument sterilization cycles, batch tracking and sterile supply issue logs.' },
      { name: 'Diet & Kitchen', detail: 'Therapeutic diet catalog, inpatient diet orders and the daily kitchen meal census.' },
    ],
  },
  {
    icon: Wallet,
    name: 'Billing & Insurance',
    short: 'Invoices, payments & claims',
    copy: 'Charges capture themselves from OPD, lab, radiology, pharmacy and IPD into one itemized invoice — and overpayment is blocked.',
    features: [
      { name: 'Billing Summary', detail: 'Daily collections, outstanding balances and a cashier overview.' },
      { name: 'Invoices & Tariffs', detail: 'Configurable tariffs, automatic charge capture, discounts, refunds, advance deposits and A4 invoices.' },
      { name: 'Payments & Receipts', detail: 'Cash, card, UPI, bank transfer and online — split payments, overpayment protection, printable receipts.' },
      { name: 'Insurance Claims', detail: 'Provider/TPA setup, policy records, pre-authorization, claim submission and settlement tracking.' },
    ],
  },
  {
    icon: Ambulance,
    name: 'Hospital Operations',
    short: 'Blood bank to housekeeping',
    copy: 'The work behind the care: blood components, purchasing, equipment, cleaning and transport — tracked, not remembered.',
    features: [
      { name: 'Blood Bank', detail: 'Donor registration, eligibility screening, collection, PRBC/FFP/platelet separation, crossmatch checks and issue tracking.' },
      { name: 'Purchasing (Procurement)', detail: 'Purchase requests, orders, vendors and Goods Receipt Notes that add stock directly into inventory.' },
      { name: 'Equipment & Maintenance', detail: 'Equipment register, assignment and preventive/corrective maintenance tasks.' },
      { name: 'Housekeeping', detail: 'Room and bed cleaning tasks triggered automatically on discharge, with completion tracking.' },
      { name: 'Ambulance', detail: 'Dispatch, trip logs and patient transport tracking.' },
    ],
  },
  {
    icon: Landmark,
    name: 'Workforce, Finance & Governance',
    short: 'HR, accounts, audit & DPDP',
    copy: 'People, money and accountability in the same system as the care — including who changed what, and when.',
    features: [
      { name: 'Staff HR & Payroll', detail: 'Employee directory, attendance, leave, credential expiry tracking, salary structures and payslips.' },
      { name: 'Approvals Inbox', detail: 'One queue for discounts, leave requests, purchases and privacy requests.' },
      { name: 'Accounts (Finance & Ledger)', detail: 'Chart of accounts, journal entries and automated financial ledger postings.' },
      { name: 'Reports & Analytics', detail: 'Executive, operational, financial, clinical, diagnostic, HR and inventory analytics with branch, department and date filters.' },
      { name: 'Data Import', detail: 'Bulk patients, tariffs and medicines with mandatory dry-run error checking before anything is committed.' },
      { name: 'Audit Logs', detail: 'Filterable record of who changed what and when across clinical, billing, user and admin actions.' },
      { name: 'Privacy & DPDP Rights', detail: 'Consent tracking, access/export, correction and erasure requests, retention policies and incident management.' },
      { name: 'Settings, Integrations & Roles', detail: 'Branding, fees, GST, token prefixes, OPD hours, connected services and granular role permissions.' },
      { name: 'Patient Feedback (CRM)', detail: 'Satisfaction ratings, feedback collection and follow-up tracking.' },
    ],
  },
  {
    icon: UserCheck,
    name: 'Patient Self-Service Portal',
    short: 'Records in the patient’s hands',
    copy: 'Patients sign in, or activate with their hospital MRN and date of birth, and stop depending on the front desk for their own records.',
    features: [
      { name: 'Appointments', detail: 'View upcoming and past appointments and request bookings.' },
      { name: 'Records & Reports', detail: 'Prescriptions, verified lab reports, radiology reports, invoices and discharge summaries — viewable and downloadable.' },
      { name: 'Privacy Controls', detail: 'Manage privacy consents and submit data requests directly.' },
    ],
  },
  {
    icon: Network,
    name: 'Multi-Hospital Platform Management',
    short: 'For super admins',
    copy: 'Provision and govern many hospital organizations from one place, each fully isolated from the others.',
    features: [
      { name: 'Hospital Onboarding', detail: 'Organization, main branch, admin account, starter departments, module entitlements and license — one guided flow.' },
      { name: 'Module & License Control', detail: 'Enable or disable modules per organization and issue or verify signed subscription licenses.' },
      { name: 'Platform Health & Activity', detail: 'Database, cache, storage, scheduled tasks and onboarding/licensing activity across all hospitals.' },
    ],
  },
];

export function Modules() {
  const [active, setActive] = useState(1);
  const reduceMotion = useReducedMotion();
  const group = moduleGroups[active];

  return (
    <section id="features" className="mesh relative scroll-mt-24 overflow-hidden py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/3 h-80 w-[42rem] rounded-full bg-aqua/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="Module explorer"
          title="Ten module groups. Nothing bolted on."
          sub="Select a group to see exactly what is inside it — the complete functional list, from the queue board to DPDP privacy rights."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[21rem_1fr] lg:gap-8">
          {/* Tab rail: a raised slab on desktop, a scroll strip on mobile */}
          <div
            role="tablist"
            aria-label="Module groups"
            className="-mx-5 flex gap-2.5 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 lg:mx-0 lg:max-h-[46rem] lg:flex-col lg:overflow-y-auto lg:overflow-x-visible lg:rounded-[1.75rem] lg:border lg:border-borderline lg:bg-white/60 lg:p-3 lg:shadow-depth lg:backdrop-blur"
          >
            {moduleGroups.map((item, index) => {
              const selected = index === active;
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  id={`module-tab-${index}`}
                  aria-selected={selected}
                  aria-controls="module-panel"
                  onClick={() => setActive(index)}
                  className={`group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-2xl px-4 py-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua lg:w-full lg:shrink ${
                    selected
                      ? 'bg-gradient-to-br from-hover to-primary text-white shadow-glow lg:translate-x-1'
                      : 'border border-borderline bg-white/80 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_6px_16px_-10px_rgba(0,89,84,.4)] hover:-translate-y-0.5 hover:border-aqua lg:border-transparent lg:bg-transparent lg:shadow-none lg:hover:bg-ice'
                  }`}
                >
                  {selected && (
                    <span aria-hidden className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-mint to-transparent" />
                  )}
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl shadow-tile ${
                      selected
                        ? 'bg-gradient-to-br from-mint to-aqua text-primary'
                        : 'bg-gradient-to-br from-ice to-mint text-primary'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block whitespace-nowrap font-display text-sm font-bold leading-tight lg:whitespace-normal">
                      {item.name}
                    </span>
                    <span className={`mt-0.5 hidden text-xs lg:block ${selected ? 'text-mint/85' : 'text-muted'}`}>
                      {item.short}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={`ml-auto hidden font-display text-xs font-extrabold lg:block ${
                      selected ? 'text-mint' : 'text-hover/60'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div className="relative [perspective:1400px]">
            <div aria-hidden className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-br from-aqua/25 via-transparent to-primary/10 blur-xl" />
            <div
              id="module-panel"
              role="tabpanel"
              aria-labelledby={`module-tab-${active}`}
              className="card3d relative min-h-[32rem] overflow-hidden rounded-[1.9rem] p-7 sm:p-10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={group.name}
                  initial={reduceMotion ? false : { opacity: 0, y: 22, rotateX: 4 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[8rem] font-extrabold leading-none text-primary/[0.06] sm:text-[10rem]"
                  >
                    {String(active + 1).padStart(2, '0')}
                  </span>
                  <div aria-hidden className="pointer-events-none absolute -left-20 -top-20 h-52 w-52 rounded-full bg-mint/90 blur-3xl" />

                  <div className="relative flex flex-wrap items-center gap-5">
                    <IconTile icon={group.icon} />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-hover">
                        Module group {String(active + 1).padStart(2, '0')} of 10 · {group.short}
                      </p>
                      <h3 className="mt-1.5 text-balance font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
                        {group.name}
                      </h3>
                    </div>
                  </div>

                  <p className="relative mt-5 max-w-2xl text-pretty leading-relaxed text-muted">{group.copy}</p>
                  <EcgLine className="relative mt-6 h-7 w-full text-aqua/70" />

                  <ul className="relative mt-7 grid gap-3 sm:grid-cols-2">
                    {group.features.map((feature, index) => (
                      <motion.li
                        key={feature.name}
                        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.05 + index * 0.045, ease: [0.16, 1, 0.3, 1] }}
                        className="group flex gap-3 rounded-2xl border border-borderline bg-gradient-to-b from-white to-ice/70 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,.95),0_10px_22px_-16px_rgba(0,89,84,.5)] transition-transform duration-300 hover:-translate-y-1"
                      >
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-aqua to-primary text-white shadow-tile">
                          <Check className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        <span>
                          <span className="block font-display text-sm font-bold leading-snug text-ink">{feature.name}</span>
                          <span className="mt-1 block text-[13px] leading-relaxed text-muted">{feature.detail}</span>
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================================================================== */
/*  Roles — eight workspaces, real screens where we have them            */
/* ===================================================================== */

type Role = {
  icon: LucideIcon;
  name: string;
  sees: string;
  tags: string[];
  screen?: { src: string; alt: string };
};

const roles: Role[] = [
  {
    icon: ClipboardList,
    name: 'Receptionist',
    sees: 'Patient registration, appointments, queue check-in and the waiting room display controls.',
    tags: ['MRN registration', 'T-001 tokens', 'TV display'],
  },
  {
    icon: Stethoscope,
    name: 'Doctor',
    sees: 'The daily schedule, waiting patients, the consultation workspace, inpatient rounds and discharge summaries.',
    tags: ['SOAP notes', 'Prescriptions', 'Lab & scan orders'],
    screen: { src: '/screens/05-doctor-dashboard.png', alt: 'Atriowings HMS doctor dashboard — real product screen' },
  },
  {
    icon: HeartPulse,
    name: 'Nurse',
    sees: 'OPD vitals, the inpatient nursing station, NEWS2 early-warning tracking, medication administration and diet/care plans.',
    tags: ['Vitals & NEWS2', 'MAR', 'Care plans'],
    screen: { src: '/screens/06-nurse-dashboard.png', alt: 'Atriowings HMS nurse dashboard — real product screen' },
  },
  {
    icon: ScanLine,
    name: 'Lab Technician & Radiographer',
    sees: 'Incoming test and scan orders, sample collection, result entry, report verification and printable diagnostic reports.',
    tags: ['Worklists', 'Critical values', 'A4 reports'],
  },
  {
    icon: Pill,
    name: 'Pharmacist',
    sees: 'Prescriptions waiting to be dispensed, batch and expiry selection, stock deduction and walk-in counter sales.',
    tags: ['Batch & expiry', 'POS + GST', 'Stock deduction'],
    screen: { src: '/screens/07-pharmacist-dashboard.png', alt: 'Atriowings HMS pharmacist dashboard — real product screen' },
  },
  {
    icon: Receipt,
    name: 'Billing Clerk',
    sees: 'Pending charges, invoices, discounts, advance deposits, payments, receipts and insurance claims.',
    tags: ['Single invoice', 'UPI & split pay', 'Claims'],
  },
  {
    icon: LayoutDashboard,
    name: 'Hospital Admin',
    sees: 'Hospital-wide dashboards, staff and user management, departments, tariffs, reports, audit history and privacy settings.',
    tags: ['Dashboards', 'Tariffs', 'Audit history'],
    screen: { src: '/screens/01-admin-dashboard.png', alt: 'Atriowings HMS hospital admin dashboard — real product screen' },
  },
  {
    icon: Network,
    name: 'Platform Super Admin',
    sees: 'Multiple hospitals and organizations, branch setups, enabled features, licenses and overall system health.',
    tags: ['Onboarding', 'Licenses', 'Platform health'],
  },
];

export function Roles() {
  return (
    <section id="roles" className="relative scroll-mt-24 overflow-hidden bg-canvas py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-32 h-96 w-96 rounded-full bg-mint/80 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-aqua/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="Role-based workspaces"
          title="Eight people sign in. Eight different hospitals appear."
          sub="The software adjusts itself to each person’s role and branch. Four of the cards below carry the real dashboard from the product."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4 [perspective:1500px]">
          {roles.map((role, index) => (
            <Reveal key={role.name} delay={(index % 4) * 0.09} className="h-full">
              <Tilt max={6} className="h-full">
                <article className="card3d group relative flex h-full flex-col overflow-hidden rounded-[1.7rem] p-6">
                  <div aria-hidden className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent" />
                  <span
                    aria-hidden
                    className="absolute right-5 top-5 font-display text-xs font-extrabold tracking-widest text-hover/60"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  {role.screen ? (
                    <div className="relative mb-6 [perspective:900px]">
                      <div aria-hidden className="absolute -inset-2 rounded-[1.4rem] bg-aqua/25 blur-lg" />
                      <div className="relative overflow-hidden rounded-xl bg-white p-1 shadow-depth ring-1 ring-borderline transition-transform duration-500 [transform:rotateX(9deg)_rotateY(-7deg)_rotateZ(-1deg)] group-hover:[transform:rotateX(0deg)_rotateY(0deg)_rotateZ(0deg)]">
                        <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                          <Image
                            src={role.screen.src}
                            alt={role.screen.alt}
                            fill
                            sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 300px"
                            className="object-cover object-top"
                          />
                          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-primary/10" />
                        </div>
                      </div>
                      <span className="glass absolute -bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary shadow-depth">
                        <span className="h-1.5 w-1.5 rounded-full bg-success" /> Real screen
                      </span>
                    </div>
                  ) : (
                    <div className="relative mb-6 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-borderline bg-gradient-to-br from-ice via-mint/60 to-aqua/25">
                      <div aria-hidden className="absolute h-36 w-36 rounded-full border border-aqua/40" />
                      <div aria-hidden className="absolute h-52 w-52 rounded-full border border-dashed border-hover/25" />
                      <EcgLine className="absolute inset-x-0 top-1/2 h-10 w-full -translate-y-1/2 text-aqua/50" />
                      <span className="float-slow relative" style={{ animationDelay: `${-index * 1.3}s` }}>
                        <IconTile icon={role.icon} />
                      </span>
                    </div>
                  )}

                  <h3 className="relative font-display text-xl font-bold leading-tight tracking-tight text-ink">
                    {role.name}
                  </h3>
                  <p className="relative mt-2.5 flex-1 text-sm leading-relaxed text-muted">{role.sees}</p>

                  <ul className="relative mt-5 flex flex-wrap gap-1.5 border-t border-borderline pt-5">
                    {role.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-ice px-2.5 py-1 text-[11px] font-bold text-primary shadow-[inset_0_1px_0_rgba(255,255,255,.9)] ring-1 ring-borderline"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================================================================== */
/*  Benefits + built-in safeguards                                       */
/* ===================================================================== */

const benefits: { icon: LucideIcon; title: string; copy: string }[] = [
  {
    icon: Workflow,
    title: 'Registered once, never re-typed',
    copy: 'One MRN follows the patient from reception to consultation, lab, pharmacy, billing and the ward — no paper registers, no repeated data entry.',
  },
  {
    icon: Bell,
    title: 'The hospital tells you what needs you',
    copy: 'Live daily workload per person, critical lab value alerts, pending approvals and emergency wait-time escalation.',
  },
  {
    icon: Receipt,
    title: 'Charges capture themselves',
    copy: 'Consultation, lab, scans, medicines and inpatient care flow into a single itemized invoice with tariffs, discounts and advances.',
  },
  {
    icon: BedDouble,
    title: 'Beds, queues and stock stay live',
    copy: 'A visual bed board, a queue that moves on the waiting room TV, and inventory with low-stock and near-expiry alerts.',
  },
  {
    icon: UserCheck,
    title: 'Patients carry their own records',
    copy: 'Prescriptions, verified reports, invoices and discharge summaries in the patient portal, with follow-up booking.',
  },
  {
    icon: Building2,
    title: 'Branches without the blur',
    copy: 'Multiple organizations and branches under one platform, each with its own modules, license, tariffs and staff.',
  },
];

const safeguards: { icon: LucideIcon; title: string; copy: string }[] = [
  {
    icon: ShieldCheck,
    title: 'Strict hospital & branch isolation',
    copy: 'One organization can never see or modify another hospital’s patients, bills or records.',
  },
  {
    icon: ScrollText,
    title: 'Full audit logs',
    copy: 'Who changed what and when — clinical, billing, user-role and privacy actions, filterable.',
  },
  {
    icon: KeyRound,
    title: 'DPDP privacy rights',
    copy: 'Consent tracking, access/export, correction and erasure requests, retention and incident management.',
  },
  {
    icon: ClipboardCheck,
    title: 'Billing clearance before discharge',
    copy: 'Discharge checks billing clearance, then the bed moves automatically to housekeeping.',
  },
  {
    icon: Lock,
    title: 'Locked clinical records',
    copy: 'Completed consultations and finalized discharge summaries are locked against silent edits.',
  },
  {
    icon: Wallet,
    title: 'Overpayment blocking',
    copy: 'Invoices block overpayment across cash, card, UPI, bank transfer, online and split payments.',
  },
  {
    icon: CalendarCheck,
    title: 'Double-booking prevention',
    copy: 'Slots follow real working hours and leave calendars; future-date check-ins are refused.',
  },
  {
    icon: Activity,
    title: 'Indian date & time standard',
    copy: 'Dates and times formatted consistently in Indian format — dd/MM/yyyy and IST, everywhere.',
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="mesh relative scroll-mt-24 overflow-hidden py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-aqua/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="Why hospitals choose it"
          title="Calmer days, because the system does the chasing"
          sub="Every benefit below is a workflow that already exists in the software — not a promise about a future release."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={(index % 3) * 0.1} className="h-full">
              <article className="card3d group relative h-full overflow-hidden rounded-[1.6rem] p-7 transition-transform duration-500 hover:-translate-y-2">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-mint opacity-70 blur-2xl transition-transform duration-500 group-hover:scale-150"
                />
                <div className="relative">
                  <IconTile icon={benefit.icon} />
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug tracking-tight text-ink">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{benefit.copy}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Safeguards: a dark, vault-like slab */}
        <Reveal delay={0.08}>
          <div className="mesh-dark relative mt-10 overflow-hidden rounded-[2rem] p-7 shadow-depth sm:p-10 lg:p-12">
            <div aria-hidden className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent" />
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-aqua/20 blur-3xl" />
            <EcgLine className="pointer-events-none absolute inset-x-0 bottom-6 h-16 w-full text-aqua/15" />

            <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-aqua/35 bg-aqua/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-mint">
                  <ShieldCheck className="h-3.5 w-3.5 text-aqua" aria-hidden /> Built-in safeguards
                </p>
                <h3 className="mt-5 text-balance font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                  Controls the software refuses to skip
                </h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-mint/75">
                Financial and clinical controls are enforced by the system itself — they do not
                depend on someone remembering a rule at the end of a long shift.
              </p>
            </div>

            <ul className="relative mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {safeguards.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="group relative overflow-hidden rounded-2xl border border-mint/15 bg-white/[0.06] p-5 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-aqua/40 hover:bg-white/[0.09]"
                  >
                    <span aria-hidden className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-aqua/70 to-transparent" />
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-mint via-aqua to-hover text-ink shadow-tile">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h4 className="mt-4 font-display text-[15px] font-bold leading-snug text-white">{item.title}</h4>
                    <p className="mt-2 text-[13px] leading-relaxed text-mint/75">{item.copy}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ===================================================================== */
/*  How it works — onboarding, exactly as the product does it            */
/* ===================================================================== */

const onboarding: { icon: LucideIcon; title: string; copy: string; points: string[] }[] = [
  {
    icon: Hospital,
    title: 'Onboard the hospital',
    copy: 'A guided flow provisions the organization, its main branch, the admin account and starter departments.',
    points: ['Organization & main branch', 'Admin account', 'Starter departments'],
  },
  {
    icon: KeyRound,
    title: 'Enable modules & license',
    copy: 'Modules are switched on per organization, and a signed subscription license is issued and verified.',
    points: ['Module entitlements', 'Signed license', 'Branch setup'],
  },
  {
    icon: Users,
    title: 'Set up staff & roles',
    copy: 'Staff accounts get branch and department access with granular role permissions — each person sees their own workspace.',
    points: ['8 role workspaces', 'Doctor schedules & leave', 'Tariffs, GST & token prefixes'],
  },
  {
    icon: Upload,
    title: 'Import data, dry-run first',
    copy: 'Patients, tariffs and medicines import in bulk, with mandatory dry-run error checking before anything is committed.',
    points: ['Patients & tariffs', 'Medicines', 'Errors caught before commit'],
  },
  {
    icon: Rocket,
    title: 'Run the hospital, live',
    copy: 'Registration to discharge on one record, with dashboards, audit logs and platform health watching over it.',
    points: ['Live queues & bed board', 'Reports & analytics', 'Audit & privacy controls'],
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative scroll-mt-24 overflow-hidden bg-canvas py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-72 w-[52rem] -translate-x-1/2 rounded-full bg-mint/80 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="How it works"
          title="From a new hospital to a live one, in five moves"
          sub="The onboarding the product itself provides — guided provisioning, licensed modules, role setup and a dry-run before your data lands."
        />

        <div className="relative mt-20">
          {/* The trace the steps climb along */}
          <EcgLine className="pointer-events-none absolute -top-8 left-0 hidden h-14 w-full text-aqua/60 drop-shadow-[0_0_10px_rgba(93,193,185,.7)] lg:block" />

          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5 [perspective:1500px]">
            {onboarding.map((step, index) => (
              <Reveal
                key={step.title}
                delay={index * 0.1}
                className={`h-full ${index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className={`h-full ${index % 2 === 1 ? 'lg:translate-y-10' : ''}`}>
                  <Tilt max={6} className="h-full">
                    <article className="card3d relative flex h-full flex-col overflow-hidden rounded-[1.6rem] p-6">
                      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ice to-transparent" />
                      <div aria-hidden className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent" />

                      <div className="relative flex items-start justify-between">
                        <IconTile icon={step.icon} />
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-mint via-aqua to-primary font-display text-sm font-extrabold text-ink shadow-tile ring-4 ring-ice">
                          {index + 1}
                        </span>
                      </div>

                      <h3 className="relative mt-5 font-display text-lg font-bold leading-snug tracking-tight text-ink">
                        {step.title}
                      </h3>
                      <p className="relative mt-2.5 flex-1 text-[13px] leading-relaxed text-muted">{step.copy}</p>

                      <ul className="relative mt-5 space-y-2 border-t border-borderline pt-5">
                        {step.points.map((point) => (
                          <li key={point} className="flex items-start gap-2 text-xs font-semibold leading-snug text-primary">
                            <FileCheck className="mt-px h-3.5 w-3.5 shrink-0 text-hover" aria-hidden />
                            {point}
                          </li>
                        ))}
                      </ul>

                      {index < onboarding.length - 1 && (
                        <ArrowRight
                          aria-hidden
                          className="absolute -right-1 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-aqua lg:block"
                        />
                      )}
                    </article>
                  </Tilt>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-16 flex max-w-3xl flex-col items-center gap-4 text-center lg:mt-24">
            <span className="inline-flex items-center gap-2 rounded-full border border-borderline bg-white/80 px-4 py-2 text-xs font-bold text-muted shadow-depth">
              <Database className="h-4 w-4 text-primary" aria-hidden />
              Mandatory dry-run error checking before any import is committed
            </span>
            <p className="text-sm leading-relaxed text-muted">
              No invented go-live timelines and no guarantees we cannot show you in the product.
              Book a demo and watch the onboarding flow, the module switches and the dry-run
              import happen on a real screen.
            </p>
            <a
              href="#demo"
              className="btn-shine group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-hover to-primary px-7 py-4 font-display text-base font-bold text-white shadow-glow transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2"
            >
              See it on a real screen
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
