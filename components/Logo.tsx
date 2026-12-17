/**
 * Atriowings HMS logo.
 *
 * A physical object, not a flat mark: an extruded teal squircle
 * with a lit top edge, a shaded base, a glass gloss that sweeps
 * across it every few seconds, faint wing feathers in the corner
 * (Atrio + wings) and a live ECG trace — a faint baseline with a
 * bright pulse and a glowing dot travelling along it.
 *
 * Pure CSS / SMIL animation, so this stays a server component and
 * costs no JavaScript. prefers-reduced-motion stills all of it
 * (see app/globals.css).
 *
 * The user's supplied artwork is also in the project at
 * /public/atriowings-hms-logo.png if the team prefers that file.
 */

/** One heartbeat, drawn left to right across the tile. */
const ECG_PATH =
  "M6 36 H17 L20.5 30.5 L24 36 H27.5 L31 15 L36.5 48 L40 36 H44 L47 31.5 L50 36 H58";

export function EcgMark({
  className = "h-11 w-11",
  variant = "light",
}: {
  className?: string;
  /** Only used to keep SVG gradient ids unique on a page. */
  variant?: "light" | "dark";
}) {
  const id = `atriowings-${variant}`;
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-[30%] ${className}`}
      style={{
        filter:
          "drop-shadow(0 10px 16px rgba(0,89,84,0.42)) drop-shadow(0 2px 3px rgba(10,37,36,0.28))",
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="h-full w-full" role="presentation">
        <defs>
          <linearGradient id={`${id}-tile`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5dc1b9" />
            <stop offset="38%" stopColor="#338b85" />
            <stop offset="78%" stopColor="#005954" />
            <stop offset="100%" stopColor="#0A2524" />
          </linearGradient>
          <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
            <stop offset="55%" stopColor="#d5ffff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#d5ffff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`${id}-light`} cx="0.28" cy="0.14" r="0.85">
            <stop offset="0%" stopColor="#d5ffff" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#5dc1b9" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#5dc1b9" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}-trace`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5dc1b9" />
            <stop offset="52%" stopColor="#d5ffff" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <clipPath id={`${id}-clip`}>
            <rect x="1" y="1" width="62" height="62" rx="18" />
          </clipPath>
        </defs>

        {/* Extruded base — the thickness under the tile. */}
        <rect x="1" y="4" width="62" height="59" rx="18" fill="#0A2524" />
        {/* Tile body. */}
        <rect x="1" y="1" width="62" height="60" rx="18" fill={`url(#${id}-tile)`} />

        <g clipPath={`url(#${id}-clip)`}>
          <rect x="0" y="0" width="64" height="64" fill={`url(#${id}-light)`} />

          {/* Wing feathers sweeping out of the top-right corner. */}
          <g
            fill="none"
            stroke="#d5ffff"
            strokeLinecap="round"
            opacity="0.5"
          >
            <path d="M34 20 Q48 6 62 5" strokeWidth="2.4" opacity="0.55" />
            <path d="M38 24 Q50 13 63 12" strokeWidth="2" opacity="0.38" />
            <path d="M42 28 Q52 20 63 19" strokeWidth="1.7" opacity="0.24" />
          </g>

          {/* Monitor grid, barely there. */}
          <g stroke="#d5ffff" strokeWidth="0.6" opacity="0.14">
            <path d="M0 18 H64 M0 36 H64 M0 54 H64" />
            <path d="M16 0 V64 M32 0 V64 M48 0 V64" />
          </g>

          {/* Glass dome over the top half. */}
          <path
            d="M1 19 Q1 1 19 1 H45 Q63 1 63 19 Q63 30 32 30 Q1 30 1 19 Z"
            fill={`url(#${id}-gloss)`}
          />

          {/* ECG: faint baseline, then the bright pulse running it. */}
          <path
            d={ECG_PATH}
            fill="none"
            stroke="#d5ffff"
            strokeOpacity="0.35"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={ECG_PATH}
            pathLength={100}
            className="ecg-path-fast"
            fill="none"
            stroke={`url(#${id}-trace)`}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* The glowing dot riding the trace. */}
          <g className="ecg-moving-dot">
            <circle r="5" fill="#5dc1b9" opacity="0.45">
              <animateMotion dur="2.1s" repeatCount="indefinite" path={ECG_PATH} />
            </circle>
            <circle r="2.4" fill="#ffffff">
              <animateMotion dur="2.1s" repeatCount="indefinite" path={ECG_PATH} />
            </circle>
          </g>

          {/* Shaded floor of the tile. */}
          <rect x="0" y="50" width="64" height="14" fill="#0A2524" opacity="0.22" />
        </g>

        {/* Lit rim. */}
        <rect
          x="1.75"
          y="1.75"
          width="60.5"
          height="58.5"
          rx="17"
          fill="none"
          stroke="#d5ffff"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
      </svg>

      {/* Light sweeping across the glass every few seconds. */}
      <span className="logo-gloss pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
    </span>
  );
}

export default function Logo({
  dark = false,
  className = "",
}: {
  /** true on ink / mesh-dark backgrounds (footer, dark sections). */
  dark?: boolean;
  className?: string;
}) {
  return (
    <span className={`group inline-flex items-center gap-3 ${className}`}>
      <span className="transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-105">
        <EcgMark variant={dark ? "dark" : "light"} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.28rem] font-bold tracking-tight ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          Atriowings{" "}
          <span className={dark ? "text-aqua" : "text-gradient"}>HMS</span>
        </span>
        <span
          className={`mt-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.34em] ${
            dark ? "text-aqua/80" : "text-muted"
          }`}
        >
          Hospital Management
        </span>
      </span>
    </span>
  );
}
