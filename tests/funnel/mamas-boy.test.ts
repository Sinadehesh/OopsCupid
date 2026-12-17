import assert from "node:assert/strict";
import { PRICE } from "../../lib/pricing";
import { scoreOf, receiptOf } from "../../lib/funnel/scoring";
import type { Counts, OptionKey } from "../../lib/funnel/types";
import { mamasBoyResult, PATTERN_MIN, LEAD_MIN } from "../../lib/funnel/quizzes/mamas-boy";
import { mamasBoyQuiz as quiz } from "./withPaid";
import { FUNNEL_SLUGS } from "../../lib/funnel/slugs";
import { funnelQuiz, skuFor } from "../../lib/funnel/registry";

const LETTERS: OptionKey[] = ["A", "B", "C"];

/* ---------------------------------------------------------------- identity, URL & SEO */

assert.equal(quiz.id, "is-he-a-mamas-boy", "same URL as the tap test it replaces, which ranks on page 1");
assert.ok((FUNNEL_SLUGS as readonly string[]).includes("is-he-a-mamas-boy"), "checkout knows the slug");
assert.equal(funnelQuiz("is-he-a-mamas-boy")?.id, quiz.id, "registered");
assert.match(quiz.seo?.titleTag ?? "", /mama's boy/i);
assert.ok((quiz.seo?.titleTag ?? "").length <= 65, "title fits a search result");
assert.ok((quiz.seo?.metaDescription ?? "").length <= 160, "meta description fits a search result");
assert.match(quiz.introNote ?? "", /never counted against him/, "closeness itself is never scored");

/* ---------------------------------------------------------------- questions */

assert.equal(quiz.questions.length, 12);
assert.equal(new Set(quiz.questions.map((q) => q.id)).size, 12);
const dimIds = new Set(quiz.dimensions.map((d) => d.id));
assert.equal(quiz.dimensions.length, 4);
for (const d of quiz.dimensions) {
  assert.equal(quiz.questions.filter((q) => q.dimension === d.id).length, 3, `${d.id} has 3 questions`);
  assert.ok(d.name.length <= 28, `dimension name "${d.name}" is short`);
  for (const k of LETTERS) assert.ok(d.verdicts[k], `${d.id} has a ${k} verdict`);
}
for (const q of quiz.questions) {
  assert.deepEqual(q.options.map((o) => o.key), LETTERS, `Q${q.id} has A/B/C`);
  assert.deepEqual(q.options.map((o) => o.points), [1, 1, 0], `Q${q.id}: points count flags only`);
  assert.ok(dimIds.has(q.dimension), `Q${q.id} dimension exists`);
  const lens = q.options.map((o) => o.text.length);
  assert.ok(Math.max(...lens) / Math.min(...lens) <= 1.35, `Q${q.id} options are similar in length (${lens.join("/")})`);
  for (const o of q.options) assert.doesNotMatch(o.text, /[“”"]/, `Q${q.id}${o.key} has no nested double quotes when quoted back`);
}
const avgLen = (k: OptionKey) => quiz.questions.reduce((s, q) => s + q.options.find((o) => o.key === k)!.text.length, 0) / 12;
for (const [x, y] of [["A", "C"], ["B", "C"], ["A", "B"]] as const)
  assert.ok(Math.abs(avgLen(x) - avgLen(y)) / avgLen(y) < 0.05, `${x} answers are not systematically longer than ${y}`);
assert.deepEqual([...(quiz.tellPriority ?? [])].sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "tellPriority lists every question once");
assert.deepEqual([...(quiz.tellPriorityByLetter?.B ?? [])].sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
for (const n of Object.keys(quiz.milestones ?? {})) assert.ok(+n >= 1 && +n <= 12);

/* ---------------------------------------------------------------- scoring */

assert.equal(PATTERN_MIN, 3);
assert.equal(LEAD_MIN, 3);
const answersFor = (a: number, b: number): Record<number, OptionKey> => {
  const out: Record<number, OptionKey> = {};
  quiz.questions.forEach((q, i) => (out[q.id] = i < a ? "A" : i < a + b ? "B" : "C"));
  return out;
};
for (let a = 0; a <= 12; a++)
  for (let b = 0; a + b <= 12; b++) {
    const c = 12 - a - b;
    const counts: Counts = { A: a, B: b, C: c };
    const id = mamasBoyResult(counts);
    assert.equal(scoreOf(quiz, answersFor(a, b)).result.id, id, `${a}A/${b}B/${c}C: engine agrees with mamasBoyResult`);
    assert.ok(quiz.results.some((r) => r.id === id), `${a}/${b}/${c} resolves to a real result`);
    assert.equal(id === "close", a < 3 && b < 3, `${a}/${b}/${c}: 'close' exactly when neither pattern is present`);
    if (a === 0) assert.notEqual(id, "mom-first");
    if (b === 0) assert.notEqual(id, "looked-after");
    if (id === "both") assert.ok(a >= 3 && b >= 3 && Math.abs(a - b) <= 2);
  }
assert.equal(mamasBoyResult({ A: 2, B: 2, C: 8 }), "close", "a couple of moments is ordinary family life");
assert.equal(mamasBoyResult({ A: 3, B: 0, C: 9 }), "mom-first");
assert.equal(mamasBoyResult({ A: 0, B: 3, C: 9 }), "looked-after");
assert.equal(mamasBoyResult({ A: 4, B: 4, C: 4 }), "both");
assert.equal(mamasBoyResult({ A: 7, B: 3, C: 2 }), "mom-first", "leading by 4 wins outright");

// The receipt quotes an answer of the result's own kind.
const mf = answersFor(5, 0);
const mfRes = scoreOf(quiz, mf).result;
const mfRec = receiptOf(quiz, mf, mfRes);
assert.equal(mfRes.id, "mom-first");
assert.equal(mfRec?.text, mfRec?.question.options.find((o) => o.key === "A")?.text, "mom-first receipt quotes a mom-first answer");

/* ---------------------------------------------------------------- results & paid content */

assert.deepEqual(quiz.results.map((r) => r.id), ["mom-first", "looked-after", "both", "close"]);
for (const r of quiz.results) {
  assert.ok(r.title && r.label && r.blurb && r.summary && r.teaser && r.paywallHeadline && r.shareLine && r.receiptIntro, `${r.id} copy is complete`);
  assert.doesNotMatch(r.blurb, /[“”"]/, `${r.id} blurb has no nested double quotes`);
  assert.doesNotMatch(r.shareLine ?? "", /[“”"]/, `${r.id} shareLine has no nested double quotes`);
  assert.ok((r.paywallHeadline ?? "").length <= 160, `${r.id}: paywall headline fits a phone`);
  const p = quiz.playbooks?.[r.id];
  assert.ok(p, `playbook for ${r.id}`);
  assert.equal(p.whatsHappening.length, 3);
  assert.deepEqual(p.litmus.map((d) => d.day), [1, 2, 3, 4, 5, 6, 7]);
  for (const d of p.litmus) assert.ok(d.title && d.action && d.watch, `${r.id} day ${d.day} complete`);
  assert.ok(p.litmus.some((d) => /“[^”]{12,}”/.test(d.action)), `${r.id}: at least one word-for-word line`);
  assert.ok(p.stay.length >= 3 && p.walk.length >= 3 && p.closing && p.stayLabel && p.walkLabel && p.litmusName);
  const decoder = p.extras?.find((x) => /What His Reaction Means/.test(x.title));
  assert.equal(decoder?.items.length, 8, `${r.id}: the decoder has the promised 8 lines`);
  for (const it of decoder?.items ?? [])
    for (const part of ["Tells you:", "Doesn't tell you:", "Watch:", "Reply:"]) assert.ok(it.text.includes(part), `${r.id} decoder “${it.label}” has “${part}”`);
  const check = p.extras?.find((x) => /Day-7 Check/.test(x.title));
  assert.equal(check?.items.filter((i) => /^\d+\.$/.test(i.label ?? "")).length, 10, `${r.id}: 10 yes-or-no questions`);
  assert.ok(/Day-7 Check/.test(p.litmus[6].action), `${r.id}: Day 7 points at the Day-7 Check`);
  const tool = p.extras?.find((x) => /Boundary Lines He Can Use|Hand-It-Back List|Keep-It-Good Check-In/.test(x.title));
  assert.ok(tool && p.extras?.length === 3, `${r.id}: decoder + check + one result-specific tool`);
}
assert.equal(Object.keys(quiz.playbooks ?? {}).length, quiz.results.length, "no orphan playbooks");
for (const b of quiz.unlock.bullets) assert.ok(b.length <= 200, `unlock bullet fits a phone: ${b.slice(0, 40)}…`);
assert.ok(quiz.unlock.bullets.some((b) => /8 things he might say/.test(b)) && quiz.unlock.bullets.some((b) => /10 yes-or-no/.test(b)));
assert.ok(quiz.unlock.bullets.some((b) => /No ultimatums, no making him choose/.test(b)));
assert.equal(quiz.unlock.price, PRICE.tactical / 100, "price from lib/pricing.ts");
assert.equal(quiz.orderBump.price, PRICE.tacticalScripts / 100);

const pack = quiz.scriptPack!;
assert.equal(pack.scripts.length, 12, "exactly 12 scripts");
assert.equal(new Set(pack.scripts.map((s) => s.id)).size, 12);
assert.equal(pack.rules.length, 4);
for (const s of pack.scripts) assert.ok(s.scenario && s.why && s.first && s.firmer && s.first !== s.firmer, `script ${s.id} has two tiers`);
for (const r of quiz.results) for (const id of r.bumpPreview ?? []) assert.ok(pack.scripts.some((s) => s.id === id), `${r.id} previews real script ${id}`);
assert.equal(pack.extras?.[0].items.length, 3, "the pitch promises three lines he can use");
const quoted = [...(quiz.orderBump.pitch ?? "").matchAll(/“([^”]+)”/g)].map((m) => m[1]);
for (const q of quoted) assert.equal(pack.scripts.filter((s) => s.scenario.includes(q)).length, 1, `pitch quote “${q}” names one real script`);
assert.equal(skuFor(quiz, [quiz.unlock.id, quiz.orderBump.id]), "breakdown-scripts");

// One spelling system (US, like the other funnel quizzes and the searches: "mama's boy", "mom").
const all = JSON.stringify(quiz);
assert.doesNotMatch(all, /\bmum\b|\bMum\b|behaviour|colour|favourite|labour|organis|apologis|criticise|defence|labelled|\btowards\b/);
assert.doesNotMatch(all, /[–—]/, "no en or em dashes");

console.log("mamas-boy.test: ok");
