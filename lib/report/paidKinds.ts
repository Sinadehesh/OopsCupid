/**
 * The hand-built paid reports rendered on the server
 * (lib/report/paidBodies.tsx), and the device storage each one reads.
 * Plain data: safe to import from browser code.
 */
export const PAID_REPORTS = {
  infidelity: { keys: ["infidelity_result"], quiz: "/is-he-cheating" },
  manipulation: { keys: ["manipulation_result"], quiz: "/is-he-manipulative" },
  sabotage: { keys: ["oc_sabotage_result", "oc_sabotage_answers"], quiz: "/why-do-i-sabotage-relationships" },
  toxicAttraction: { keys: ["toxic_attraction_result"], quiz: "/why-do-i-attract-toxic-people" },
  friendRole: { keys: ["friend_role_result"], quiz: "/friend-group-role" },
  attachment: { keys: ["oc_saved_profile"], quiz: "/attachment-style-quiz" },
} as const;

export type PaidReportKind = keyof typeof PAID_REPORTS;

/**
 * What the paywall lists for a report, when the general list would promise
 * something that report doesn't have. Every line must be checkable against
 * the report itself (docs/PAID-CONTENT.md).
 */
export const PAID_REPORT_INSIDE: Partial<Record<PaidReportKind, string[]>> = {
  manipulation: [
    "Each of the four areas explained, with your own strongest answers quoted",
    "What each pattern does to you, and what helps",
    "A 7-day plan for your result, safety first if your answers call for it",
    "A decoder for six things controlling partners often say",
    "Five word-for-word scripts, each with a firmer version",
    "Signs a partner is really changing, and signs he isn't",
  ],
  infidelity: [
    "Each of the five areas explained, with your own strongest answers quoted",
    "Other reasons to rule out in each area, and what would make it clearer",
    "A 7-day plan for your result",
    "A decoder for six things people say or do when asked",
    "Six word-for-word scripts, each with a firmer version",
    "Signs it can be worked through, and signs it may be time to go",
  ],
  attachment: [
    "Your style in each of five areas of your life, and what it looks like there",
    "Where the pattern often starts, in your mother and father sections",
    "What your five results say together",
    "Three steps for each area, and a 7-day plan you tick off as you go",
    "A decoder for six moments that set your pattern off, and five word-for-word scripts",
    "Your strongest answers quoted back, including the ones that contradict each other",
  ],
};

export function isPaidReportKind(value: unknown): value is PaidReportKind {
  return typeof value === "string" && value in PAID_REPORTS;
}
