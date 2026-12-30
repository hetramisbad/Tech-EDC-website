// Section labels and short connective copy for the sub-pages
// (/programs/*, /buildathon, /team, /blog, 404). Edit freely.

export const programCopy = {
  eyebrow: "Program",
  applyCta: "Apply now",
  discordCta: "Join Discord",
  overview: { title: "Overview" },
  outcomes: {
    title: "Outcomes",
    intro: (name: string) => `What you walk away with after a quarter of ${name}.`,
  },
  expectations: {
    title: "Expectations",
    intro: "What we ask of you, and what you will have to show for it.",
    requirements: "Requirements",
    deliverables: "Deliverables",
  },
  timeline: {
    title: "Timeline",
    intro: "How a quarter runs, from application to the last meeting.",
  },
  application: {
    title: "Application",
    intro: "Short, quick, and open to every Edmonds College student.",
    labels: { timeline: "Timeline", process: "Process", eligibility: "Eligibility" },
    questions: "Questions about the program?",
  },
} as const;

export const buildathonCopy = {
  eyebrow: "Hackathon",
  signupCta: "Sign up",
  discordCta: "Join Discord",
  factsLabel: "Event details",
  schedule: {
    title: "One weekend, start to demo",
    intro: "Times are a guide; the final schedule is posted on Discord the week before.",
  },
  rules: {
    title: "Ground rules",
    intro: "Short and simple, so the weekend stays fair and fun for everyone.",
  },
  faq: {
    title: "Questions, answered",
    stillPrompt: "Something else on your mind?",
  },
} as const;

export const teamCopy = {
  title: "Leadership",
  intro: "The students who plan the programs, run the events, and keep the Discord lively.",
  chartLabel: "Leadership chart",
  tba: "Name TBA",
  /** Shown while content/team.ts still has open seats. */
  note: "This year's roster is on the way. The roles below are placeholders.",
} as const;

export const blogCopy = {
  title: "Blog",
  intro: "Updates, project write-ups, and notes from the people building Tech@EDC.",
  featured: { title: "Featured" },
  all: { title: "All posts", count: (n: number) => `${n} ${n === 1 ? "post" : "posts"}` },
  empty: { title: "No posts yet", body: "The first posts are on their way. Join the newsletter below to hear when they land." },
  /** Contact line in Join Us at the end of /blog. */
  pitch: "Have a story or project to share?",
  post: {
    back: "All posts",
    readTime: (m: number) => `${m} min read`,
    endPrompt: "Enjoyed this? Come build with us.",
    discord: "Join Discord",
  },
} as const;

export const notFoundCopy = {
  eyebrow: "404",
  title: "Page not found",
  body: "The page you are looking for does not exist or has moved.",
  home: "Back to home",
  blog: "Read the blog",
} as const;

export const footerCopy = {
  credit: "Built by students at Edmonds College",
  about: "Tech@EDC is the technology club at Edmonds College in Lynnwood, Washington.",
} as const;

/** /sponsors. No amounts, tiers or company names until officers agree on them. */
export const sponsorsCopy = {
  title: "Sponsors",
  lead: "Want to support student builders at Edmonds College? Write to us at",
  thanks: "Be our first sponsor",
  thanksBody: "We are just getting started, and early support goes a long way. Your logo could be here.",
  slot: "Your logo",
  uses: {
    title: "What your support pays for",
    items: [
      { title: "Buildathon", body: "Meals, supplies and prizes for a weekend of building." },
      { title: "Projects", body: "Hosting, parts and tools that Build Cohort teams need to finish." },
      { title: "Workshops", body: "Materials and snacks for sessions open to every student." },
    ],
  },
  cta: "Email us about sponsoring",
} as const;
