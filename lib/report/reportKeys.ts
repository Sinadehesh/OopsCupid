/**
 * The reports whose text is built on the server (lib/report/builders.ts)
 * and sent only to a buyer. Kept apart from the builders so client code
 * can name a report without importing a word of it.
 */
export const REPORT_KEYS = [
  "badGuys",
  "toxicFriend",
  "friendsBad",
  "gaslighting",
  "attraction",
  "attractor",
  "attractedType",
  "partnerAttachment",
  "friendUsed",
] as const;

export type ReportKey = (typeof REPORT_KEYS)[number];

export function isReportKey(value: unknown): value is ReportKey {
  return typeof value === "string" && (REPORT_KEYS as readonly string[]).includes(value);
}
