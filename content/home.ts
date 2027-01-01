// Home page copy. Layout lives in app/page.tsx and app/_home/.
// URLs come from content/site.ts; nothing in this file is an external link.

export const homeCopy = {
  hero: {
    subhead: "Power on. Make something real.",
    body: "We're the technology club at Edmonds College. Students from every major team up here to learn by building: apps, hardware, games, and whatever else you've been meaning to try.",
    primaryCta: "Join our mailing list",
    secondaryCta: "Reach out",
    art: {
      src: "/brand/ship-sketch.webp",
      width: 842,
      height: 566,
      waterBack: "/brand/water-back.webp",
      waterFront: "/brand/water-front.webp",
      alt: "Hand-drawn sketch of a passenger ship at sea",
      credit: "Ship sketch by Son Nguyen",
    },
  },
  programs: {
    // Rendered as: From [idea] to <Demo/>
    title: { from: "From", idea: "Idea", to: "to", demo: "Demo" },
    intro: "Three ways to get involved each quarter. You don't need experience for any of them.",
    cta: "Learn more",
  },
  buildathon: {
    lead: "the",
    cta: "Sign up",
    more: "See the schedule",
  },
  join: {
    title: "Join Us!",
  },
  newsletter: {
    title: "Get the newsletter",
  },
} as const;
