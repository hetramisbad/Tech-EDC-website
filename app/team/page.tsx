import type { Metadata } from "next";
import { Container, JoinUs, PowerAt } from "@/components";
import { site } from "@/content/site";
import { team, type Member } from "@/content/team";
import { teamCopy as copy } from "@/content/pages";

export const metadata: Metadata = {
  title: copy.title,
  description: `${copy.intro} Meet the people behind ${site.name}.`,
  alternates: { canonical: "/team/" },
  openGraph: { title: `${copy.title} · ${site.name}`, description: copy.intro, url: "/team/" },
};

/** Column tints, cycled. */
const bands = ["bg-accent-brand/15", "bg-brand-teal/20", "bg-brand-green/20"];

/** Leadership chart: the year, a row of leads joined by a line, and each lead's group below on a tinted band. */
export default function TeamPage() {
  const open = team.columns.some((c) => !c.name || c.reports.some((r) => !r.name));
  return (
    <>
      <section aria-labelledby="team-title" className="pt-12 sm:pt-16">
        <Container>
          <h1 id="team-title" className="text-h2 text-fg">
            {copy.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-fg-muted">
            {copy.intro} {open && copy.note}
          </p>
          {/* Wider than a phone: scrolls sideways inside its own frame. */}
          <div
            role="region"
            aria-label={copy.chartLabel}
            tabIndex={0}
            className="mt-8 overflow-x-auto rounded-card border border-border-strong bg-bg-plain px-5 py-10 sm:px-8"
          >
            <div className="relative flex w-max min-w-full items-start gap-5">
              <span aria-hidden className="absolute top-24 right-10 left-24 h-px bg-border-hover" />
              <p className="relative flex h-48 w-24 shrink-0 items-center text-lg font-bold text-fg">
                <span className="bg-bg-plain pr-2">{team.year}</span>
              </p>
              <ul className="flex flex-1 gap-5">
                {team.columns.map((c, i) => (
                  <li key={c.role} className="relative flex w-40 flex-1 flex-col items-center gap-4 pb-8">
                    <span aria-hidden className={`absolute top-24 bottom-0 w-6 ${bands[i % bands.length]}`} />
                    <Person person={c} lead />
                    <ul className="flex w-full flex-wrap justify-center gap-3">
                      {c.reports.map((r) => (
                        <li key={r.role}>
                          <Person person={r} />
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
      <JoinUs />
    </>
  );
}

function Person({ person, lead = false }: { person: Member; lead?: boolean }) {
  const { name, role, photo } = person;
  return (
    <div
      className={`relative flex flex-col items-center rounded-card border border-border bg-bg text-center shadow-[var(--shadow-card)] ${lead ? "h-48 w-40 gap-3 p-4" : "w-28 gap-2 p-3"}`}
    >
      <div className={`flex items-center justify-center overflow-hidden rounded-control bg-bg-plain text-fg-subtle ${lead ? "size-20" : "size-14"}`}>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- static export
          <img src={photo} alt="" loading="lazy" className="size-full object-cover" />
        ) : name ? (
          <span aria-hidden className="text-h3">
            {name
              .split(/\s+/)
              .slice(0, 2)
              .map((p) => p[0])
              .join("")}
          </span>
        ) : (
          <PowerAt className="[--at-h:1.5em]" />
        )}
      </div>
      <div>
        <p className={lead ? "text-base font-semibold text-fg" : "text-sm font-semibold text-fg"}>{name ?? copy.tba}</p>
        <p className={lead ? "text-sm text-fg-muted" : "text-xs text-fg-muted"}>{role}</p>
      </div>
    </div>
  );
}
