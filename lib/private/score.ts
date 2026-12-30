import type { PrivateArea, PrivateBand, PrivateTest, SavedCheck } from "./types";

/**
 * Scoring for the Private checks. Pure functions, used by the free result in
 * the browser and by the paid kit's personal layer (also in the browser, from
 * answers that never leave it). Area score: points / (3 x questions answered),
 * 0 to 1. Overall: the mean of the areas that apply.
 */

export type Answers = Record<string, number>;

export interface AreaScore {
  area: PrivateArea;
  /** 0 to 1, or null when every question in the area was "doesn't apply". */
  score: number | null;
}

export function areaScores(test: PrivateTest, answers: Answers): AreaScore[] {
  return test.areas.map((area) => {
    let points = 0;
    let max = 0;
    for (const q of test.questions) {
      if (q.area !== area.id) continue;
      const opt = q.options[answers[q.id]];
      if (!opt || opt.na) continue;
      points += opt.score;
      max += 3;
    }
    return { area, score: max ? points / max : null };
  });
}

export function overallScore(test: PrivateTest, answers: Answers): number {
  const scored = areaScores(test, answers).filter((a) => a.score !== null);
  if (!scored.length) return 0;
  return scored.reduce((sum, a) => sum + (a.score as number), 0) / scored.length;
}

export function bandOf(test: PrivateTest, overall: number): PrivateBand {
  return test.bands.find((b) => overall >= b.min) ?? test.bands[test.bands.length - 1];
}

/** Areas that apply, weakest first; ties keep the check's own order. */
export function areasWeakestFirst(test: PrivateTest, answers: Answers): AreaScore[] {
  return areaScores(test, answers)
    .map((a, i) => ({ a, i }))
    .filter(({ a }) => a.score !== null)
    .sort((x, y) => (x.a.score as number) - (y.a.score as number) || x.i - y.i)
    .map(({ a }) => a);
}

/** "Strong" / "Mixed" / "Needs attention": words, not percentages, on the result. */
export function areaLabel(score: number): string {
  if (score >= 0.75) return "Strong";
  if (score >= 0.45) return "Mixed";
  return "Needs attention";
}

/** Every scored question has an answer (context questions included, they come first). */
export function isComplete(test: PrivateTest, answers: Answers): boolean {
  return test.questions.every((q) => Number.isInteger(answers[q.id]) && answers[q.id] >= 0 && answers[q.id] < q.options.length);
}

/** A rule matches when every condition does: question q was answered with one of the listed options. */
export interface AnswerRule {
  when: { q: string; any: number[] }[];
}

export function ruleMatches(rule: AnswerRule, answers: Answers): boolean {
  return rule.when.every((c) => c.any.includes(answers[c.q]));
}

/**
 * The order a kit's sections are read in: the fixed opening sections, then
 * one section per area, weakest area first (areas that don't apply go last),
 * then the fixed closing sections. Without answers, the kit's own order.
 */
export function orderSections<T extends { id: string; area?: string; fixed?: "start" | "end" }>(
  sections: T[],
  test: PrivateTest,
  answers: Answers | null
): T[] {
  if (!answers) return sections;
  const rank = new Map(areasWeakestFirst(test, answers).map((a, i) => [a.area.id, i]));
  const start = sections.filter((s) => s.fixed === "start");
  const end = sections.filter((s) => s.fixed === "end");
  const middle = sections
    .map((s, i) => ({ s, i }))
    .filter(({ s }) => !s.fixed)
    .sort((x, y) => (rank.get(x.s.area ?? "") ?? 99) - (rank.get(y.s.area ?? "") ?? 99) || x.i - y.i)
    .map(({ s }) => s);
  return [...start, ...middle, ...end];
}

/** Scored questions she answered low (0 or 1), weakest area first, in check order within an area. */
export function lowAnswers(test: PrivateTest, answers: Answers) {
  const rank = new Map(areasWeakestFirst(test, answers).map((a, i) => [a.area.id, i]));
  return test.questions
    .map((q, i) => ({ q, i, opt: q.options[answers[q.id]] }))
    .filter(({ q, opt }) => q.area && opt && !opt.na && opt.score <= 1)
    .sort((x, y) => (rank.get(x.q.area!) ?? 99) - (rank.get(y.q.area!) ?? 99) || x.i - y.i)
    .map(({ q, opt }) => ({ question: q, answer: opt! }));
}

/* Browser storage. Kept here so the check and the kit read the same key. */

export const storageKey = (slug: string) => `oc_private:${slug}`;

export function loadCheck(test: PrivateTest): SavedCheck | null {
  try {
    const raw = localStorage.getItem(storageKey(test.slug));
    if (!raw) return null;
    const saved = JSON.parse(raw) as SavedCheck;
    if (saved?.v !== 1 || typeof saved.answers !== "object" || !saved.answers) return null;
    if (!isComplete(test, saved.answers)) return null;
    return { v: 1, answers: saved.answers, words: typeof saved.words === "string" ? saved.words.slice(0, 280) : "", at: String(saved.at ?? "") };
  } catch {
    return null;
  }
}

export function saveCheck(test: PrivateTest, answers: Answers, words: string): SavedCheck {
  const saved: SavedCheck = { v: 1, answers, words: words.slice(0, 280), at: new Date().toISOString() };
  try {
    localStorage.setItem(storageKey(test.slug), JSON.stringify(saved));
  } catch {
    // Private mode or storage full: the result still shows, it just won't be remembered.
  }
  return saved;
}

/** Whether the free safety card shows for these answers (any trigger is enough). */
export function safetyShows(test: PrivateTest, answers: Answers): boolean {
  return Boolean(test.safety?.triggers.some((t) => t.any.includes(answers[t.q])));
}

/**
 * Removes the check and every worksheet of its kit from this browser
 * (worksheet keys are "oc_private_ws:<kit>:<id>", see Worksheet.tsx).
 */
export function forgetOnDevice(test: PrivateTest) {
  try {
    localStorage.removeItem(storageKey(test.slug));
    if (!test.kit) return;
    const prefix = `oc_private_ws:${test.kit}:`;
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key?.startsWith(prefix)) localStorage.removeItem(key);
    }
  } catch {
    // Storage blocked: nothing was kept, so there is nothing to clear.
  }
}

export function clearCheck(test: PrivateTest) {
  try {
    localStorage.removeItem(storageKey(test.slug));
  } catch {
    // Nothing to clear.
  }
}
