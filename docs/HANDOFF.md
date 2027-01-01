# Branch `scottylabs-style` (read this first)

A second version of the site. Page structure follows **scottylabs.org** closely, minus its
photo carousels (no photos yet); copy, artwork, logo and code are our own. `main` still has the
dark Tech@NYU-style site. Where this section and the rest of the file disagree, this section wins.

- **Look:** dark (blue-black page, off-white type), lowercase logo, Edmonds blue to teal to green gradient (`--brand-gradient`).
  The teal and green are our picks, not official college colors. Satoshi everywhere, loaded
  from Fontshare (`site.fontCss`), so no font file is needed. BDO Grotesk is the fallback.
- **Home:** hero (`app/_home/Hero.tsx`) with a pencil sketch of a ship by Son Nguyen
  (`public/brand/ship-sketch.webp`: inverted to chalk, paper removed, hull filled with the page
  color; credited under it). The chalk water (`water-back.webp`, `water-front.webp`) is generated, not
  part of his drawing, programs in tabs (`ProgramTabs.tsx`),
  Buildathon band, Join Us with sessions and a week calendar (`WeekCalendar.tsx`), newsletter.
- **Pages:** Team (leadership chart), Sponsors, Blog, program pages, Buildathon.
- **Removed here:** laptop hero, community, photo columns, FAQ, connect box, `/styleguide/`,
  keyboard shortcuts, pixel dissolves.
- **Placeholders:** `content/meetings.ts` (days, rooms, events), `content/team.ts` (roles and
  names), plus the links and email in `content/site.ts`.
- **QA:** `qa/` still tests the `main` design and has not been adapted, so `qa/e2e.py` will fail here.

---

# Handoff: current state (read this first)

Tech@EDC = the technology club at Edmonds College. Owner: Mark. This site is a
feature-for-feature take on **techatnyu.org** (the main design reference), minus
anything NYU/partner-specific. Next.js 16 static export → `out/` → GoDaddy.

`STATUS.md` is the history of the original multi-agent build; it is **out of date**
where it disagrees with this file. `docs/MASTER_PLAN.md` = original scope.

## Run it
```
npm install
# one-time: copy Satoshi-Medium.woff2 into public/fonts/ (see "Fonts")
npm run build && python3 -m http.server 4173 -d out   # http://localhost:4173
npm run lint
python3 -I qa/e2e.py      # 484 checks, all must pass (Playwright + Chrome)
```

## Where things are
- Copy, links, programs, FAQ: `content/*` (all URLs are placeholders, example.com).
- Tokens/background/fonts: `app/globals.css`. Components: `components/`.
- Home: `app/page.tsx`, `app/_home/Hero.tsx`. Sub-pages: `app/{programs,buildathon,team,blog}`.

## Decisions Mark has made (keep them)
- **Background:** flat near-black + grain + square grid (no gradient).
- **Navbar:** full-bleed, Tech@NYU margins (24px desktop / 16px mobile, 68px tall).
  White 16px mono links, grey `[ ]` brackets, no underlines. Contact + Join Discord right.
  Background = surface under it (grid or plain black), switched by an 8px pixel
  dissolve (`components/NavBackdrop.tsx`); faint 1px line once scrolled.
- **Wordmark:** lowercase `tech@edc`, the `@` is a power-button glyph (`components/Logo.tsx`).
  Satoshi Medium 22px, baseline-aligned with nav text, glyph centered (measured).
- **Hero:** viewport-locked (fills the screen under the nav). Headline "Power on.",
  white subhead. Art = live 3D laptop (`components/illustrations/laptopModel.ts` +
  `HeroLaptop.tsx`): clear white line-art body, black keys/hinge/screen, real MacBook
  layout incl. F row, only E/D/C labeled (backlit), Touch ID = power mark. Camera fixed
  at viewport center, lid closes a bit more as it scrolls away.
- **Buttons:** Contact fills white on hover. Solid buttons (e.g. hero Join Discord)
  reveal an outline via a pixel dissolve spreading from the cursor's entry point
  (`components/PixelCover.tsx`). Navbar Join Discord has no hover change.
- **Scroll motion:** Build Cohort module and Join Us envelope drop into place
  (`components/illustrations/ScrollSettle.tsx`). Gallery columns pause per-column,
  only while a photo is hovered. 404 plug intentionally left unplugged.
- **Icons:** Discord icon is the official mark. `public/brand/power.svg` = standalone mark.
- **Accent:** `#3a8fb9` (on-dark Edmonds blue; brand ref `#004d71`). Used sparingly.
- Community art: no whiteboard, no speaker. Partners/Network grid built but commented out.

## Fonts / licensing (important)
- Satoshi (Fontshare, ITF Free Font License) is **gitignored**: the repo is public and
  the license forbids redistribution via public repos. Copy `Satoshi-Medium.woff2`
  into `public/fonts/` before building. Without it the wordmark falls back to BDO Grotesk.
- No code/text/assets copied from techatnyu.org (checked). The FAQ questions still
  mirror theirs; Mark will reword them.

## Open items
- Real URLs, club email, Luma newsletter endpoint, photos, team roster: placeholders.
- No share image (`og:image`) yet. `/styleguide/` is in the build (decide before upload).
- Mark may want drag-to-rotate on the laptop (Tech@NYU's TV has it). Not done.

## How Mark works
Short, visual requests; he checks screenshots. Verify changes by rendering and
measuring (Playwright scripts), send screenshots, keep the e2e suite green, commit
with clear messages, push to `main`.
