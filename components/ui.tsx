"use client";

/**
 * Shared building blocks for the whole site: scroll reveals,
 * section headings with the heartbeat motif, extruded 3D icon
 * tiles, the animated ECG trace and a mouse-tilt wrapper.
 *
 * Note: this is a client module, so <IconTile icon={…} /> must be
 * used from a client component (a Lucide icon is a component and
 * cannot be passed across the server/client boundary).
 */

import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { LucideIcon } from "lucide-react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ------------------------------------------------------------
   Reveal — content rises and settles as it enters the viewport.
   Initial markup is identical on server and client; reduced
   motion only shortens the transition, so nothing can mismatch.
   ------------------------------------------------------------ */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 30,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** How far below its resting place the block starts, in px. */
  y?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={
        reduced
          ? { duration: 0.01, delay: 0 }
          : { duration: 0.85, delay, ease: EASE }
      }
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------
   EcgLine — three heartbeats with a bright pulse running them.
   Colour comes from `currentColor`, so pass e.g. "text-aqua"
   or "text-primary" in className.
   ------------------------------------------------------------ */
const ECG_WIDE =
  "M0 40 H58 L66 31 L74 40 H84 L92 10 L104 70 L112 40 H124 L132 32 L140 40 " +
  "H258 L266 31 L274 40 H284 L292 10 L304 70 L312 40 H324 L332 32 L340 40 " +
  "H458 L466 31 L474 40 H484 L492 10 L504 70 L512 40 H524 L532 32 L540 40 H600";

export function EcgLine({
  className = "h-12 w-full text-aqua",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 600 80"
      className={className}
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      {/* The monitor trace that is always there. */}
      <path
        d={ECG_WIDE}
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* The pulse travelling along it. */}
      <path
        d={ECG_WIDE}
        pathLength={100}
        className="ecg-path"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/* ------------------------------------------------------------
   SectionHead — eyebrow pill, display title, sub-copy and a
   single heartbeat drawn under the words.
   ------------------------------------------------------------ */
export function SectionHead({
  eyebrow,
  title,
  sub,
  dark = false,
  align = "center",
  className = "",
}: {
  eyebrow: string;
  /** ReactNode so a word can be wrapped in .text-gradient. */
  title: ReactNode;
  sub?: ReactNode;
  dark?: boolean;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <Reveal
      className={`${centered ? "mx-auto text-center" : "text-left"} max-w-3xl ${className}`}
    >
      <span
        className={`inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.22em] ${
          dark
            ? "glass-dark text-mint"
            : "border border-borderline bg-white/80 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,1),0_8px_20px_-10px_rgba(0,89,84,0.45)]"
        }`}
      >
        <span
          className={`pulse-dot h-1.5 w-1.5 rounded-full ${dark ? "bg-aqua" : "bg-success"}`}
          aria-hidden="true"
        />
        {eyebrow}
      </span>

      <h2
        className={`mt-6 text-balance font-display text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.85rem] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {/* One heartbeat, centred on a fading hairline. */}
      <div
        className={`mt-6 flex items-center gap-3 ${centered ? "justify-center" : "justify-start"}`}
        aria-hidden="true"
      >
        <span
          className={`h-px w-14 bg-gradient-to-r from-transparent ${
            dark ? "to-aqua/70" : "to-aqua"
          }`}
        />
        <svg
          viewBox="0 0 96 32"
          className={`h-7 w-24 ${dark ? "text-aqua" : "text-hover"}`}
          fill="none"
        >
          <path
            d="M2 16 H26 L31 10 L36 16 H41 L47 3 L55 29 L60 16 H66 L71 11 L76 16 H94"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 16 H26 L31 10 L36 16 H41 L47 3 L55 29 L60 16 H66 L71 11 L76 16 H94"
            pathLength={100}
            className="ecg-path"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className={`h-px w-14 bg-gradient-to-l from-transparent ${
            dark ? "to-aqua/70" : "to-aqua"
          }`}
        />
      </div>

      {sub ? (
        <p
          className={`mt-5 text-pretty text-base leading-relaxed sm:text-lg ${
            dark ? "text-mint/75" : "text-muted"
          } ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {sub}
        </p>
      ) : null}
    </Reveal>
  );
}

