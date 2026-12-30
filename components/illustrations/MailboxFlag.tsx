"use client";

import { useEffect, useRef, useState } from "react";
import { line, pts, tone, type V3 } from "./iso";

type XZ = readonly [number, number];

const DEPTH = 3;
/** Upright shapes around the pivot (0, 0), counter-clockwise seen from the front. */
const ARM: XZ[] = [[-3.5, -4], [3.5, -4], [3.5, 54], [-3.5, 54]];
const FLAG: XZ[] = [[3.5, 34], [33.5, 34], [33.5, 54], [3.5, 54]];

/**
 * The mailbox flag, scroll-linked: folded back along the box, it swings up as the
 * drawing scrolls into view (and back down when scrolling up). Upright in the server
 * render, without JS and under reduced motion.
 * (x, z) = pivot; y = the box's near wall.
 */
export function MailboxFlag({ x, y, z }: { x: number; y: number; z: number }) {
  const ref = useRef<SVGGElement>(null);
  const [raised, setRaised] = useState(1);

  useEffect(() => {
    const svg = ref.current?.ownerSVGElement;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduce.matches) return setRaised(1);
      const r = svg.getBoundingClientRect();
      if (!r.height) return; // hidden on small screens
      const vh = window.innerHeight;
      const up = vh - (r.top + r.height / 2); // how far the center is above the bottom edge
      const left = document.documentElement.scrollHeight - vh - window.scrollY; // scroll still available
      const start = vh * 0.12;
      // Finish by mid-screen, or at the end of the page if that comes first.
      const end = Math.max(start + 1, Math.min(vh * 0.5, up + left));
      const t = Math.min(1, Math.max(0, (up - start) / (end - start)));
      setRaised(t * t * (3 - 2 * t));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const angle = (1 - raised) * (Math.PI / 2);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const turn = ([a, b]: XZ): XZ => [x + a * cos - b * sin, z + a * sin + b * cos];

  /** Flat piece: the edges facing the viewer, then its front face. */
  const piece = (shape: XZ[], fill: string) => {
    const p = shape.map(turn);
    return (
      <g>
        {p.map((a, i) => {
          const b = p[(i + 1) % p.length];
          const nx = b[1] - a[1];
          const nz = a[0] - b[0];
          if (nx + nz <= 0.01) return null;
          const quad: V3[] = [[a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + DEPTH, b[1]], [a[0], y + DEPTH, a[1]]];
          return <polygon key={i} points={pts(quad)} {...line} fill={nz > nx ? tone.top : tone.right} />;
        })}
        <polygon points={pts(p.map(([a, b]) => [a, y + DEPTH, b] as V3))} {...line} fill={fill} />
      </g>
    );
  };

  return (
    <g ref={ref}>
      {piece(FLAG, tone.light)}
      {piece(ARM, tone.left)}
    </g>
  );
}
