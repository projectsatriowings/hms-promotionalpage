'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  BedDouble,
  Building2,
  CalendarCheck,
  FlaskConical,
  HeartPulse,
  Lock,
  ScrollText,
  ShieldCheck,
  Sparkles,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';
import { EcgLine, Tilt } from '@/components/ui';

const trustChips: { icon: LucideIcon; label: string }[] = [
  { icon: ShieldCheck, label: 'Strict hospital & branch isolation' },
  { icon: ScrollText, label: 'Full audit logs' },
  { icon: UserCheck, label: 'Patient self-service portal' },
  { icon: CalendarCheck, label: 'IST · dd/MM/yyyy' },
];

const stats = [
  { value: 10, label: 'Module groups', note: 'Clinical to governance' },
  { value: 3, label: 'Portals', note: 'Staff, patient & platform' },
  { value: 8, label: 'Role workspaces', note: 'Reception to super admin' },
  { value: 10, label: 'Real product screens', note: 'Shown on this page' },
] as const;

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return <span ref={ref}>{display}</span>;
}

function QueueChip() {
  return (
    <div className="glass float-slow absolute left-2 top-2 z-20 rounded-2xl p-2.5 shadow-depth sm:-left-2 sm:p-3 lg:-left-4 lg:top-4">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-aqua to-primary text-white shadow-tile">
          <HeartPulse className="h-4 w-4" aria-hidden />
        </span>
        <div className="text-left">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">OPD Queue</p>
          <p className="font-display text-xs font-bold text-ink sm:text-sm">
            T-001 <span className="text-primary">· Called</span>
          </p>
          <p className="hidden text-[11px] text-muted sm:block">Waiting room TV display</p>
        </div>
        <span className="relative ml-1 flex h-2.5 w-2.5 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
        </span>
      </div>
    </div>
  );
}

