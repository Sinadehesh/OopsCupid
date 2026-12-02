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

export function isPaidReportKind(value: unknown): value is PaidReportKind {
  return typeof value === "string" && value in PAID_REPORTS;
}
