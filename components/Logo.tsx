import clsx from "clsx";
import { site } from "@/content/site";

export type LogoProps = {
  /** Wordmark font size in px. Default 20. */
  size?: number;
  className?: string;
};

/**
 * The club's power-button mark.
 * Sized in em so it scales with the surrounding text; the ring spans roughly
 * the cap height plus a little, like an "@", and the stroke matches a bold
 * weight. Single color (currentColor).
 */
export function PowerAt({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      // viewBox cropped to the ink (ring + stroke) so margins around it are exact.
      viewBox="2.15 1.15 19.7 20.7"
      // The viewBox hugs the ink exactly; let antialiased stroke edges paint past it
      // instead of being clipped flat (the ring's bottom was getting cut off).
      overflow="visible"
      className={clsx("inline-block h-[var(--at-h,0.73em)] w-auto shrink-0", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    >
      {/* Ring broken at the top, then the vertical stroke through the gap. */}
      <path d="M16.6 6.2A8.4 8.4 0 1 1 7.4 6.2" />
      <path d="M12 2.6V11.4" />
    </svg>
  );
}

/** The power mark on its own. */
export function LogoMark({ size = 24, title, className }: { size?: number; title?: string; className?: string }) {
  return (
    <span style={{ fontSize: size }} className="inline-flex leading-none">
      <PowerAt title={title} className={className} />
    </span>
  );
}

/** Site logo: the power mark, then the club name in lowercase. One accessible name ("Tech@EDC"). */
export function Logo({ size = 20, className }: LogoProps) {
  return (
    <span role="img" aria-label={site.name} className={clsx("inline-flex items-center gap-2.5 leading-none font-semibold text-fg", className)} style={{ fontSize: size }}>
      <LogoMark size={size * 1.7} className="text-accent-brand" />
      <span aria-hidden="true">{site.name.toLowerCase()}</span>
    </span>
  );
}