function BedChip() {
  const beds = [
    { label: 'Available', dot: 'bg-success' },
    { label: 'Occupied', dot: 'bg-primary' },
    { label: 'Cleaning', dot: 'bg-amber' },
  ];
  return (
    <div
      className="glass float-slow absolute right-2 top-[34%] z-20 hidden rounded-2xl p-3 shadow-depth xl:block"
      style={{ animationDelay: '-2.5s' }}
    >
      <div className="mb-2 flex items-center gap-2 text-left">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-hover to-primary text-white shadow-tile">
          <BedDouble className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <p className="font-display text-xs font-bold leading-none text-ink">Live Bed Board</p>
          <p className="mt-1 text-[10px] text-muted">Every ward, at a glance</p>
        </div>
      </div>
      <ul className="space-y-1">
        {beds.map((bed) => (
          <li key={bed.label} className="flex items-center gap-2 text-[11px] font-medium text-muted">
            <span className={`h-2 w-2 rounded-full ${bed.dot}`} />
            {bed.label}
            <span className="ml-auto h-1.5 w-8 rounded-full bg-gradient-to-r from-aqua/70 to-mint" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function LabChip() {
  return (
    <div
      className="glass float-slow absolute bottom-2 right-2 z-20 hidden rounded-2xl p-2.5 shadow-depth sm:block sm:-bottom-3 lg:left-4 lg:right-auto"
      style={{ animationDelay: '-5s' }}
    >
      <div className="flex items-center gap-2.5 text-left">
        <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-mint to-aqua text-primary shadow-tile">
          <FlaskConical className="h-4 w-4" aria-hidden />
          <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-success text-white shadow-tile">
            <BadgeCheck className="h-2.5 w-2.5" aria-hidden />
          </span>
        </span>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Laboratory</p>
          <p className="font-display text-xs font-bold text-ink sm:text-sm">Lab Report Verified</p>
          <p className="text-[10px] text-muted">Ready in the patient portal</p>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mesh relative overflow-hidden bg-canvas pb-8 pt-4 sm:pt-6 lg:pb-10 lg:pt-6">
      {/* Atmosphere: aqua glow behind the building, pulse rings, fine clinical grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-0 h-[34rem] w-[46rem] rounded-full bg-aqua/25 blur-3xl" />
        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-mint/70 blur-3xl" />
        <div className="absolute -right-32 top-24 h-80 w-80 rounded-full bg-hover/20 blur-3xl" />
        <div className="absolute -right-24 top-16 hidden h-[40rem] w-[40rem] rounded-full border border-aqua/20 lg:block" />
        <div className="absolute right-4 top-36 hidden h-[30rem] w-[30rem] rounded-full border border-dashed border-hover/20 lg:block" />
        <div
          className="absolute inset-x-0 bottom-0 h-56 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(0,89,84,.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,89,84,.12) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'linear-gradient(to top, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to top, black, transparent)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Content left · 3D hospital on the side */}
        <div className="grid items-center gap-8 lg:grid-cols-[1.06fr_1fr] lg:gap-8 xl:gap-10">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0"
          >
            <span className="glass inline-flex max-w-full flex-wrap items-center gap-2 rounded-full py-1 pl-1 pr-3.5 text-xs font-bold tracking-wide text-primary shadow-depth">
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-primary to-hover px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-white">
                <Sparkles className="h-3 w-3" aria-hidden /> Atriowings HMS
              </span>
              All-in-one hospital management software
            </span>

            <h1 className="mt-4 text-balance font-display text-[2.2rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[2.9rem] xl:text-[3.35rem]">
              Enterprise HMS for{' '}
              <span className="text-gradient">Hospitals and Clinics</span>
            </h1>

            <p className="mt-3 inline-flex items-center gap-2 font-display text-sm font-bold text-primary">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-borderline bg-white/80 text-hover shadow-tile">
                <Building2 className="h-3.5 w-3.5" aria-hidden />
              </span>
              And multi-branch groups — every branch strictly isolated
            </p>

            <div className="mt-3 flex items-center gap-3">
              <p className="min-w-0 font-display text-base font-bold tracking-tight text-primary sm:text-xl">
                Every department. <span className="text-gradient">One connected system.</span>
              </p>
              <EcgLine className="h-6 min-w-0 flex-1 text-aqua drop-shadow-[0_0_10px_rgba(127,181,178,.7)]" />
            </div>

            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
              Front desk, doctors, nurses, laboratory, radiology, pharmacy, billing, inpatient
              wards, operations, HR and management — connected in a single system, so patient
              information flows smoothly without paper registers or repeated data entry.
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a
                href="#demo"
                className="btn-shine group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#059669] to-[#10A37F] px-6 py-3 font-display text-sm font-bold text-white shadow-glow transition-transform duration-300 hover:-translate-y-0.5 hover:from-[#005954] hover:to-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 sm:w-auto sm:text-base"
              >
                Book a Demo
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </a>
              <a
                href="#features"
                className="glass inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3 font-display text-sm font-bold text-primary shadow-depth transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 sm:w-auto sm:text-base"
              >
                <HeartPulse className="h-4 w-4 text-hover" aria-hidden />
                Explore Features
              </a>
            </div>

            <ul className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
              {trustChips.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-borderline bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-muted shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_4px_12px_-6px_rgba(0,89,84,.3)] backdrop-blur sm:px-3 sm:text-xs"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ---- 3D cutaway hospital, on the side ---- */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full min-w-0 max-w-xl px-1 pb-4 pt-2 sm:px-2 lg:max-w-none"
          >
            {/* Glowing ECG running behind the building */}
            <div aria-hidden className="pointer-events-none absolute -inset-x-6 top-1/2 z-0 -translate-y-1/2 sm:-inset-x-12">
              <EcgLine className="h-28 w-full text-aqua opacity-70 drop-shadow-[0_0_14px_rgba(127,181,178,.8)] sm:h-36" />
            </div>
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[72%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aqua/35 blur-3xl" />

            {/* Perspective floor */}
            <div aria-hidden className="pointer-events-none absolute -bottom-9 left-1/2 z-0 h-24 w-[92%] -translate-x-1/2 rounded-[100%] bg-primary/25 blur-2xl" />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-5 left-1/2 z-0 h-16 w-[86%] -translate-x-1/2 rounded-[100%] border border-aqua/50 bg-gradient-to-b from-mint/60 to-transparent"
            />

            <div className="[perspective:1600px]">
              <Tilt max={6} className="relative z-10">
                <div className="float-slow relative rounded-[1.75rem] bg-gradient-to-b from-white via-ice to-borderline p-2 shadow-depth ring-1 ring-white sm:rounded-[2.25rem] sm:p-2.5">
                  <div className="relative overflow-hidden rounded-[1.35rem] ring-1 ring-primary/15 sm:rounded-[1.85rem]">
                    <Image
                      src="/hero-hospital.webp"
                      alt="Atriowings HMS — a connected hospital, from front desk to discharge"
                      width={2048}
                      height={1152}
                      priority
                      sizes="(max-width: 1024px) 100vw, 700px"
                      className="h-auto w-full object-cover"
                    />
                    {/* Glass sheen + depth vignette */}
                    <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/35 via-transparent to-primary/10" />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(112deg, transparent 38%, rgba(255,255,255,.38) 47%, rgba(205,238,226,.14) 53%, transparent 62%)',
                      }}
                    />
                    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/25 to-transparent" />

                    <div className="glass absolute bottom-3 right-3 hidden items-center gap-2 rounded-full py-1.5 pl-2 pr-3.5 text-[11px] font-bold text-primary md:inline-flex lg:hidden xl:inline-flex">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-white">
                        <Lock className="h-3 w-3" aria-hidden />
                      </span>
                      Role &amp; branch aware, from sign-in
                    </div>
                  </div>
                  {/* Bezel highlight */}
                  <div aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
                </div>
              </Tilt>
            </div>

            <QueueChip />
            <BedChip />
            <LabChip />
          </motion.div>
        </div>

        {/* ---- Honest product counters: counts from the software itself ---- */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mt-8 lg:mt-10"
        >
          <div className="card3d relative overflow-hidden rounded-[1.75rem] p-1.5">
            <div aria-hidden className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent" />
            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`relative px-4 py-4 text-center sm:py-5 ${
                    index > 0 ? 'border-borderline lg:border-l' : ''
                  } ${index % 2 === 1 ? 'border-l lg:border-l' : ''} ${
                    index > 1 ? 'border-t border-borderline lg:border-t-0' : ''
                  }`}
                >
                  <dd className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                    <span className="text-gradient">
                      <Counter value={stat.value} />
                    </span>
                  </dd>
                  <dt className="mt-1 font-display text-xs font-bold text-primary sm:text-sm">{stat.label}</dt>
                  <p className="mt-0.5 text-[11px] text-muted sm:text-xs">{stat.note}</p>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-3 text-center text-xs text-muted">
            Counts taken from the product itself — no invented numbers.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
