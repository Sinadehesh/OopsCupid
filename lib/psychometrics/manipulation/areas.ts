import { MANIPULATION_QUESTIONS } from "./questions";

/**
 * Scoring for the free "Is he manipulative?" quiz: the 20 core items, each
 * answered Never (1) to Always (5). Plain scoring, safe for the browser:
 * the free result and the paid report both use it, so they always agree.
 *
 * Four areas, each from the items that actually measure it. (The old
 * result also showed a "hot and cold cycles" score that no question asked
 * about; it was the overall score under another name.)
 */

export const AREAS = ["threats", "putdowns", "isolation", "money"] as const;
export type Area = (typeof AREAS)[number];

const SUBSCALE_AREA: Record<string, Area> = {
  severe_psych_abuse: "threats",
  coercive_emotional: "putdowns",
  restrictive_isolating: "isolation",
  financial_abuse: "money",
};

export const AREA_LABEL: Record<Area, string> = {
  threats: "Threats and fear",
  putdowns: "Put-downs, outbursts and self-doubt",
  isolation: "Cutting you off and keeping tabs",
  money: "Control over money and work",
};

export const AREA_BLURB: Record<Area, string> = {
  threats: "Threats to your safety, home, children or pets, and being made to feel afraid",
  putdowns: "Anger to make you back down, name-calling, the silent treatment, being made to feel crazy",
  isolation: "Less time with friends and family, jealousy, needing to know where you are",
  money: "Taking or controlling money, getting in the way of your job or studies",
};

export const ANSWER_LABEL = ["Never", "Rarely", "Sometimes", "Often", "Always"];

export type Band = "few" | "some" | "many" | "most";

export interface ManipulationScores {
  overall: number;
  areas: Record<Area, number>;
  band: Band;
  /** Ids of safety-critical questions she answered Rarely or more. */
  safety: string[];
  answered: number;
}

const core = () => (MANIPULATION_QUESTIONS as { id: string; subscale: string; premiumOnly?: boolean; safetyCritical?: boolean }[]).filter((q) => !q.premiumOnly);

function value(v: unknown): number | null {
  const n = typeof v === "number" ? v : parseInt(String(v ?? ""), 10);
  return Number.isFinite(n) && n >= 1 && n <= 5 ? n : null;
}

export function bandOf(overall: number): Band {
  if (overall >= 60) return "most";
  if (overall >= 35) return "many";
  if (overall >= 15) return "some";
  return "few";
}

export function scoreManipulation(raw: Record<string, unknown> | undefined | null): ManipulationScores | null {
  if (!raw) return null;
  const sum: Record<Area, number> = { threats: 0, putdowns: 0, isolation: 0, money: 0 };
  const max: Record<Area, number> = { threats: 0, putdowns: 0, isolation: 0, money: 0 };
  const safety: string[] = [];
  let all = 0;
  let allMax = 0;
  let answered = 0;
  for (const q of core()) {
    const v = value(raw[q.id]);
    const area = SUBSCALE_AREA[q.subscale];
    if (v === null || !area) continue;
    answered += 1;
    sum[area] += v - 1;
    max[area] += 4;
    all += v - 1;
    allMax += 4;
    if (q.safetyCritical && v >= 2) safety.push(q.id);
  }
  if (!answered) return null;
  const pct = (a: number, m: number) => (m ? Math.round((a / m) * 100) : 0);
  const areas = { threats: pct(sum.threats, max.threats), putdowns: pct(sum.putdowns, max.putdowns), isolation: pct(sum.isolation, max.isolation), money: pct(sum.money, max.money) };
  const overall = pct(all, allMax);
  return { overall, areas, band: bandOf(overall), safety, answered };
}
