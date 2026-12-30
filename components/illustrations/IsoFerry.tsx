import { useId } from "react";
import { Box, Cable, Cylinder, Face, Frustum, IsoSvg, IsoText, P, line, makeFx, path, pts, thin, tone, type IllustrationProps, type V3 } from "./iso";

type Fx = ReturnType<typeof makeFx>;
type XY = readonly [number, number];

const L = 440; // hull length (x)
const W = 112; // hull width (y)
const DECK = 24; // car deck
const CABIN = 58; // passenger cabin floor
const TOP = 88; // sun deck

/** Upright solid over a footprint. `sides`: the visible edges, back to front. */
function Prism({ base, z0, z1, sides, top = tone.top }: { base: readonly XY[]; z0: number; z1: number; sides: readonly (readonly [XY, XY, string, string?])[]; top?: string }) {
  return (
    <g>
      {sides.map(([a, b, fill, fx], i) => (
        <Face key={i} p={[[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]]} fill={fill} fx={fx} />
      ))}
      <Face p={base.map(([x, y]) => [x, y, z1] as V3)} fill={top} />
    </g>
  );
}

/** Double-ended footprint: straight sides, blunt points at bow and stern. */
function outline(inset: number, taper: number): XY[] {
  const a = inset;
  const b = L - inset;
  return [[a, W / 2 - 14], [a + taper, 0], [b - taper, 0], [b, W / 2 - 14], [b, W / 2 + 14], [b - taper, W], [a + taper, W], [a, W / 2 + 14]];
}

/** Row of openings on a +y face. */
function Openings({ y, x0, x1, n, z0, z1, gap, lit = [] }: { y: number; x0: number; x1: number; n: number; z0: number; z1: number; gap: number; lit?: number[] }) {
  const w = (x1 - x0 - gap * (n - 1)) / n;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + i * (w + gap);
        return <polygon key={i} points={pts([[x, y, z0], [x + w, y, z0], [x + w, y, z1], [x, y, z1]])} {...thin} fill={lit.includes(i) ? tone.light : tone.right} />;
      })}
    </g>
  );
}

/** Wheelhouse with a window band. */
function Wheelhouse({ x, fx }: { x: number; fx: Fx }) {
  const y = 28;
  const d = 56;
  return (
    <g>
      <Box at={[x, y, TOP]} size={[34, d, 24]} rightFx={fx.hatch} />
      <Openings y={y + d} x0={x + 4} x1={x + 30} n={3} z0={TOP + 11} z1={TOP + 20} gap={2} />
      {[0, 1, 2, 3].map((i) => (
        <polygon
          key={i}
          points={pts([[x + 34, y + 5 + i * 12, TOP + 11], [x + 34, y + 15 + i * 12, TOP + 11], [x + 34, y + 15 + i * 12, TOP + 20], [x + 34, y + 5 + i * 12, TOP + 20]])}
          {...thin}
          fill={tone.left}
        />
      ))}
      <Box at={[x - 3, y - 3, TOP + 24]} size={[40, d + 6, 3]} />
      <path d={path([["M", [x + 16, y + 28, TOP + 27]], ["L", [x + 16, y + 28, TOP + 50]], ["M", [x + 16, y + 20, TOP + 43]], ["L", [x + 16, y + 36, TOP + 43]]])} {...line} />
    </g>
  );
}

function Key({ x, y, legend, light, fx }: { x: number; y: number; legend: string; light?: boolean; fx: Fx }) {
  const s = 42;
  return (
    <g>
      <Frustum at={[x, y, TOP]} size={[s, s, 24]} inset={6} lean={2} top={light ? tone.light : tone.top} leftFx={fx.dither} rightFx={fx.hatch} />
      <IsoText at={[x + s / 2 - 2, y + s / 2 - 2, TOP + 24]} plane="top" size={17} weight={600} anchor="middle" fill={light ? tone.ink : "currentColor"}>
        {legend}
      </IsoText>
    </g>
  );
}

