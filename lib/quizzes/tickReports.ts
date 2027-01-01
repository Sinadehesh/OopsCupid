import { PAID_REPORT_INSIDE } from "@/lib/report/paidKinds";

/**
 * What the quick tests say the $19.99 report holds, one list per report.
 * Every line is checked against the report itself in
 * tests/funnel/offers.test.ts; the three hand-built reports use the same
 * words as their own paywalls, so the two can't drift apart.
 */
const inside = (kind: "manipulation" | "infidelity" | "attachment", ...n: number[]) => n.map((i) => PAID_REPORT_INSIDE[kind]![i]);

export const ATTACHMENT_REPORT = inside("attachment", 0, 2, 4, 5);
export const MANIPULATION_REPORT = inside("manipulation", 0, 2, 3, 4);
export const CHEATING_REPORT = [
  ...inside("infidelity", 0, 1, 4),
  "A 7-day plan that doesn't depend on checking his phone",
];
export const PARTNER_REPORT = [
  "Where he sits on the two attachment axes, scored from what you've seen",
  "How closeness, distance and conflict work for him, and what helps",
  "What you can actually change, and what you can't",
  "Four word-for-word scripts, and a step-by-step plan for your side of it",
];
export const PICKER_REPORT = [
  "Your partner-selection pattern, scored in ten areas",
  "Why the wrong men find it so easy to read, for your scores",
  "Your own answers, quoted back to you",
  "Four word-for-word scripts, and a step-by-step plan",
];
export const SABOTAGE_REPORT = [
  "Fear of closeness, the rejection alarm, testing, worthiness and withdrawal, each scored",
  "A two-week plan for your strongest driver, four steps",
  "Three things to say instead, word for word",
];
export const FRIEND_REPORT = [
  "The friendship scored in seven areas, including its impact on you",
  "What your two highest scores mean together",
  "What distance actually looks like, without a big confrontation",
  "Four word-for-word scripts, and a step-by-step plan",
];
export const FRIEND_ROLE_REPORT = [
  "Your role in the group, with every trait scored",
  "The resentment trap your role tends to fall into",
  "How the others in your group are likely to see you",
  "A plan for right now, this week and this month",
];