/* ------------------------------------------------------------
   IconTile — an extruded mint slab with a dark base, a glass
   dome and a specular highlight. The icon sits *on* it, with
   its own drop shadow, and the whole tile tips toward you when
   the card around it is hovered (give the card `group`).
   ------------------------------------------------------------ */
export function IconTile({
  icon: Icon,
  className = "",
  dark = false,
}: {
  icon: LucideIcon;
  className?: string;
  /** Deep teal tile for light cards that need a stronger anchor. */
  dark?: boolean;
}) {
  return (
    <span
      className={`relative inline-flex h-14 w-14 shrink-0 [transform-style:preserve-3d] ${className}`}
      aria-hidden="true"
    >
      {/* Contact shadow on the card below. */}
      <span className="absolute -bottom-2 left-1/2 h-3 w-11 -translate-x-1/2 rounded-full bg-primary/30 blur-md transition-all duration-500 group-hover:w-9 group-hover:bg-primary/20" />
      {/* Extruded base — the thickness of the slab. */}
      <span className="absolute inset-x-0 bottom-0 top-[5px] rounded-2xl bg-ink/70" />
      {/* Slab face. */}
      <span
        className={`absolute inset-x-0 bottom-[5px] top-0 overflow-hidden rounded-2xl transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:-rotate-3 ${
          dark
            ? "border border-aqua/50 bg-[radial-gradient(110%_110%_at_25%_10%,rgba(213,255,255,0.55),transparent_55%),linear-gradient(150deg,#338b85_0%,#005954_55%,#0A2524_120%)] shadow-tile"
            : "tile3d"
        }`}
      >
        {/* Glass dome. */}
        <span className="absolute inset-x-0 top-0 h-1/2 rounded-b-[100%] bg-gradient-to-b from-white/85 via-white/25 to-transparent" />
        {/* Faint monitor grid behind the icon. */}
        <span
          className={`absolute inset-0 ${
            dark ? "opacity-25" : "opacity-40"
          } bg-[linear-gradient(rgba(0,89,84,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(0,89,84,0.14)_1px,transparent_1px)] bg-[length:11px_11px]`}
        />
        {/* Specular glint. */}
        <span className="absolute left-2 top-1.5 h-2 w-5 -rotate-12 rounded-full bg-white/90 blur-[2px]" />
        <span className="relative flex h-full w-full items-center justify-center">
          <Icon
            className={`h-6 w-6 ${
              dark
                ? "text-mint drop-shadow-[0_2px_3px_rgba(10,37,36,0.6)]"
                : "text-primary drop-shadow-[0_2px_2px_rgba(255,255,255,0.9)]"
            }`}
            strokeWidth={1.9}
          />
        </span>
      </span>
    </span>
  );
}

/* ------------------------------------------------------------
   Tilt — real 3D: the object turns toward the cursor on a
   spring and settles flat when the cursor leaves. Desktop
   pointers only; touch, keyboard and reduced-motion visitors
   simply get the object at rest. Children can float above the
   surface with [transform:translateZ(48px)].
   ------------------------------------------------------------ */
export function Tilt({
  children,
  className = "",
  max = 8,
  glare = false,
}: {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees. 6–10 reads premium; more reads toy. */
  max?: number;
  /** Moving light across the surface. Best on a single rounded card. */
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const rotateX = useSpring(useMotionValue(0), {
    stiffness: 160,
    damping: 18,
    mass: 0.6,
  });
  const rotateY = useSpring(useMotionValue(0), {
    stiffness: 160,
    damping: 18,
    mass: 0.6,
  });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareBackground = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(213,255,255,0.35), transparent 65%)`;

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width; // 0 → 1
    const py = (event.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * max * 2);
    rotateX.set((0.5 - py) * max * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div className={`perspective-1200 ${className}`}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full"
      >
        {children}
        {glare ? (
          <motion.span
            aria-hidden="true"
            style={{ background: glareBackground }}
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
          />
        ) : null}
      </motion.div>
    </div>
  );
}
