import assert from "node:assert/strict";
import { PRICE } from "../../lib/pricing";
import { scoreOf, receiptOf, breakdownOf, freeSampleOf, type Answers } from "../../lib/funnel/scoring";
import type { Counts, OptionKey } from "../../lib/funnel/types";
import { avoidantResult, PATTERN_MIN, LEAD_MIN } from "../../lib/funnel/quizzes/avoidant";
import { avoidantQuiz as quiz } from "./withPaid";

const LETTERS: OptionKey[] = ["A", "B", "C"];
const RESULT_IDS = ["avoidant", "low-investment", "mixed", "interested"];

/* ---------------------------------------------------------------- identity & SEO */

assert.equal(quiz.id, "is-he-avoidant", "quiz id kept so saved answers and URLs survive");
assert.equal(quiz.title, "Is He Avoidant or Just Not Interested?");
assert.equal(quiz.seo?.titleTag, "Is He Avoidant or Not Interested? Free Avoidant Quiz");
assert.match(quiz.seo?.metaDescription ?? "", /avoidant or not interested/i, "meta description carries the clicked wording");
assert.ok((quiz.seo?.metaDescription ?? "").length <= 170, "meta description fits a SERP snippet");
assert.match(quiz.introNote ?? "", /This reads the pattern in what you've seen\. It's not mind-reading and not a diagnosis\./);
assert.notEqual(quiz.scoring, "dominant", "dominant scoring would send everyone to results[0]: the results have no key");
assert.equal(quiz.related?.href, "/is-my-boyfriend-stupid", "related links to a live page (situationship isn't live yet)");
assert.ok(quiz.related?.title && quiz.related.cta, "related card has a title and a cta");

/* ---------------------------------------------------------------- questions */

assert.equal(quiz.questions.length, 12, "12 questions");
const ids = quiz.questions.map((q) => q.id);
assert.equal(new Set(ids).size, 12, "unique question ids");
const dimIds = new Set(quiz.dimensions.map((d) => d.id));
for (const q of quiz.questions) {
  assert.deepEqual(q.options.map((o) => o.key), LETTERS, `Q${q.id} has A/B/C in order`);
  assert.deepEqual(q.options.map((o) => o.points), [1, 1, 0], `Q${q.id}: points count flags only (A=1 B=1 C=0)`);
  assert.ok(dimIds.has(q.dimension), `Q${q.id} dimension exists`);
  assert.equal(new Set(q.options.map((o) => o.text)).size, 3, `Q${q.id} options are distinct`);
  // Options are shuffled per visitor, so length must not give the "steady" answer away.
  const lens = q.options.map((o) => o.text.length);
  assert.ok(Math.max(...lens) / Math.min(...lens) <= 1.35, `Q${q.id} options are similar in length (${lens.join("/")})`);
}
const avgLen = (k: OptionKey) => quiz.questions.reduce((s, q) => s + q.options.find((o) => o.key === k)!.text.length, 0) / 12;
for (const [x, y] of [["A", "C"], ["B", "C"], ["A", "B"]] as const)
  assert.ok(Math.abs(avgLen(x) - avgLen(y)) / avgLen(y) < 0.05, `${x} answers are not systematically longer or shorter than ${y}`);
