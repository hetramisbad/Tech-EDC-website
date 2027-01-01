import { Button, Container, SmartLink } from "@/components";
import { site } from "@/content/site";
import { homeCopy } from "@/content/home";

/** Name with drawn type guides, one line, a short paragraph, two buttons, and the ship sketch (beside the text from 1080px, below it on smaller screens). */
export function Hero() {
  const copy = homeCopy.hero;
  return (
    <section aria-labelledby="hero-title" className="overflow-x-clip">
      <Container className="grid items-center gap-x-6 gap-y-10 pt-6 sm:pt-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="min-w-0">
        <div className="fade-down relative w-fit pt-20">
          {/* Spec label pointing at the name, like an inspector in a design tool. */}
          <p
            aria-hidden
            className="absolute top-0 left-[34%] rounded-sm border border-border bg-bg px-3 py-1.5 font-mono text-xs leading-snug whitespace-nowrap text-fg-subtle after:absolute after:-bottom-[5px] after:left-1/2 after:size-2 after:rotate-45 after:border-r after:border-b after:border-border after:bg-bg"
          >
            font-family: Satoshi;
            <br />
            font-weight: 700;
          </p>
          <span aria-hidden className="absolute top-20 -left-[100vw] -right-36 h-px bg-[linear-gradient(to_right,var(--border)_calc(100%-11rem),transparent)]" />
          <span aria-hidden className="absolute bottom-0 -left-[100vw] -right-36 h-px bg-[linear-gradient(to_right,var(--border)_calc(100%-11rem),transparent)]" />
          <span aria-hidden className="absolute top-0 -bottom-4 left-0 w-px bg-border" />
          <span aria-hidden className="absolute top-0 -bottom-4 right-0 w-px bg-border" />
          <h1 id="hero-title" className="relative text-display text-fg">
            {site.name}
          </h1>
        </div>
        <p className="fade-down relative mt-6 w-fit bg-bg pr-3 text-2xl font-bold text-fg [--fade-delay:100ms] sm:text-lead-lg">{copy.subhead}</p>
        <p className="fade-down relative mt-3 max-w-prose bg-bg text-lg text-fg-muted [--fade-delay:200ms] sm:text-lead">{copy.body}</p>
        <div className="fade-down relative mt-9 flex flex-col gap-3 [--fade-delay:300ms] sm:flex-row sm:gap-5">
          <Button href="/#newsletter" size="lg" className="button-pop">
            {copy.primaryCta}
          </Button>
          <Button href={`mailto:${site.email}`} size="lg" variant="secondary" className="button-pop">
            {copy.secondaryCta}
          </Button>
        </div>
        </div>
        <figure className="fade-down relative mx-auto w-full max-w-2xl [--fade-delay:200ms] lg:max-w-none lg:pt-10">
          {/* The ship sits between two water layers; all three share a 990 x 690 canvas. */}
          <div className="relative aspect-[990/690]">
            {/* eslint-disable @next/next/no-img-element -- static export, images are unoptimized anyway */}
            <img src={copy.art.waterBack} alt="" className="water-back absolute inset-0 size-full" />
            <img
              src={copy.art.src}
              alt={copy.art.alt}
              width={copy.art.width}
              height={copy.art.height}
              fetchPriority="high"
              className="bob absolute top-0 left-[7.475%] h-auto w-[85.05%]"
            />
            <img src={copy.art.waterFront} alt="" className="water-front absolute inset-0 size-full" />
            {/* eslint-enable @next/next/no-img-element */}
          </div>
          <figcaption className="mt-2 text-right text-sm text-fg-subtle">{copy.art.credit}</figcaption>
        </figure>
      </Container>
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
