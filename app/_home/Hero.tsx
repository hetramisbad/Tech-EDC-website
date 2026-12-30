import { Button, Container, SmartLink } from "@/components";
import { site } from "@/content/site";
import { homeCopy } from "@/content/home";
import { HeroArt } from "./HeroArt";

/** Name with drawn type guides, one line, a short paragraph, two buttons, then the drawing. */
export function Hero() {
  const copy = homeCopy.hero;
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <Container className="pt-6 sm:pt-4">
        <div className="fade-down relative w-fit pt-20">
          {/* Spec label pointing at the name, like an inspector in a design tool. */}
          <p
            aria-hidden
            className="absolute top-0 left-[34%] rounded-sm border border-border bg-bg px-3 py-1.5 font-mono text-xs leading-snug whitespace-nowrap text-fg-subtle after:absolute after:-bottom-[5px] after:left-1/2 after:size-2 after:rotate-45 after:border-r after:border-b after:border-border after:bg-bg"
          >
            font-family: BDO Grotesk;
            <br />
            font-weight: 700;
          </p>
          <span aria-hidden className="absolute top-20 -left-[100vw] h-px w-[200vw] bg-border" />
          <span aria-hidden className="absolute bottom-0 -left-[100vw] h-px w-[200vw] bg-border" />
          <span aria-hidden className="absolute top-0 -bottom-4 left-0 w-px bg-border sm:-bottom-52" />
          <span aria-hidden className="absolute top-0 -bottom-4 right-0 w-px bg-border sm:-bottom-24" />
          <h1 id="hero-title" className="relative text-display text-fg">
            {site.name}
          </h1>
        </div>
        <p className="fade-down relative mt-6 w-fit bg-bg pr-3 text-2xl font-bold text-fg [--fade-delay:100ms] sm:text-lead-lg">{copy.subhead}</p>
        <p className="fade-down relative mt-3 max-w-prose bg-bg text-lg text-fg-muted [--fade-delay:200ms] sm:text-lead">{copy.body}</p>
        <div className="fade-down relative mt-9 flex flex-col gap-3 [--fade-delay:300ms] sm:flex-row sm:gap-5">
          <Button href="/#newsletter" size="lg">
            {copy.primaryCta}
          </Button>
          <Button href={`mailto:${site.email}`} size="lg" variant="secondary">
            {copy.secondaryCta}
          </Button>
        </div>
      </Container>
      <HeroArt className="mt-8 h-72 w-full sm:h-96 lg:h-[clamp(380px,36vw,560px)]" />
      {site.announcement.text && (
        <Container className="mt-8">
          <SmartLink
            href={site.announcement.href}
            className="inline-flex min-h-11 items-center gap-2 rounded-control border border-border-strong px-6 py-2.5 text-base font-medium text-fg transition-colors duration-150 hover:border-accent hover:bg-accent-soft"
          >
            {site.announcement.text}
          </SmartLink>
        </Container>
      )}
    </section>
  );
}
