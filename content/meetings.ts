// "Join Us!" on the home page: biweekly sessions and the calendar.
// PLACEHOLDERS: days, times and rooms are TBA until officers confirm them.

export const meetings = {
  title: "Biweekly sessions",
  when: "Day and time TBA",
  rows: [
    // `href` is optional, e.g. a campus map link.
    { name: "Build Cohort", where: "Room TBA" },
    { name: "Mentorship", where: "Room TBA" },
    { name: "Buildathon planning", where: "Room TBA" },
  ] as { name: string; where: string; href?: string }[],
};

export type ClubEvent = {
  title: string;
  /** Local (Pacific) date and time, "2027-01-12T17:00". */
  start: string;
  where?: string;
};

/** Shown on the calendar. Add events here, one line each. */
export const events: ClubEvent[] = [];

export const calendarCopy = {
  label: "Club calendar",
  today: "Today",
  prev: "Previous week",
  next: "Next week",
  empty: "Nothing scheduled this week yet. Dates are announced on Discord first.",
  footer: "All times are Pacific.",
  more: "Open the full calendar",
} as const;
