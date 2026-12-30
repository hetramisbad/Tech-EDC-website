import clsx from "clsx";

/** Each trace runs from the button outward and ends in a node at (x, y). */
const traces = [
  { d: "M345 170H470L550 90H760", end: [774, 90] },
  { d: "M364 210H560L625 145H980", end: [994, 145] },
  { d: "M372 250H640L690 200H1130", end: [1144, 200] },
  { d: "M364 290H600L650 340H1060", end: [1074, 340] },
  { d: "M345 330H480L560 410H840", end: [854, 410] },
  { d: "M96 210H64L4 150H-200" },
  { d: "M88 250H-200" },
  { d: "M96 290H64L4 350H-200" },
];

/**
 * Hero drawing: the club's power mark with circuit traces switching on around it,
 * plus a few code marks and waves. Original artwork. Fades out to the right.
 */
export function HeroArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 460"
      preserveAspectRatio="xMinYMid slice"
      className={clsx("block", className)}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="url(#hero-ink)"
      strokeWidth="11"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="hero-ink" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="1080" y2="0">
          <stop stopColor="var(--accent-brand)" />
          <stop offset="0.5" stopColor="var(--brand-teal)" />
          <stop offset="1" stopColor="var(--brand-green)" />
        </linearGradient>
        <linearGradient id="hero-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0">
          <stop offset="0.6" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.12" />
        </linearGradient>
        <mask id="hero-mask" maskUnits="userSpaceOnUse" x="-400" y="-100" width="2400" height="660">
          <rect x="-400" y="-100" width="2400" height="660" fill="url(#hero-fade)" stroke="none" />
        </mask>
      </defs>
      <g mask="url(#hero-mask)">
        {/* Power mark */}
        <path className="trace" pathLength="1" strokeWidth="22" d="M294 150A118 118 0 1 1 166 150" />
        <path className="trace" pathLength="1" strokeWidth="22" d="M230 108V244" />
        {traces.map((t, i) => (
          <g key={t.d} style={{ "--trace-delay": `${500 + i * 90}ms` } as React.CSSProperties}>
            <path className="trace" pathLength="1" d={t.d} />
          </g>
        ))}
        {traces.map(
          (t, i) =>
            t.end && (
              <circle
                key={t.d}
                className="trace-end"
                style={{ "--trace-delay": `${1350 + i * 90}ms` } as React.CSSProperties}
                cx={t.end[0]}
                cy={t.end[1]}
                r="14"
                strokeWidth="9"
              />
            ),
        )}
        {/* Marks between the traces */}
        <g className="trace-end" style={{ "--trace-delay": "1500ms" } as React.CSSProperties} strokeWidth="9">
          <path d="M752 250L728 272L752 294M808 250L832 272L808 294M790 242L770 302" />
          <path d="M890 258q16-20 32 0t32 0t32 0t32 0M890 288q16-20 32 0t32 0t32 0t32 0" />
          <path d="M650 24v36M632 42h36M430 392v36M412 410h36M860 62v32M844 78h32" />
          <path d="M930 396h70M930 420h44" />
        </g>
      </g>
    </svg>
  );
}