assert.equal(quiz.dimensions.length, 4, "4 signals");
for (const d of quiz.dimensions) {
  const n = quiz.questions.filter((q) => q.dimension === d.id).length;
  assert.ok(n >= 3, `dimension ${d.id} has ${n} questions (need ≥3)`);
  assert.ok(d.name.length <= 28, `dimension name "${d.name}" is short enough for the analysing beat`);
  for (const k of LETTERS) assert.ok(d.verdicts[k], `dimension ${d.id} has a ${k} verdict`);
}
// The jealousy test is gone; Q12 asks what he has said out loud.
const allQuestionText = quiz.questions.flatMap((q) => [q.prompt, ...q.options.map((o) => o.text)]).join(" ");
assert.doesNotMatch(allQuestionText, /jealous|another guy|hit on you|unbothered/i, "no jealousy test in the questions");
const q12 = quiz.questions.find((q) => q.id === 12)!;
assert.equal(q12.prompt, "Has he ever said out loud what he wants?");
assert.equal(q12.options[0].text, "He said he wants to see where it goes, then got weird when it went somewhere.");
assert.equal(q12.options[1].text, "He literally said he's not looking for anything serious. You heard ‘yet’.");
assert.match(q12.options[2].text, /^He's been clear.*actions match/);
// The bump's headline moments appear in the quiz, so the pack reads as written for her.
for (const moment of [/hey stranger 👀/, /wyd/, /ruin it with labels/, /swamped/, /cancels/]) assert.match(allQuestionText, moment);

/* ---------------------------------------------------------------- receipts & milestones */

assert.deepEqual([...(quiz.tellPriority ?? [])].sort((a, b) => a - b), [...ids].sort((a, b) => a - b), "tellPriority lists every question once");
assert.equal(quiz.tellPriority?.[0], 12, "his own words are the most telling receipt");
for (const r of quiz.results) {
  assert.ok(r.receiptLetters?.length, `${r.id} has receipt letters`);
  for (const l of r.receiptLetters ?? []) assert.ok(LETTERS.includes(l), `${r.id} receipt letter ${l}`);
}
for (const n of Object.keys(quiz.milestones ?? {})) assert.ok(+n >= 1 && +n <= 12, `milestone ${n} is a real question`);

/* ---------------------------------------------------------------- resolver & edge cases */

assert.equal(PATTERN_MIN, 3);
assert.equal(LEAD_MIN, 3);
// Build answers with exactly a A's, b B's and c C's (in question order).
const answersOf = (a: number, b: number, c: number): Answers => {
  assert.equal(a + b + c, 12);
  const letters = [...Array(a).fill("A"), ...Array(b).fill("B"), ...Array(c).fill("C")] as OptionKey[];
  return Object.fromEntries(quiz.questions.map((q, i) => [q.id, letters[i]]));
};
const resultOf = (a: number, b: number, c: number) => scoreOf(quiz, answersOf(a, b, c));
const cases: [number, number, number, string, string][] = [
  // A, B, C, expected result, why
  [4, 0, 8, "avoidant", "the old bug: 4 pull-back + 8 steady was 'Breadcrumber'. Zero low-effort answers can't be low effort"],
  [3, 0, 9, "avoidant", "the old bug: 3 pull-back + 9 steady was 'Actually Interested'. Three is a pattern"],
  [0, 0, 12, "interested", "all steady"],
  [12, 0, 0, "avoidant", "all pull-back"],
  [0, 12, 0, "low-investment", "all low effort"],
  [6, 6, 0, "mixed", "both patterns, dead even"],
  [4, 4, 4, "mixed", "4-4-4 is the mixed result, never the harshest"],
  [0, 5, 7, "low-investment", "5 low-effort answers is a pattern, even with 7 steady"],
  [2, 0, 10, "interested", "2 pull-back answers is a bad week, not a pattern"],
  [2, 2, 8, "interested", "below the pattern line on both axes"],
  [0, 3, 9, "low-investment", "low-effort axis switches on at 3"],
  [0, 2, 10, "interested", "2 low-effort answers is not a pattern"],
  [3, 2, 7, "avoidant", "pull-back on, low-effort just below the line"],
  [2, 3, 7, "low-investment", "low-effort on, pull-back just below the line"],
  [2, 10, 0, "low-investment", "a couple of pull-backs don't make 10 low-effort answers 'mixed'"],
  [10, 2, 0, "avoidant", "a couple of low-effort answers don't make 10 pull-backs 'mixed'"],
  [3, 3, 6, "mixed", "both on at the threshold"],
  [5, 3, 4, "mixed", "both on, pull-back leads by 2: still mixed"],
  [6, 3, 3, "avoidant", "both on, pull-back leads by 3: avoidant"],
  [3, 5, 4, "mixed", "both on, low effort leads by 2: still mixed"],
  [3, 6, 3, "low-investment", "both on, low effort leads by 3: not interested"],
  [7, 5, 0, "mixed", "both strong and close"],
  [9, 3, 0, "avoidant", "pull-back dominates"],
  [3, 9, 0, "low-investment", "low effort dominates"],
];
for (const [a, b, c, id, why] of cases) {
  const s = resultOf(a, b, c);
  assert.equal(s.result.id, id, `${a}A/${b}B/${c}C → ${id}: ${why}`);
  assert.equal(avoidantResult({ A: a, B: b, C: c }), id, `avoidantResult agrees for ${a}A/${b}B/${c}C`);
  assert.equal(s.score, a + b, `${a}A/${b}B/${c}C: score counts flagged answers`);
  assert.equal(s.max, 12);
}
assert.notEqual(resultOf(4, 0, 8).result.id, "low-investment");
assert.notEqual(resultOf(3, 0, 9).result.id, "interested");
// Order of answers doesn't matter, only counts (the resolver ignores which questions they came from).
const shuffledAnswers: Answers = { 1: "C", 2: "A", 3: "C", 4: "C", 5: "A", 6: "C", 7: "C", 8: "A", 9: "C", 10: "A", 11: "C", 12: "C" };
assert.equal(scoreOf(quiz, shuffledAnswers).result.id, "avoidant");

// Score line and bar.
assert.equal(resultOf(4, 0, 8).scoreLine, "4/12 pull-back · 0/12 low-effort · 8/12 steady");
assert.equal(resultOf(5, 3, 4).scoreLine, "5/12 pull-back · 3/12 low-effort · 4/12 steady");
assert.equal(resultOf(0, 0, 12).bar, 0, "no flags, empty bar");
assert.equal(resultOf(12, 0, 0).bar, 1);
assert.equal(resultOf(0, 12, 0).bar, 1);
assert.equal(resultOf(4, 4, 4).bar, 8 / 12, "bar = share of flagged answers");

// Exhaustive: every split resolves to a real result, and the axes behave.
const rank = (id: string) => RESULT_IDS.indexOf(id);
for (let a = 0; a <= 12; a++)
  for (let b = 0; a + b <= 12; b++) {
    const c = 12 - a - b;
    const counts: Counts = { A: a, B: b, C: c };
    const id = avoidantResult(counts);
    assert.ok(rank(id) >= 0 && quiz.results.some((r) => r.id === id), `${a}/${b}/${c} resolves to a real result`);
    assert.equal(id === "interested", a < 3 && b < 3, `${a}/${b}/${c}: 'interested' exactly when neither pattern is present`);
    if (a === 0) assert.notEqual(id, "avoidant", `${a}/${b}/${c}: no pull-back answers, never avoidant`);
    if (b === 0) assert.notEqual(id, "low-investment", `${a}/${b}/${c}: no low-effort answers, never low-investment`);
    if (id === "mixed") assert.ok(a >= 3 && b >= 3 && Math.abs(a - b) <= 2, `${a}/${b}/${c}: mixed only when both are present and close`);
    if (c > 0) {
      const moreA = avoidantResult({ A: a + 1, B: b, C: c - 1 });
      const moreB = avoidantResult({ A: a, B: b + 1, C: c - 1 });
      assert.ok(id === "interested" || moreA !== "interested", `adding a pull-back answer never turns ${a}/${b}/${c} into 'interested'`);
      assert.ok(id === "interested" || moreB !== "interested", `adding a low-effort answer never turns ${a}/${b}/${c} into 'interested'`);
      assert.ok(id !== "avoidant" || moreA === "avoidant", `C→A keeps ${a}/${b}/${c} avoidant`);
      assert.ok(id === "low-investment" || moreA !== "low-investment", `C→A never makes ${a}/${b}/${c} low-investment`);
      assert.ok(id !== "low-investment" || moreB === "low-investment", `C→B keeps ${a}/${b}/${c} low-investment`);
      assert.ok(id === "avoidant" || moreB !== "avoidant", `C→B never makes ${a}/${b}/${c} avoidant`);
    }
  }

// Receipts: Q12 (his own words) comes first for every letter.
const q12text = (k: OptionKey) => q12.options.find((o) => o.key === k)!.text;
for (const [a, b, c, letter] of [[12, 0, 0, "A"], [0, 12, 0, "B"], [0, 0, 12, "C"]] as const) {
  const ans = answersOf(a, b, c);
  const rec = receiptOf(quiz, ans, scoreOf(quiz, ans).result);
  assert.equal(rec?.question.id, 12, `all-${letter} receipt is Q12`);
  assert.equal(rec?.text, q12text(letter));
}
// Avoidant receipt finds an A even when Q12 is steady.
const avoidantNoQ12 = answersOf(4, 0, 8); // A on Q1-Q4
assert.equal(receiptOf(quiz, avoidantNoQ12, scoreOf(quiz, avoidantNoQ12).result)?.question.id, 1);
// Mixed receipt prefers the effort (B) answer, falling back to A.
const mixedAns = answersOf(4, 4, 4); // A on Q1-4, B on Q5-8
const mixedRes = scoreOf(quiz, mixedAns).result;
assert.equal(mixedRes.id, "mixed");
assert.equal(receiptOf(quiz, mixedAns, mixedRes)?.question.id, 5, "mixed receipt: first B in tellPriority order");
// Free sample: the most flagged dimension normally, the cleanest for 'interested'.
const onlyStepback: Answers = Object.fromEntries(quiz.questions.map((q) => [q.id, q.dimension === "stepback" ? "A" : "C"]));
assert.equal(scoreOf(quiz, onlyStepback).result.id, "avoidant", "3 pull-back answers in one signal is a pattern");
assert.equal(freeSampleOf(breakdownOf(quiz, onlyStepback), scoreOf(quiz, onlyStepback).result)?.dimension.id, "stepback");
const allC = answersOf(0, 0, 12);
assert.equal(freeSampleOf(breakdownOf(quiz, allC), scoreOf(quiz, allC).result)?.counts.C, 3);

/* ---------------------------------------------------------------- results & playbooks */

assert.deepEqual(quiz.results.map((r) => r.id), RESULT_IDS);
assert.equal(quiz.results.find((r) => r.id === "avoidant")?.title, "Avoidant Pattern: The Intimacy Allergy");
assert.equal(quiz.results.find((r) => r.id === "low-investment")?.title, "Not That Into You");
assert.equal(quiz.results.find((r) => r.id === "mixed")?.title, "The Hot-and-Cold Minimalist");
assert.equal(quiz.results.find((r) => r.id === "interested")?.title, "Actually Interested");
assert.match(quiz.results.find((r) => r.id === "mixed")!.blurb, /whether it's fear or apathy, the effort you're getting is the same, so judge the effort/);
assert.match(quiz.results.find((r) => r.id === "avoidant")!.summary, /pulling back right after closeness and coming back when you step away/);
assert.match(quiz.results.find((r) => r.id === "low-investment")!.summary, /effort that never rose in the first place/);
for (const r of quiz.results) {
  assert.ok(r.title && r.label && r.blurb && r.summary && r.teaser && r.paywallHeadline && r.shareLine && r.receiptIntro, `${r.id} copy is complete`);
  const p = quiz.playbooks?.[r.id];
  assert.ok(p, `playbook for ${r.id}`);
  assert.equal(p.whatsHappening.length, 3, `${r.id}: 3 whatsHappening paragraphs`);
  assert.deepEqual(p.litmus.map((d) => d.day), [1, 2, 3, 4, 5, 6, 7], `${r.id}: 7 days`);
  for (const d of p.litmus) assert.ok(d.title && d.action && d.watch, `${r.id} day ${d.day} complete`);
  assert.ok(p.litmus.some((d) => /“[^”]{12,}”/.test(d.action)), `${r.id}: at least one word-for-word line`);
  assert.ok(p.stay.length >= 3 && p.walk.length >= 3, `${r.id}: 3+ stay and walk items`);
  assert.ok(p.closing && p.stayLabel && p.walkLabel && p.litmusName, `${r.id}: closing, labels and plan name`);
  // The unlock bullets promise these two in every result.
  const decoder = p.extras?.find((x) => /Mixed-Signals Decoder/.test(x.title));
  assert.equal(decoder?.items.length, 8, `${r.id}: the decoder has the promised 8 lines`);
  const checklist = p.extras?.find((x) => /Day-7 Stay-or-Walk Checklist/.test(x.title));
  assert.equal(checklist?.items.filter((i) => /^\d+\.$/.test(i.label ?? "")).length, 10, `${r.id}: 10 yes-or-no questions`);
  assert.ok(p.litmus[6].action.includes("Day-7 checklist"), `${r.id}: Day 7 points at the checklist`);
  // Plans reference only extras that are in this playbook.
  if (p.litmus.some((d) => /Effort Ledger/.test(d.action))) assert.ok(p.extras?.some((x) => /Effort Ledger/.test(x.title)), `${r.id}: ledger exists`);
  if (p.litmus.some((d) => /6-step check/.test(d.action))) assert.ok(p.extras?.some((x) => /6-Step Check/.test(x.title)), `${r.id}: 6-step check exists`);
  // The decoder bullet promises "what each one tells you, what it doesn't, and one calm reply" for every line.
  for (const it of decoder?.items ?? [])
    for (const part of ["Tells you:", "Doesn't tell you:", "Watch:", "Reply:"]) assert.ok(it.text.includes(part), `${r.id} decoder “${it.label}” has “${part}”`);
  // The 6th bullet promises one extra tool picked for the result, on top of the decoder and checklist.
  const tool = p.extras?.find((x) => /Effort Ledger|What Helps, What Backfires|Is It Him, or Is It My Anxiety/.test(x.title));
  assert.ok(tool && p.extras?.length === 3, `${r.id}: decoder + checklist + one result-specific tool`);
  // The paywall headline sits next to the buy button: keep it phone-sized.
  assert.ok((r.paywallHeadline ?? "").length <= 160, `${r.id}: paywall headline is ${(r.paywallHeadline ?? "").length} chars (≤160)`);
}
assert.equal(quiz.playbooks?.avoidant.extras?.[0].title, "With a Pull-Back Pattern: What Helps, What Backfires");
assert.match(quiz.playbooks?.["low-investment"].extras?.[0].title ?? "", /Effort Ledger/);
assert.match(quiz.playbooks?.mixed.extras?.[0].title ?? "", /Effort Ledger/);
assert.match(quiz.playbooks?.interested.extras?.[0].title ?? "", /Is It Him, or Is It My Anxiety/);
for (const b of quiz.unlock.bullets) assert.ok(b.length <= 200, `unlock bullet fits a phone screen (${b.length} chars): ${b.slice(0, 40)}…`);
assert.ok(quiz.unlock.bullets.some((b) => /one tool picked for your result/.test(b)), "bullet for the per-result tool");

// Receipts read cleanly: the engine wraps option text in “…” (receipt line, “You picked: …”), the blurb in “…”
// and the share-card line in “…”, so none of them may contain curly double quotes of their own.
for (const q of quiz.questions)
  for (const o of q.options) assert.doesNotMatch(o.text, /[“”"]/, `Q${q.id}${o.key} has no nested double quotes when quoted back`);
for (const r of quiz.results) {
  assert.doesNotMatch(r.blurb, /[“”"]/, `${r.id} blurb has no nested double quotes`);
  assert.doesNotMatch(r.shareLine ?? "", /[“”"]/, `${r.id} shareLine has no nested double quotes`);
}
// Q8 used to assume she always made the plans, which contradicted its steady answer.
assert.doesNotMatch(quiz.questions.find((q) => q.id === 8)!.prompt, /always/);
// One spelling system (US) across the quiz and its products.
assert.doesNotMatch(JSON.stringify(quiz), /criticis|spiralling|behaviour|colour|realis(e|ing)|apologis/);
assert.equal(Object.keys(quiz.playbooks ?? {}).length, quiz.results.length, "no orphan playbooks");
assert.equal(quiz.unlock.id, "avoidant-breakdown", "unlock id kept so existing purchases unlock");
assert.equal(quiz.unlock.name, "The Avoidant-or-Not Scorecard");
assert.equal(quiz.unlock.price, PRICE.tactical / 100, "price from lib/pricing.ts");
assert.ok(quiz.unlock.bullets.some((b) => /8 lines/.test(b)) && quiz.unlock.bullets.some((b) => /10 yes-or-no/.test(b)));
assert.ok(quiz.unlock.bullets.some((b) => /No games, no jealousy tricks/.test(b)));

/* ---------------------------------------------------------------- script pack & bump */

const pack = quiz.scriptPack!;
assert.equal(pack.scripts.length, 12, "exactly 12 scripts");
assert.equal(new Set(pack.scripts.map((s) => s.id)).size, 12, "unique script ids");
assert.equal(pack.rules.length, 4, "4 rules");
assert.ok(pack.intro && pack.firstLabel && pack.firmerLabel);
for (const s of pack.scripts) assert.ok(s.scenario && s.why && s.first && s.firmer && s.first !== s.firmer, `script ${s.id} has two tiers`);
for (const id of ["hey-stranger", "wyd", "labels", "cancel", "swamped"]) assert.ok(pack.scripts.some((s) => s.id === id), `required script ${id}`);
assert.deepEqual(pack.scripts.slice(0, 3).map((s) => s.id), ["hey-stranger", "wyd", "labels"], "strongest three first (checkout preview)");
assert.equal(quiz.orderBump.id, "no-chase-scripts", "bump id kept so existing purchases unlock");
assert.equal(quiz.orderBump.name, "The No-Chase Text Pack");
assert.equal(quiz.orderBump.price, PRICE.tacticalScripts / 100);
const pitch = quiz.orderBump.pitch ?? "";
assert.match(pitch, /\b12\b/);
const quoted = [...pitch.matchAll(/“([^”]+)”/g)].map((m) => m[1]);
assert.ok(quoted.length >= 3, "pitch names at least 3 scripts");
for (const q of quoted) {
  const hits = pack.scripts.filter((s) => s.scenario.includes(q));
  assert.equal(hits.length, 1, `pitch quote “${q}” names exactly one real script`);
}
assert.equal(new Set(quoted.map((q) => pack.scripts.find((s) => s.scenario.includes(q))!.id)).size, quoted.length, "each quote is a different script");
// The pitch also names two scripts without quotes: the last-minute cancel and the clean exit.
assert.match(pitch, /last-minute cancel/);
assert.match(pack.scripts.find((s) => s.id === "cancel")!.scenario, /cancels last minute/);
assert.match(pitch, /clean exit/);
assert.match(pack.scripts.find((s) => s.id === "exit")!.scenario, /You're done/);
// The checkout preview shows scripts 1-3 right under the pitch, so the pitch adds at least two OTHER scripts.
const previewIds = pack.scripts.slice(0, 3).map((s) => s.id);
const pitchIds = quoted.map((q) => pack.scripts.find((s) => s.scenario.includes(q))!.id);
assert.ok(pitchIds.filter((id) => !previewIds.includes(id)).length >= 2, "pitch names scripts beyond the preview");
// Bump bullets only name scripts that exist.
for (const b of quiz.orderBump.bullets)
  for (const m of b.matchAll(/“([^”]+)”/g)) assert.ok(pack.scripts.some((s) => s.scenario.includes(m[1])), `bump bullet quote “${m[1]}” is a real script`);
// The checkout sample (script 1's first reply) is shown in full: it must stand alone and answer his exact line.
assert.match(pack.scripts[0].first, /stranger/);
assert.ok(pack.scripts[0].first.length <= 160, "checkout sample is short enough to read in the modal");

/* ---------------------------------------------------------------- share, FAQ & trust */

const tpl = quiz.shareText ?? "";
assert.match(tpl, /\{title\}/);
assert.match(tpl, /\{url\}/);
const faqText = (quiz.faq ?? []).map((f) => f.q).join(" | ");
for (const re of [/avoidant or just not interested|how can you tell/i, /come back/i, /anxious/i, /labels/i]) assert.match(faqText, re);

// No clinical labels, fake urgency, invented proof, price anchors or promises about what HE will do.
const everything = JSON.stringify(quiz);
assert.doesNotMatch(everything, /narcissis|disorder|enmesh|sociopath|psychopath|toxic|dismissive-avoidant/i, "no clinical labels");
assert.doesNotMatch(everything, /today only|limited time|hurry|price goes up|ends in|was \$|worth \$|\d+% of (women|people)|people (bought|took)/i, "no urgency, anchors or invented proof");
assert.doesNotMatch(everything, /make(s)? him (step up|commit|chase|come back|stay)|he'll (step up|commit|chase|change)|step up or step out|by next sunday|ends the guessing/i, "promises what she'll see, not what he'll do");
// No games in any plan or script: nothing that tells her to provoke, fake or test him.
const instructions = [
  ...Object.values(quiz.playbooks ?? {}).flatMap((p) => p.litmus.map((d) => d.action)),
  ...pack.scripts.flatMap((s) => [s.first, s.firmer]),
].join(" ");
assert.doesNotMatch(instructions, /jealous|other guy|pretend|ignore him|test him|make him wonder/i, "no games in plans or scripts");

console.log("avoidant.test: ok");
