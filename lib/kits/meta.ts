/**
 * The public face of each paid kit: name, pitch and contents for sales
 * cards and order bumps. Safe to import from client components; the kit
 * itself (lib/kits/first-date.ts) is server-only.
 * Keep in step with the kit: the pitch may only name what is inside.
 */
export const FIRST_DATE_KIT_META = {
  slug: "first-date-kit",
  title: "The First Date Field Kit",
  pitch: "The 7 tiny things toxic men do on a first date, what each one sounds like, and exactly what to say back. Plus green flags, questions that show who he is, and a 24-hour debrief.",
};
