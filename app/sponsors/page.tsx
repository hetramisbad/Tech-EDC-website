import type { Metadata } from "next";
import { Button, Container, JoinUs } from "@/components";
import { site } from "@/content/site";
import { sponsorsCopy as copy } from "@/content/pages";

export const metadata: Metadata = {
  title: copy.title,
  description: `Support ${site.name}, the technology club at ${site.college}.`,
  alternates: { canonical: "/sponsors/" },
  openGraph: { title: `${copy.title} · ${site.name}`, description: `Support ${site.name}.`, url: "/sponsors/" },
};

export default function SponsorsPage() {
  const mail = `mailto:${site.email}`;
  return (
    <>
      <Container className="pt-12 sm:pt-16">
        <h1 className="text-h2 text-fg">{copy.title}</h1>
        <p className="mt-3 text-lg text-fg-muted">
          {copy.lead}{" "}
          <a href={mail} className="font-medium text-accent underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>

        <section aria-labelledby="sponsor-open" className="mt-16 text-center sm:mt-20">
          <h2 id="sponsor-open" className="text-h2 text-fg">
            {copy.thanks}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-fg-muted">{copy.thanksBody}</p>
          <ul aria-hidden className="mt-10 grid gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <li key={i} className="flex h-32 items-center justify-center rounded-card border-2 border-dashed border-border-strong text-lg font-medium text-fg-subtle">
                {copy.slot}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sponsor-uses" className="mt-20">
          <h2 id="sponsor-uses" className="text-center text-h2 text-fg">
            {copy.uses.title}
          </h2>
          <dl className="mt-10 grid gap-8 border-t border-border pt-8 sm:grid-cols-3">
            {copy.uses.items.map((u) => (
              <div key={u.title}>
                <dt className="text-h3 text-fg">{u.title}</dt>
                <dd className="mt-2 text-base text-fg-muted">{u.body}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 flex justify-center">
            <Button href={mail} size="lg">
              {copy.cta}
            </Button>
          </div>
        </section>
      </Container>
      <JoinUs />
    </>
  );
}
