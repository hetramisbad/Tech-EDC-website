import { useId } from "react";
import { Box, Face, IsoSvg, IsoText, line, makeFx, path, pts, thin, tone, type IllustrationProps, type V3 } from "./iso";

const L = 138; // length (x)
const W = 68; // width (y)
const H = 40; // straight wall height; the roof is a half circle above it
const R = W / 2;
const POST = 104;

const range = (n: number, a: number, b: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
/** Roof point at angle `t` (0 = near wall, PI = far wall) and position x. */
const roof = (x: number, t: number, r = R): V3 => [x, R + r * Math.cos(t), H + r * Math.sin(t)];
/** Mailbox end profile (walls plus round top) at x, inset by `k`. */
const profile = (x: number, k = 0): V3[] => [[x, W - k, k], ...range(24, 0, Math.PI).map((t) => roof(x, t, R - k)), [x, k, k]];

/** Curbside mailbox: door down and flag up. For Join Us. */
export function IsoMailbox({ className, title }: IllustrationProps) {
  const fx = makeFx(useId());
  // The roof is visible up to where it curves away from the viewer (135 degrees).
  const back = (Math.PI * 3) / 4;
  const skin: V3[] = [...range(20, 0, back).map((t) => roof(0, t)), ...range(20, back, 0).map((t) => roof(L, t))];
  // Door: the end profile folded down flat, hinged along the bottom of the opening.
  const door = (z: number): V3[] => profile(0).map(([, y, h]) => [L + h, y, z]);
  const doorEdge = [...range(24, 0, Math.PI).map((t): V3 => [L + H + R * Math.sin(t), R + R * Math.cos(t), 0])].filter((p) => p[0] - L - H + (p[1] - R) >= -0.01);

  return (
    <IsoSvg viewBox="-104 -84 316 320" className={className} title={title} fx={fx}>
      {/* Ground and post */}
      <Box at={[6, -22, -POST - 10]} size={[126, 112, 10]} leftFx={fx.dither} rightFx={fx.hatch} />
      <Box at={[L / 2 - 8, R - 8, -POST]} size={[16, 16, POST - 8]} leftFx={fx.dither} rightFx={fx.hatch} />
      <Box at={[14, 8, -8]} size={[L - 28, W - 16, 8]} rightFx={fx.hatch} />

      {/* Box: near wall, then the roof */}
      <polygon points={pts([[0, W, 0], [L, W, 0], [L, W, H], [0, W, H]])} fill={tone.left} />
      <polygon points={pts(skin)} fill={tone.top} />
      <polyline points={pts([[L, W, 0], [0, W, 0], [0, W, H], ...range(20, 0, back).map((t) => roof(0, t)), roof(L, back)])} {...line} />
      <path d={path([["M", [0, W, H]], ["L", [L, W, H]]])} {...thin} opacity={0.6} />
      <IsoText at={[13, W, 19]} plane="left" size={14} weight={600}>
        tech@edc
      </IsoText>

      {/* Opening */}
      <Face p={profile(L)} fill={tone.top} />
      <Face p={profile(L, 4)} fill={tone.right} fx={fx.hatch} />

      {/* Door, folded down */}
      <polygon points={pts([...doorEdge, ...doorEdge.map(([x, y]): V3 => [x, y, -4]).reverse()])} fill={tone.left} />
      <polyline points={pts(doorEdge.map(([x, y]): V3 => [x, y, -4]))} {...line} />
      <Face p={[[L, W, -4], [L + H, W, -4], [L + H, W, 0], [L, W, 0]]} fill={tone.left} />
      <Face p={door(0)} fill={tone.top} />

      {/* Flag, up */}
      <Box at={[106, W, 24]} size={[7, 3, 62]} rightFx={fx.hatch} />
      <Box at={[76, W, 66]} size={[30, 3, 20]} left={tone.light} />
    </IsoSvg>
  );
}
