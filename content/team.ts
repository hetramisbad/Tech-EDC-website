// Leadership chart for /team.
// PLACEHOLDERS: every role below is a guess at the structure. Edit the roles,
// add `name`, and put photos in public/team/<slug>.jpg (square, 400x400 or larger).
// A person with no `name` shows as "Name TBA".

export type Member = { role: string; name?: string; photo?: string };
/** One column of the chart: a lead, then the people who work with them. */
export type Column = Member & { reports: Member[] };

export const team: { year: string; columns: Column[] } = {
  year: "2026–27",
  columns: [
    { role: "President", reports: [{ role: "Vice President" }] },
    { role: "Programs Lead", reports: [{ role: "Build Cohort" }, { role: "Mentorship" }] },
    { role: "Events Lead", reports: [{ role: "Buildathon" }, { role: "Workshops" }] },
    { role: "Design Lead", reports: [{ role: "Brand" }] },
    { role: "Tech Lead", reports: [{ role: "Website" }] },
    { role: "Finance Lead", reports: [{ role: "Sponsorship" }] },
  ],
};