/** Coffee mug standing in for the smokestack. */
function MugStack({ x, y, fx }: { x: number; y: number; fx: Fx }) {
  const r = 19;
  const z1 = TOP + 58;
  const [cx, cy] = P(x, y, z1 - 4);
  const [bx, by] = P(x, y, TOP + 36);
  const k = Math.SQRT2 * Math.cos(Math.PI / 6);
  return (
    <g>
      <Cylinder x={x} y={y} z0={TOP} z1={z1} r={r} sideFx={fx.hatch} />
      {/* painted band */}
      <path
        d={`M${bx - r * k} ${by}A${r * k} ${r * Math.SQRT1_2} 0 0 0 ${bx + r * k} ${by}v14A${r * k} ${r * Math.SQRT1_2} 0 0 1 ${bx - r * k} ${by + 14}z`}
        {...line}
        fill={tone.light}
      />
      <ellipse cx={cx} cy={cy} rx={(r - 3) * k} ry={(r - 3) * Math.SQRT1_2} {...thin} fill={tone.right} />
      <Cable d={path([["M", [x + r - 3, y - 4, z1 - 12]], ["C", [x + r + 20, y - 8, z1 - 12], [x + r + 20, y - 8, TOP + 14], [x + r - 3, y - 4, TOP + 14]]])} width={7} core={tone.left} />
      <g className="steam">
        <path d={`M${cx - 7} ${cy - 14}c-9-12 9-18 0-32s7-16 2-26`} {...line} opacity={0.7} />
        <path d={`M${cx + 8} ${cy - 12}c-8-10 8-16 0-28s7-14 3-22`} {...line} opacity={0.5} />
      </g>
    </g>
  );
}

function Laptop({ x, y, fx }: { x: number; y: number; fx: Fx }) {
  const z = TOP;
  return (
    <g>
      <Box at={[x, y - 4, z + 4]} size={[74, 4, 50]} rightFx={fx.hatch} />
      <Face p={[[x + 5, y, z + 10], [x + 69, y, z + 10], [x + 69, y, z + 50], [x + 5, y, z + 50]]} fill={tone.right} />
      <path d={path([["M", [x + 11, y, z + 42]], ["L", [x + 34, y, z + 42]], ["M", [x + 17, y, z + 35]], ["L", [x + 52, y, z + 35]], ["M", [x + 17, y, z + 28]], ["L", [x + 43, y, z + 28]], ["M", [x + 11, y, z + 21]], ["L", [x + 25, y, z + 21]]])} {...line} />
      <Box at={[x, y, z]} size={[74, 48, 4]} leftFx={fx.dither} rightFx={fx.hatch} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4, 5, 6].map((c) => (
          <polygon key={`${r}${c}`} points={pts([[x + 6 + c * 9, y + 5 + r * 8, z + 4], [x + 13 + c * 9, y + 5 + r * 8, z + 4], [x + 13 + c * 9, y + 11 + r * 8, z + 4], [x + 6 + c * 9, y + 11 + r * 8, z + 4]])} {...thin} fill={tone.left} />
        )),
      )}
      <polygon points={pts([[x + 24, y + 31, z + 4], [x + 50, y + 31, z + 4], [x + 50, y + 44, z + 4], [x + 24, y + 44, z + 4]])} {...thin} />
    </g>
  );
}

/** Small treaded robot, on lookout. */
function Robot({ x, y, fx }: { x: number; y: number; fx: Fx }) {
  const z = TOP;
  return (
    <g>
      <Box at={[x, y, z]} size={[34, 7, 9]} rightFx={fx.hatch} />
      <Box at={[x + 3, y + 7, z + 3]} size={[28, 20, 12]} rightFx={fx.hatch} />
      <Box at={[x, y + 27, z]} size={[34, 7, 9]} leftFx={fx.dither} rightFx={fx.hatch} />
      <Box at={[x + 8, y + 9, z + 15]} size={[18, 16, 15]} top={tone.light} />
      {[0, 1].map((i) => (
        <Face key={i} p={[[x + 26, y + 11 + i * 7, z + 20], [x + 26, y + 15.5 + i * 7, z + 20], [x + 26, y + 15.5 + i * 7, z + 25], [x + 26, y + 11 + i * 7, z + 25]]} fill="currentColor" stroke={false} />
      ))}
      <path d={path([["M", [x + 15, y + 17, z + 30]], ["L", [x + 15, y + 17, z + 42]]])} {...line} />
      <Box at={[x + 13, y + 15, z + 42]} size={[4, 4, 4]} top={tone.light} />
    </g>
  );
}

