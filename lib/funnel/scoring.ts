import type { Counts, OptionKey, QuizDefinition, QuizQuestion, QuizResult } from "./types";

// Pure scoring helpers (no React), so they can be unit-tested.

export type Answers = Record<number, OptionKey>;
const LETTERS: OptionKey[] = ["A", "B", "C"];

export function countsOf(answers: Answers): Counts {
  const c: Counts = { A: 0, B: 0, C: 0 };
  Object.values(answers).forEach((k) => c[k]++);
  return c;
}

export interface Score {
  result: QuizResult;
  counts: Counts;
  /** Points total (points scoring) or the winning letter's count (dominant). */
  score: number;
  max: number;
  /** The honest one-line score, e.g. "5 of 12 answers were “he can, he just won't”". */
  scoreLine: string;
  /** 0–1 fill for the result bar. */
  bar: number;
}

export function fill(template: string, counts: Counts, total: number, score: number, max: number) {
  return template
    .replace(/\{A\}/g, String(counts.A))
    .replace(/\{B\}/g, String(counts.B))
    .replace(/\{C\}/g, String(counts.C))
    .replace(/\{total\}/g, String(total))
    .replace(/\{score\}/g, String(score))
    .replace(/\{max\}/g, String(max));
}

export function scoreOf(quiz: QuizDefinition, answers: Answers): Score {
  const counts = countsOf(answers);
  const total = quiz.questions.length;
  let result: QuizResult | undefined;
  let score = 0;
  let max = total;

  if (quiz.scoring === "dominant") {
    const top = Math.max(counts.A, counts.B, counts.C);
    const leaders = LETTERS.filter((k) => counts[k] === top);
    score = top;
    // A tie never defaults to the harshest verdict: use the quiz's mixed result, else the milder letter.
    if (!quiz.resolveResult) {
      const key = leaders.length > 1 ? undefined : leaders[0];
      result = key ? quiz.results.find((r) => r.key === key) : undefined;
      if (!result) result = quiz.results.find((r) => r.key === leaders[leaders.length - 1]);
    }
  } else {
    for (const q of quiz.questions) {
      const o = q.options.find((x) => x.key === answers[q.id]);
      if (o) score += o.points;
    }
    max = quiz.questions.reduce((s, q) => s + Math.max(...q.options.map((o) => o.points)), 0);
    if (!quiz.resolveResult) {
      result = quiz.results.find((r) => score >= (r.min ?? 0) && score <= (r.max ?? max));
    }
  }

  if (quiz.resolveResult) {
    const id = quiz.resolveResult(counts, answers);
    result = quiz.results.find((r) => r.id === id);
    if (!result) throw new Error(`resolveResult returned unknown result id "${id}" for quiz ${quiz.id}`);
  }
  result ??= quiz.results[quiz.results.length - 1];

  const tpl = quiz.scoreText?.template ?? (quiz.scoring === "dominant" ? "{score} of {total} answers match" : "{score}/{max}");
  const scoreLine = fill(tpl, counts, total, score, max);
  const barLetter = quiz.scoreText?.barLetter;
  const bar = barLetter ? counts[barLetter] / total : max ? score / max : 0;
  return { result, counts, score, max, scoreLine, bar };
}

/** Per dimension: how many A / B / C answers, the dominant pattern, and its verdict. */
export function breakdownOf(quiz: QuizDefinition, answers: Answers) {
  return quiz.dimensions.map((d) => {
    const qs = quiz.questions.filter((q) => q.dimension === d.id);
    const counts: Counts = { A: 0, B: 0, C: 0 };
    qs.forEach((q) => answers[q.id] && counts[answers[q.id]]++);
    // Within a dimension, ties go to the flag (A before B before C) so a verdict never says "fine" over red flags.
    const dominant = LETTERS.reduce((best, k) => (counts[k] > counts[best] ? k : best), "A" as OptionKey);
    const flagged = qs.filter((q) => answers[q.id] && answers[q.id] !== "C");
    return { dimension: d, counts, dominant, verdict: d.verdicts[dominant], total: qs.length, flagged };
  });
}
export type Breakdown = ReturnType<typeof breakdownOf>;

/** The one dimension shown free on the paywall: the most flagged one (or the cleanest, for a "C" result). */
export function freeSampleOf(breakdown: Breakdown, result: QuizResult) {
  if (breakdown.length === 0) return undefined;
  const clean = result.receiptLetters?.length === 1 && result.receiptLetters[0] === "C";
  const score = (b: Breakdown[number]) => (clean ? b.counts.C : b.counts.A * 2 + b.counts.B);
  return breakdown.reduce((best, b) => (score(b) > score(best) ? b : best), breakdown[0]);
}

/** Her receipt: the most telling question where she picked one of the result's receipt letters. */
export function receiptOf(quiz: QuizDefinition, answers: Answers, result: QuizResult): { question: QuizQuestion; text: string } | undefined {
  const letters = result.receiptLetters;
  if (!letters?.length) return undefined;
  const all = quiz.questions.map((q) => q.id);
  for (const letter of letters) {
    const order = quiz.tellPriorityByLetter?.[letter] ?? quiz.tellPriority ?? all;
    for (const id of order) {
      const q = quiz.questions.find((x) => x.id === id);
      if (q && answers[q.id] === letter) {
        const text = q.options.find((o) => o.key === letter)?.text ?? "";
        return { question: q, text };
      }
    }
  }
  return undefined;
}
