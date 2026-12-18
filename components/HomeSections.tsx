'use client';

import { useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  Ambulance,
  ArrowRight,
  BadgeCheck,
  BedDouble,
  CalendarCheck,
  Check,
  ClipboardCheck,
  ClipboardList,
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
  ScanLine,
  ScrollText,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { EcgLine, IconTile, Reveal, SectionHead } from '@/components/ui';

/** Arrow / Home / End navigation shared by the module and role tablists. */
function handleTabKeyDown(
  event: KeyboardEvent<HTMLDivElement>,
  active: number,
  count: number,
  onChange: (index: number) => void,
) {
  let next: number | null = null;
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (active + 1) % count;
  else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (active - 1 + count) % count;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = count - 1;
  if (next === null) return;
  event.preventDefault();
  onChange(next);
  event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
}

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

        {/* Three portals as editorial split rows — one record, read top to bottom */}
        <div className="mt-16 border-t border-borderline">
          {portals.map((portal, index) => (
            <Reveal key={portal.name} delay={index * 0.08}>
              <article className="group relative grid gap-7 border-b border-borderline py-10 transition-colors duration-500 hover:bg-white/70 sm:px-6 lg:grid-cols-[6.5rem_minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:py-12 lg:px-8">
                {/* Accent that wakes up on hover */}
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-aqua via-hover to-primary transition-transform duration-500 group-hover:scale-y-100"
                />

                <div className="flex items-start gap-5 lg:flex-col lg:gap-6">
                  <span
                    aria-hidden
                    className="select-none font-display text-5xl font-extrabold leading-none tracking-tight text-primary/15 transition-colors duration-500 group-hover:text-aqua lg:text-6xl"
                  >
                    0{index + 1}
                  </span>
                  <IconTile icon={portal.icon} className="shrink-0" />
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-hover">{portal.who}</p>
                  <h3 className="mt-2.5 text-balance font-display text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
                    {portal.name}
                  </h3>
                  <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted">{portal.copy}</p>
                  <EcgLine className="mt-6 h-6 w-44 text-aqua/70" />
                </div>

                <ul className="divide-y divide-borderline/80 lg:pt-1">
                  {portal.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 py-3.5 text-sm leading-snug text-muted first:pt-0 last:pb-0">
                      <span className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-aqua to-primary text-white shadow-tile">
                        <Check className="h-3 w-3" aria-hidden />
                      </span>
                      <span className="font-medium text-ink/80">{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="relative mt-12 overflow-hidden rounded-[1.75rem] bg-gradient-to-r from-primary via-primary to-hover p-7 shadow-depth sm:p-9">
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
          title="Follow one patient, door to discharge"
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
            onKeyDown={(event) => handleTabKeyDown(event, active, moduleGroups.length, setActive)}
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
                  tabIndex={selected ? 0 : -1}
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

                  <ul className="relative mt-3 grid border-t border-borderline sm:grid-cols-2 sm:gap-x-12">
                    {group.features.map((feature, index) => (
                      <motion.li
                        key={feature.name}
                        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.05 + index * 0.045, ease: [0.16, 1, 0.3, 1] }}
                        className="flex gap-3.5 border-b border-borderline py-5"
                      >
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-aqua to-primary text-white shadow-tile">
                          <Check className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-baseline gap-2.5">
                            <span aria-hidden className="font-display text-[11px] font-extrabold tracking-widest text-hover/70">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="font-display text-[15px] font-bold leading-snug text-ink">{feature.name}</span>
                          </span>
                          <span className="mt-1.5 block text-[13px] leading-relaxed text-muted">{feature.detail}</span>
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
    screen: { src: '/screens/03-appointments-schedules.png', alt: 'Atriowings HMS appointments and schedules — real product screen' },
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
    screen: { src: '/screens/04-clinical-laboratory.png', alt: 'Atriowings HMS clinical laboratory — real product screen' },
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
    screen: { src: '/screens/08-revenue-billing.png', alt: 'Atriowings HMS revenue and billing — real product screen' },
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
  const [active, setActive] = useState(1);
  const reduceMotion = useReducedMotion();
  const role = roles[active];

  return (
    <section id="roles" className="relative scroll-mt-24 overflow-hidden bg-canvas py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-32 h-96 w-96 rounded-full bg-mint/80 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-aqua/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="Role-based workspaces"
          title="Eight people sign in. Eight different hospitals appear."
          sub="The software adjusts itself to each person’s role and branch. Choose a role to see their workspace — seven carry the real screen from the product."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[22rem_minmax(0,1fr)]">
          {/* Role index: divided rows on desktop, a scroll strip on mobile */}
          <div
            role="tablist"
            aria-label="Staff roles"
            onKeyDown={(event) => handleTabKeyDown(event, active, roles.length, setActive)}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-0 lg:self-start lg:overflow-visible lg:border-t lg:border-borderline lg:px-0 lg:pb-0"
          >
            {roles.map((item, index) => {
              const selected = index === active;
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  id={`role-tab-${index}`}
                  aria-selected={selected}
                  aria-controls="role-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className={`group relative flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua lg:w-full lg:shrink lg:rounded-none lg:border-b lg:border-borderline lg:px-5 lg:py-[1.15rem] ${
                    selected
                      ? 'bg-gradient-to-r from-primary to-hover text-white shadow-glow'
                      : 'border border-borderline bg-white/80 text-ink hover:border-aqua hover:bg-ice lg:border-x-0 lg:border-t-0 lg:bg-transparent'
                  }`}
                >
                  {selected && (
                    <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-1 bg-aqua lg:block" />
                  )}
                  <span
                    aria-hidden
                    className={`hidden font-display text-[11px] font-extrabold tracking-widest lg:block ${
                      selected ? 'text-mint' : 'text-hover/60'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full shadow-tile ${
                      selected ? 'bg-gradient-to-br from-mint to-aqua text-primary' : 'bg-gradient-to-br from-ice to-mint text-primary'
                    }`}
                  >
                    <Icon className="h-[1.1rem] w-[1.1rem]" aria-hidden />
                  </span>
                  <span className="whitespace-nowrap font-display text-sm font-bold leading-tight lg:whitespace-normal lg:text-[15px]">
                    {item.name}
                  </span>
                  <ArrowRight
                    aria-hidden
                    className={`ml-auto hidden h-4 w-4 shrink-0 transition-all duration-300 lg:block ${
                      selected ? 'translate-x-0 text-mint opacity-100' : '-translate-x-1 text-hover opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Workspace detail */}
          <div className="relative min-w-0">
            <div aria-hidden className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-br from-aqua/25 via-transparent to-primary/10 blur-xl" />
            <div
              id="role-panel"
              role="tabpanel"
              aria-labelledby={`role-tab-${active}`}
              className="card3d relative overflow-hidden rounded-[1.9rem] p-6 sm:p-9"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={role.name}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-7 select-none font-display text-[7rem] font-extrabold leading-none text-primary/[0.06] sm:text-[9rem]"
                  >
                    {String(active + 1).padStart(2, '0')}
                  </span>

                  <div className="relative">
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-hover">
                      Role {String(active + 1).padStart(2, '0')} of 08
                    </p>
                    <h3 className="mt-2 text-balance font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
                      {role.name}
                    </h3>
                    <p className="mt-3.5 max-w-2xl text-pretty leading-relaxed text-muted">{role.sees}</p>
                    <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                      {role.tags.map((tag) => (
                        <li key={tag} className="flex items-center gap-2 text-sm font-bold text-primary">
                          <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-aqua to-primary text-white shadow-tile">
                            <Check className="h-3 w-3" aria-hidden />
                          </span>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {role.screen ? (
                    <figure className="relative mt-8 overflow-hidden rounded-2xl bg-white shadow-depth ring-1 ring-borderline">
                      <div className="flex items-center gap-2 border-b border-borderline bg-gradient-to-r from-ice to-white px-4 py-2.5">
                        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-aqua" />
                        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-hover/60" />
                        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-primary/40" />
                        <span className="ml-2 truncate text-xs font-bold text-muted">
                          Atriowings HMS · {role.name}
                        </span>
                        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ice px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary ring-1 ring-borderline">
                          <span className="h-1.5 w-1.5 rounded-full bg-success" /> Real screen
                        </span>
                      </div>
                      <div className="relative aspect-[1366/768] w-full">
                        <Image
                          src={role.screen.src}
                          alt={role.screen.alt}
                          fill
                          sizes="(max-width: 1024px) 92vw, 820px"
                          className="object-cover"
                        />
                      </div>
                    </figure>
                  ) : (
                    <div className="mesh-dark relative mt-8 flex aspect-[1366/768] min-h-[24rem] w-full flex-col items-center justify-center overflow-hidden rounded-2xl px-6 py-10 text-center shadow-depth sm:min-h-0">
                      <div aria-hidden className="pointer-events-none absolute h-56 w-56 rounded-full border border-aqua/30" />
                      <div aria-hidden className="pointer-events-none absolute h-80 w-80 rounded-full border border-dashed border-mint/20" />
                      <div aria-hidden className="pointer-events-none absolute -top-20 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-aqua/20 blur-3xl" />
                      <EcgLine className="pointer-events-none absolute inset-x-0 top-1/2 h-16 w-full -translate-y-1/2 text-aqua/35" />
                      <span className="float-slow relative">
                        <IconTile icon={role.icon} />
                      </span>
                      <p className="relative mt-6 max-w-md text-balance font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                        One control room for every hospital in the group
                      </p>
                      <p className="relative mt-3 max-w-md text-sm leading-relaxed text-mint/80">
                        Guided onboarding, module entitlements switched on per organization, signed
                        subscription licenses, and platform health — with strict isolation between
                        every hospital.
                      </p>
                    </div>
                  )}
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
/*  Safeguards — controls as a table, not cards                          */
/* ===================================================================== */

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

export function Safeguards() {
  return (
    <section id="safeguards" className="mesh-dark relative scroll-mt-24 overflow-hidden py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-aqua/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-hover/20 blur-3xl" />
      <EcgLine className="pointer-events-none absolute inset-x-0 bottom-8 h-16 w-full text-aqua/10" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          dark
          eyebrow="Built-in safeguards"
          title="Controls the software refuses to skip"
          sub="Financial and clinical controls are enforced by the system itself — they do not depend on someone remembering a rule at the end of a long shift."
        />

        <div className="mt-16 border-t border-mint/15">
          {safeguards.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={(index % 4) * 0.06}>
                <div className="group relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 gap-y-2 border-b border-mint/15 px-2 py-6 transition-colors duration-500 hover:bg-white/[0.045] sm:grid-cols-[3rem_minmax(0,4fr)_minmax(0,6fr)_1.75rem] sm:items-center sm:gap-x-7 sm:px-5">
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-mint via-aqua to-hover transition-transform duration-500 group-hover:scale-y-100"
                  />
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-mint via-aqua to-hover text-ink shadow-tile sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="flex min-w-0 items-baseline gap-3 font-display text-base font-bold leading-snug text-white sm:text-lg">
                    <span aria-hidden className="hidden font-display text-[11px] font-extrabold tracking-widest text-aqua/80 lg:inline">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {item.title}
                  </h3>
                  <p className="col-start-2 min-w-0 text-sm leading-relaxed text-mint/75 sm:col-start-auto">
                    {item.copy}
                  </p>
                  <span className="hidden h-7 w-7 place-items-center rounded-full border border-aqua/40 bg-aqua/10 text-aqua sm:grid">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