/** Small wave marks on the water, in screen units. [x, y, crests] */
const waves: [number, number, number][] = [
  [-158, 118, 2], [-128, 206, 3], [-40, 262, 2], [-150, 292, 2], [66, 300, 3], [-140, -70, 2],
  [160, -66, 2], [262, -10, 3], [340, 62, 2], [386, 150, 2], [300, 296, 3], [388, 262, 2],
  [190, 312, 2], [240, -124, 2], [376, -58, 2],
];

/**
 * Home hero: a ferry crossing Puget Sound with the club's projects as deck cargo.
 * A made-up boat (no real vessel or livery). Bobs gently; still under reduced motion.
 */
export function IsoFerry({ className, title }: IllustrationProps) {
  const fx = makeFx(useId());
  const hull = outline(0, 58);
  const cabin: XY[] = [[52, 8], [L - 52, 8], [L - 52, W - 8], [52, W - 8]];
  return (
    <IsoSvg viewBox="-168 -164 602 492" className={className} title={title} fx={fx}>
      <g className="text-fg-subtle">
        {waves.map(([x, y, n]) => (
          <path key={`${x},${y}`} d={`M${x} ${y}${"q7 7 14 0".repeat(n)}`} {...line} />
        ))}
      </g>
      {/* Wake along the near side and off the bow */}
      <g className="text-accent">
        <path d={path([["M", [30, W + 14, 0]], ["L", [L - 66, W + 14, 0]], ["L", [L + 16, W / 2 + 20, 0]]])} {...line} />
        <path d={path([["M", [-60, W + 28, 0]], ["L", [150, W + 28, 0]], ["M", [200, W + 28, 0]], ["L", [L - 90, W + 28, 0]]])} {...line} opacity={0.6} />
        <path d={path([["M", [L + 34, W / 2 + 30, 0]], ["L", [L - 10, W + 26, 0]]])} {...line} opacity={0.6} />
      </g>

      <g className="ferry">
        {/* Hull */}
        <Prism
          base={hull}
          z0={0}
          z1={DECK}
          sides={[
            [hull[2], hull[3], tone.right],
            [hull[6], hull[5], tone.left],
            [hull[5], hull[4], tone.right, fx.hatch],
            [hull[4], hull[3], tone.right, fx.hatch],
          ]}
        />
        <path d={path([["M", [58, W, 7]], ["L", [L - 58, W, 7]], ["L", [L, W / 2 + 14, 7]], ["L", [L, W / 2 - 14, 7]]])} {...line} />
        <IsoText at={[72, W, 15.5]} plane="left" size={11} weight={600}>
          M/V POWER ON
        </IsoText>

        {/* Car deck, open along the side */}
        <Box at={[40, 4, DECK]} size={[L - 80, W - 8, CABIN - DECK]} rightFx={fx.hatch} />
        <Openings y={W - 4} x0={50} x1={L - 50} n={9} z0={DECK + 6} z1={CABIN - 8} gap={9} />
        <Face p={[[L - 40, 26, DECK], [L - 40, W - 26, DECK], [L - 40, W - 26, CABIN - 6], [L - 40, 26, CABIN - 6]]} fill={tone.right} />

        {/* Passenger cabin */}
        <Prism
          base={cabin}
          z0={CABIN}
          z1={TOP}
          sides={[
            [cabin[3], cabin[2], tone.left],
            [cabin[2], cabin[1], tone.right, fx.hatch],
          ]}
        />
        <Openings y={W - 8} x0={60} x1={L - 60} n={20} z0={CABIN + 10} z1={TOP - 7} gap={4} lit={[2, 3, 7, 11, 12, 13, 17]} />

        {/* Sun deck, back to front */}
        <Wheelhouse x={58} fx={fx} />
        <MugStack x={124} y={36} fx={fx} />
        <Laptop x={164} y={18} fx={fx} />
        <Key x={112} y={62} legend="E" fx={fx} />
        <Key x={262} y={14} legend="D" light fx={fx} />
        <Robot x={196} y={68} fx={fx} />
        <Key x={256} y={60} legend="C" fx={fx} />
        <Wheelhouse x={L - 100} fx={fx} />
      </g>
    </IsoSvg>
  );
}
