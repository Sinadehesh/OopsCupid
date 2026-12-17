import assert from "node:assert/strict";
import { scoreOf, receiptOf, breakdownOf, freeSampleOf } from "../../lib/funnel/scoring";
import type { QuizDefinition } from "../../lib/funnel/types";

// A tiny dominant-scoring quiz with no resolver: ties must never go to the harshest letter.
const opts = [
  { key: "A" as const, text: "a", points: 2 },
  { key: "B" as const, text: "b", points: 1 },
  { key: "C" as const, text: "c", points: 0 },
];
const quiz: QuizDefinition = {
  id: "t", bucket: "relatable_pain", title: "t", subtitle: "", basis: "", scoring: "dominant",
  patternNames: { A: "A", B: "B", C: "C" },
  dimensions: [{ id: "d", name: "D", verdicts: { A: "a", B: "b", C: "c" } }],
  questions: Array.from({ length: 6 }, (_, i) => ({ id: i + 1, dimension: "d", prompt: `q${i + 1}`, options: opts })),
  results: [
    { id: "ra", key: "A", title: "A", label: "", blurb: "", summary: "", teaser: "", receiptLetters: ["A"] },
    { id: "rb", key: "B", title: "B", label: "", blurb: "", summary: "", teaser: "" },
    { id: "rc", key: "C", title: "C", label: "", blurb: "", summary: "", teaser: "", receiptLetters: ["C"] },
  ],
  unlock: { id: "u", name: "u", price: 1.99, bullets: [] },
  orderBump: { id: "b", name: "b", price: 2.99, bullets: [] },
};
const ans = (s: string) => Object.fromEntries([...s].map((k, i) => [i + 1, k])) as Record<number, "A" | "B" | "C">;

assert.equal(scoreOf(quiz, ans("AAAABB")).result.id, "ra", "clear A wins");
assert.equal(scoreOf(quiz, ans("AAABBB")).result.id, "rb", "A/B tie goes to the milder B, not A");
assert.equal(scoreOf(quiz, ans("AABBCC")).result.id, "rc", "3-way tie goes to the mildest");
assert.equal(scoreOf(quiz, ans("AAAABB")).scoreLine, "4 of 6 answers match");
assert.equal(receiptOf(quiz, ans("BBABBB"), quiz.results[0])?.question.id, 3, "receipt finds the first A");
assert.equal(receiptOf(quiz, ans("BBBBBB"), quiz.results[1]), undefined, "no receipt letters, no receipt");
const bd = breakdownOf(quiz, ans("AABBCC"));
assert.equal(freeSampleOf(bd, quiz.results[0])?.dimension.id, "d");
console.log("engine.test: ok");
