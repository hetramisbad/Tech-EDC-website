import type { CSSProperties, ReactNode } from "react";
import {
  Button,
  Container,
  Icon,
  IsoBuildCohort,
  IsoBuildathon,
  IsoMentorship,
  JoinUs,
  PowerAt,
  SmartLink,
  type IconName,
} from "@/components";
import { buildathon } from "@/content/buildathon";
import { homeCopy } from "@/content/home";
import { meetings } from "@/content/meetings";
import { programs } from "@/content/programs";
import { Hero } from "./_home/Hero";
import { ProgramTabs } from "./_home/ProgramTabs";
import { WeekCalendar } from "./_home/WeekCalendar";

const programLook: Record<string, { icon: IconName; art: ReactNode }> = {
  "build-cohort": { icon: "cube", art: <IsoBuildCohort className="w-full" /> },
  mentorship: { icon: "chat", art: <IsoMentorship className="w-full" /> },
  buildathon: { icon: "bolt", art: <IsoBuildathon className="w-full" /> },
};

/*
  Home. Section order follows scottylabs.org, without its photo carousels:
  Hero → programs in tabs → hackathon band → Join Us (sessions, calendar) → newsletter.
  The root layout supplies <Navbar/>, <main id="content"> and <Footer/>.
*/
export default function Home() {
  const { programs: programsCopy, buildathon: hack, join, newsletter } = homeCopy;

  return (
    <>
      <Hero />

      <section id="programs" aria-labelledby="programs-title" className="section-space">
        <Container>
          <div className="relative py-16 text-center sm:py-24">
            <Tiles />
            <h2 id="programs-title" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-h2 text-fg">
              {programsCopy.title.from}{" "}
              <span className="relative inline-block border-2 border-accent px-2 py-1">
                {programsCopy.title.idea}
                {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"].map((at) => (
                  <span key={at} aria-hidden className={`absolute size-2 border-2 border-accent bg-bg ${at}`} />
                ))}
              </span>{" "}
              {programsCopy.title.to}{" "}
              <span>
                <span aria-hidden className="font-normal text-fg-subtle">
                  &lt;
                </span>
                {programsCopy.title.demo}
                <span aria-hidden className="font-normal text-fg-subtle">
                  /&gt;
                </span>
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-fg-muted sm:text-lead">{programsCopy.intro}</p>
          </div>
          <ProgramTabs
            label="Programs"
            cta={programsCopy.cta}
            tabs={programs.map((p) => ({ slug: p.slug, name: p.name, summary: p.summary, href: p.href, ...programLook[p.slug] }))}
          />
        </Container>
      </section>

      <section id="buildathon" aria-labelledby="buildathon-title" className="section-space surface-plain">
        <Container className="flex flex-col items-center text-center">
          <h2 id="buildathon-title" className="flex flex-col items-center gap-6 text-h2 text-fg">
            <span>{hack.lead}</span>
            <Wordmark name={buildathon.name} />
          </h2>
          <dl className="mt-12 grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {buildathon.facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-2 rounded-card border border-border bg-bg p-6 text-left">
                <dt className="label-mono text-fg-muted">{f.label}</dt>
                <dd className="text-lead font-semibold text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:flex-row sm:gap-5">
            <Button href={buildathon.signupHref} size="lg">
              {hack.cta}
            </Button>
            <Button href="/buildathon/" size="lg" variant="secondary">
              {hack.more}
            </Button>
          </div>
        </Container>
      </section>

      <section id="join" aria-labelledby="join-title" className="pt-[var(--section-space)]">
        <Container>
          <h2 id="join-title" className="text-center text-h2 text-fg">
            {join.title}
          </h2>
          <h3 className="mt-10 text-2xl font-bold text-fg">{meetings.title}</h3>
          <p className="mt-1 text-lg text-fg-muted italic">{meetings.when}</p>
          <ul className="mt-5 overflow-hidden rounded-card border border-border">
            {meetings.rows.map((r) => (
              <li key={r.name} className="border-t border-border px-5 py-4 transition-colors duration-150 first:border-t-0 hover:bg-bg-plain">
                <p className="text-lg font-semibold text-fg">{r.name}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-base text-fg-muted">
                  <Icon name="pin" />
                  {r.href ? (
                    <SmartLink href={r.href} className="text-accent underline-offset-4 hover:underline">
                      {r.where}
                    </SmartLink>
                  ) : (
                    r.where
                  )}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <WeekCalendar />
          </div>
        </Container>
      </section>

      <JoinUs title={newsletter.title} />
    </>
  );
}

/** Buildathon wordmark: the "o" is the club's power mark. */
function Wordmark({ name }: { name: string }) {
  const at = name.lastIndexOf("o");
  return (
    <span role="img" aria-label={name} className="inline-flex items-baseline text-[clamp(3.25rem,13vw,10rem)] leading-none font-black tracking-tighter">
      <span aria-hidden className="text-gradient pb-[0.05em]">
        {name.slice(0, at)}
      </span>
      <PowerAt className="mx-[0.03em] text-[color:var(--brand-green)] [--at-h:0.56em]" />
      <span aria-hidden className="pb-[0.05em] text-[color:var(--brand-green)]">
        {name.slice(at + 1)}
      </span>
    </span>
  );
}

const tiles: { icon: IconName; at: string; delay: number }[] = [
  { icon: "pen", at: "top-0 left-[4%]", delay: 0 },
  { icon: "terminal", at: "-top-2 left-[31%]", delay: -900 },
  { icon: "braces", at: "top-1 right-[30%]", delay: -1800 },
  { icon: "chip", at: "top-4 right-[5%]", delay: -2700 },
  { icon: "cursor", at: "bottom-0 left-[12%]", delay: -1400 },
  { icon: "branch", at: "right-[13%] bottom-1", delay: -500 },
];

/** Small floating tool tiles around the heading. */
function Tiles() {
  return (
    <div aria-hidden>
      {tiles.map((t) => (
        <span
          key={t.icon}
          style={{ "--float-delay": `${t.delay}ms` } as CSSProperties}
          className={`tile-float absolute flex size-11 items-center justify-center rounded-control border border-border bg-bg text-accent shadow-[var(--shadow-card)] sm:size-14 ${t.at}`}
        >
          <Icon name={t.icon} size={26} />
        </span>
      ))}
    </div>
  );
}
