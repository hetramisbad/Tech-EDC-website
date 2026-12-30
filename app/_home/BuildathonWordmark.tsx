import type { ReactNode } from "react";

const FG = "var(--text)";
const BLUE = "var(--accent-brand)";
const BG = "var(--bg-plain)";

/** Wooden block: solid face over a deep side. */
function B() {
  const face = "M0 0H40A26 26 0 0 1 58 45A29.5 29.5 0 0 1 43 100H0ZM24 20V37H38A8.5 8.5 0 0 0 38 20ZM24 57V80H41A11.5 11.5 0 0 0 41 57Z";
  return (
    <>
      {[9, 8, 7, 6, 5, 4, 3, 2, 1].map((i) => (
        <path key={i} d={face} transform={`translate(${i} ${i})`} fill={BLUE} fillRule="evenodd" />
      ))}
      <path d={face} fill={FG} fillRule="evenodd" stroke={BG} strokeWidth="1.5" />
    </>
  );
}

/** Pixels, with the last one still being placed. */
function U() {
  const cells: [number, number][] = [];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 6; c++) {
      const on = r > 5 ? !(r === 7 && (c === 0 || c === 5)) : c < 2 || c > 3;
      if (on && !(r === 0 && c === 5)) cells.push([c, r]);
    }
  return (
    <g fill={BLUE}>
      {cells.map(([c, r]) => (
        <rect key={`${c}${r}`} x={c * 12} y={r * 12.5} width="11" height="11.5" />
      ))}
      <rect x="64" y="-11" width="11" height="11.5" transform="rotate(14 69.5 -5)" fill={FG} />
    </g>
  );
}

/** Ruler. */
function I() {
  return (
    <g fill="none" stroke={FG} strokeWidth="2.5">
      <rect x="1.25" y="1.25" width="27.5" height="97.5" rx="2" />
      {Array.from({ length: 15 }, (_, i) => (
        <path key={i} d={`M28 ${8 + i * 6}H${i % 5 === 2 ? 11 : 19}`} />
      ))}
    </g>
  );
}

/** Vector shape, selected in a design tool. */
function LetterL() {
  return (
    <>
      <path d="M0 0H26V75H60V100H0Z" fill={FG} />
      <rect x="-6" y="-6" width="72" height="112" fill="none" stroke={BLUE} strokeWidth="2" />
      {[[-6, -6], [66, -6], [-6, 106], [66, 106]].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x - 4} y={y - 4} width="8" height="8" fill={BG} stroke={BLUE} strokeWidth="2" />
      ))}
    </>
  );
}

/** Dot-matrix display. */
function D() {
  const inside = (x: number, y: number) => {
    const outer = x < 36 || ((x - 36) / 42) ** 2.6 + (Math.abs(y - 50) / 50) ** 2.6 <= 1;
    const hole = x > 28 && y > 28 && y < 72 && (x < 36 || ((x - 36) / 14) ** 2 + ((y - 50) / 24) ** 2 < 1);
    return outer && !hole;
  };
  return (
    <>
      {Array.from({ length: 80 }, (_, i) => [5 + (i % 8) * 10, 5 + Math.floor(i / 8) * 10] as const)
        .filter(([x, y]) => inside(x, y))
        .map(([x, y]) => (
          <circle key={`${x},${y}`} cx={x} cy={y} r="4" fill={FG} />
        ))}
    </>
  );
}

/** Steel truss. */
function A() {
  const n = 6;
  const at = (a: readonly number[], b: readonly number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const leg = (m: boolean) => {
    const f = (x: number) => (m ? 88 - x : x);
    const outTop = [30, 2];
    const outBottom = [2, 98];
    const inTop = [44, 26];
    const inBottom = [25, 98];
    const zig = Array.from({ length: n + 1 }, (_, i) => (i % 2 ? at(inTop, inBottom, i / n) : at(outTop, outBottom, i / n)));
    const all = [outTop, outBottom, inBottom, inTop];
    return `M${all.map(([x, y]) => `${f(x)} ${y}`).join("L")}M${zig.map(([x, y]) => `${f(x).toFixed(1)} ${y.toFixed(1)}`).join("L")}`;
  };
  return (
    <>
      <path d={`${leg(false)}${leg(true)}M30 2H58L44 26ZM34 64H54M30 79H58M34 64L44 79L54 64`} fill="none" stroke={FG} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
      {[[30, 2], [58, 2], [44, 26], [2, 98], [25, 98], [63, 98], [86, 98]].map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r="4" fill={BLUE} />
      ))}
    </>
  );
}

/** Hammer. */
function T() {
  return (
    <>
      <rect x="30" y="20" width="20" height="80" rx="5" fill={BLUE} />
      <path d="M33 78H47M33 85H47M33 92H47" stroke={BG} strokeWidth="2.5" />
      <path d="M0 2Q0 0 2 0H11Q13 0 13 2V5H52C64 5 74 10 80 24C70 19 62 20 54 28H13V31Q13 33 11 33H2Q0 33 0 31Z" fill={FG} />
    </>
  );
}

/** Stitched patch. */
function LetterH() {
  return (
    <>
      <path d="M0 0H25V37H49V0H74V100H49V62H25V100H0Z" fill={BLUE} stroke={BLUE} strokeWidth="3" strokeLinejoin="round" />
      <path d="M5 5H20V42H54V5H69V95H54V57H20V95H5Z" fill="none" stroke={FG} strokeWidth="2.2" strokeDasharray="6 4" strokeLinecap="round" />
    </>
  );
}

/** The club's power button. */
function O() {
  return (
    <g fill="none" strokeWidth="18" strokeLinecap="round">
      <path d="M74.1 16.8A41 41 0 1 1 25.9 16.8" stroke={FG} />
      <path d="M50 9V46" stroke={BLUE} />
    </g>
  );
}

/** Ribbon cable. */
function N() {
  const d = "M14 100V15L64 85V0";
  return (
    <g fill="none" strokeLinejoin="round">
      {[27, 21.5, 16.5, 11, 6].map((w, i) => (
        <path key={w} d={d} stroke={i % 2 ? BG : i === 4 ? BLUE : FG} strokeWidth={w} />
      ))}
    </g>
  );
}

/** Letter drawings with their widths; every letter is 100 units tall. */
const letters: { draw: () => ReactNode; w: number; gap?: number }[] = [
  { draw: B, w: 81, gap: 9 },
  { draw: U, w: 72 },
  { draw: I, w: 30, gap: 22 },
  { draw: LetterL, w: 60, gap: 22 },
  { draw: D, w: 80 },
  { draw: A, w: 88, gap: 8 },
  { draw: T, w: 80 },
  { draw: LetterH, w: 74, gap: 8 },
  { draw: O, w: 100, gap: 8 },
  { draw: N, w: 78 },
];

const placed = letters.reduce<{ draw: () => ReactNode; x: number; end: number }[]>((all, l) => {
  const x = all.length ? all[all.length - 1].end : 0;
  return [...all, { draw: l.draw, x, end: x + l.w + (l.gap ?? 12) }];
}, []);
const width = placed[placed.length - 1].end - 12;

/** "BUILDATHON", each letter built a different way. Same height, two colors. */
export function BuildathonWordmark({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox={`-4 -20 ${width + 8} 134`} role="img" aria-label={name} className={className}>
      {placed.map(({ draw: Draw, x }) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <Draw />
        </g>
      ))}
    </svg>
  );
}
