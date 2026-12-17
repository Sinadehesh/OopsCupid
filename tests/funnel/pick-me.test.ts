import assert from "node:assert/strict";
import { PRICE } from "../../lib/pricing";
import { scoreOf, receiptOf, breakdownOf, freeSampleOf, type Answers } from "../../lib/funnel/scoring";
import type { OptionKey } from "../../lib/funnel/types";
import { pickMeResult } from "../../lib/funnel/quizzes/pick-me";
import { pickMeQuiz as quiz } from "./withPaid";

const LETTERS: OptionKey[] = ["A", "B", "C"];

/* ---------------------------------------------------------------- identity & SEO */

assert.equal(quiz.id, "is-my-friend-a-pick-me");
assert.equal(quiz.title, "Is My Friend a Pick Me? The Pick-Me Girl Test");
assert.equal(quiz.seo?.titleTag, "Pick Me Girl Test: Is My Friend a Pick-Me? Free Quiz");
assert.match(quiz.introNote ?? "", /Liking sports, burgers or having guy friends doesn't count here\. We only score how she treats other women, including you\./);
assert.match(quiz.introNote ?? "", /nothing is ever sent to her/i);
assert.equal(quiz.related?.href, "/are-you-the-therapist-friend");
assert.equal(quiz.related?.title, "Am I the Therapist Friend?");
assert.ok(quiz.related?.cta, "related card has a cta");

/* ---------------------------------------------------------------- questions */

assert.equal(quiz.questions.length, 12, "12 questions");
const ids = quiz.questions.map((q) => q.id);
assert.equal(new Set(ids).size, 12, "unique question ids");
const dimIds = new Set(quiz.dimensions.map((d) => d.id));
for (const q of quiz.questions) {
  assert.deepEqual(q.options.map((o) => o.key), LETTERS, `Q${q.id} has A/B/C in order`);
  assert.deepEqual(q.options.map((o) => o.points), [3, 1, 0], `Q${q.id} scores A=3 B=1 C=0`);
  assert.ok(dimIds.has(q.dimension), `Q${q.id} dimension exists`);
  assert.equal(new Set(q.options.map((o) => o.text)).size, 3, `Q${q.id} options are distinct`);
  // Options are shuffled per visitor, so length must not give the "good" answer away.
  const lens = q.options.map((o) => o.text.length);
  assert.ok(Math.max(...lens) / Math.min(...lens) <= 1.35, `Q${q.id} options are similar in length (${lens.join("/")})`);
}
const avgLen = (k: OptionKey) => quiz.questions.reduce((s, q) => s + q.options.find((o) => o.key === k)!.text.length, 0) / 12;
assert.ok(Math.abs(avgLen("C") - avgLen("A")) / avgLen("A") < 0.1, "the girl's-girl answer is not systematically shorter or longer");
for (const d of quiz.dimensions) {
  const n = quiz.questions.filter((q) => q.dimension === d.id).length;
  assert.ok(n >= 3, `dimension ${d.id} has ${n} questions (need ≥3)`);
  assert.ok(d.name.length <= 28, `dimension name "${d.name}" is short enough for the analysing beat`);
  for (const k of LETTERS) assert.ok(d.verdicts[k], `dimension ${d.id} has a ${k} verdict`);
}
assert.equal(quiz.dimensions.length, 4);
// The fairness rewrite: no food/hobby questions; the two put-down questions are in.
const prompts = quiz.questions.map((q) => q.prompt).join(" ");
assert.doesNotMatch(prompts, /burger|salad|girly|astrology|reality TV/i, "no hobby or food questions");
assert.ok(quiz.questions.some((q) => /good news/i.test(q.prompt)), "has the good-news question");
assert.ok(quiz.questions.some((q) => /boyfriend tells a joke/i.test(q.prompt)), "has the boyfriend-joke question");

/* ---------------------------------------------------------------- receipts & milestones */

assert.deepEqual([...(quiz.tellPriority ?? [])].sort((a, b) => a - b), [...ids].sort((a, b) => a - b), "tellPriority lists every question once");
for (const r of quiz.results) for (const l of r.receiptLetters ?? []) assert.ok(LETTERS.includes(l), `${r.id} receipt letter ${l}`);
for (const n of Object.keys(quiz.milestones ?? {})) assert.ok(+n >= 1 && +n <= 12, `milestone ${n} is a real question`);

/* ---------------------------------------------------------------- resolver & bands */

// Build answers with exactly a A's, b B's and c C's (in question order).
const answersOf = (a: number, b: number, c: number): Answers => {
  assert.equal(a + b + c, 12);
  const letters = [...Array(a).fill("A"), ...Array(b).fill("B"), ...Array(c).fill("C")] as OptionKey[];
  return Object.fromEntries(quiz.questions.map((q, i) => [q.id, letters[i]]));
};
const resultOf = (a: number, b: number, c: number) => scoreOf(quiz, answersOf(a, b, c));
const cases: [number, number, number, number, string, string][] = [
  // A, B, C, expected points, expected result, why
  [0, 0, 12, 0, "girls-girl", "0 points: all clean"],
  [1, 0, 11, 3, "girls-girl", "one slip is still a girl's girl"],
  [1, 4, 7, 7, "girls-girl", "highest score that can still be Certified Girl's Girl (1 A, 7 C)"],
  [2, 0, 10, 6, "validation-seeker", "guard: 2 put-downs can't be 'Certified Girl's Girl', even at 6 points"],
  [0, 6, 6, 6, "validation-seeker", "guard: half the answers spotlight-seeking isn't 'certified'"],
  [0, 10, 2, 10, "validation-seeker", "10 points (band edge) with 10 spotlight answers is mixed, not girl's girl"],
  [3, 1, 8, 10, "validation-seeker", "10 points with 3 put-downs is mixed, not girl's girl"],
  [1, 8, 3, 11, "validation-seeker", "11 points: mixed band starts"],
  [0, 12, 0, 12, "validation-seeker", "all B is mixed"],
  [4, 4, 4, 16, "validation-seeker", "4-4-4 is the mixed result"],
  [6, 0, 6, 18, "validation-seeker", "half put-downs, half clean: mixed"],
  [6, 5, 1, 23, "validation-seeker", "23 points (band edge) with 6 A's is still mixed"],
  [7, 0, 5, 21, "pick-me", "guard: 7 of 12 put-downs is a majority pattern, even at 21 points"],
  [7, 2, 3, 23, "pick-me", "23 points with 7 A's is pick-me via the majority guard"],
  [6, 6, 0, 24, "pick-me", "24 points: pick-me band starts"],
  [8, 0, 4, 24, "pick-me", "24 points via 8 A's"],
  [12, 0, 0, 36, "pick-me", "36 points: all A"],
];
for (const [a, b, c, points, id, why] of cases) {
  const s = resultOf(a, b, c);
  assert.equal(s.score, points, `${a}A/${b}B/${c}C scores ${points}`);
  assert.equal(s.result.id, id, why);
  assert.equal(pickMeResult({ A: a, B: b, C: c }), id, `pickMeResult agrees: ${why}`);
}
assert.equal(resultOf(12, 0, 0).max, 36);
assert.equal(resultOf(5, 4, 3).scoreLine, "5 pick-me · 4 spotlight · 3 girl's-girl answers");
assert.equal(resultOf(12, 0, 0).bar, 1);
assert.equal(resultOf(0, 0, 12).bar, 0);
// Exhaustive: every A/B/C split resolves to an existing result, and more A's never gives a milder result.
const rank: Record<string, number> = { "girls-girl": 0, "validation-seeker": 1, "pick-me": 2 };
for (let a = 0; a <= 12; a++)
  for (let b = 0; a + b <= 12; b++) {
    const c = 12 - a - b;
    const id = pickMeResult({ A: a, B: b, C: c });
    assert.ok(quiz.results.some((r) => r.id === id), `${a}/${b}/${c} resolves to a real result`);
    if (c > 0) assert.ok(rank[pickMeResult({ A: a + 1, B: b, C: c - 1 })] >= rank[id], `C→A never softens the verdict (${a}/${b}/${c})`);
    if (b > 0) assert.ok(rank[pickMeResult({ A: a + 1, B: b - 1, C: c })] >= rank[id], `B→A never softens the verdict (${a}/${b}/${c})`);
    if (c > 0) assert.ok(rank[pickMeResult({ A: a, B: b + 1, C: c - 1 })] >= rank[id], `C→B never softens the verdict (${a}/${b}/${c})`);
  }

// Receipts: the boyfriend moment (Q5) is the most telling A; a girl's girl gets a C receipt.
const pm = answersOf(12, 0, 0);
assert.equal(receiptOf(quiz, pm, scoreOf(quiz, pm).result)?.question.id, 5);
const gg = answersOf(0, 0, 12);
const ggResult = scoreOf(quiz, gg).result;
assert.equal(receiptOf(quiz, gg, ggResult)?.text, quiz.questions.find((q) => q.id === 5)!.options[2].text);
// Mixed result falls back to a B receipt when there is no A.
const allB = answersOf(0, 12, 0);
assert.equal(receiptOf(quiz, allB, scoreOf(quiz, allB).result)?.question.id, 5);
// Free sample: most-flagged dimension normally, cleanest for a girl's girl.
const onlyLoyaltyFlagged: Answers = Object.fromEntries(quiz.questions.map((q) => [q.id, q.dimension === "loyalty" ? "A" : "C"]));
assert.equal(freeSampleOf(breakdownOf(quiz, onlyLoyaltyFlagged), scoreOf(quiz, onlyLoyaltyFlagged).result)?.dimension.id, "loyalty");
assert.equal(freeSampleOf(breakdownOf(quiz, gg), ggResult)?.counts.C, 3);

/* ---------------------------------------------------------------- results & playbooks */

assert.deepEqual(quiz.results.map((r) => r.id), ["pick-me", "validation-seeker", "girls-girl"]);
for (const r of quiz.results) {
  assert.ok(r.title && r.label && r.blurb && r.summary && r.teaser && r.paywallHeadline && r.shareLine, `${r.id} copy is complete`);
  const p = quiz.playbooks?.[r.id];
  assert.ok(p, `playbook for ${r.id}`);
  assert.equal(p.whatsHappening.length, 3, `${r.id}: 3 whatsHappening paragraphs`);
  assert.deepEqual(p.litmus.map((d) => d.day), [1, 2, 3, 4, 5, 6, 7], `${r.id}: 7 days`);
  for (const d of p.litmus) assert.ok(d.title && d.action && d.watch, `${r.id} day ${d.day} complete`);
  assert.ok(p.litmus.some((d) => /“[^”]{12,}”/.test(d.action)), `${r.id}: at least one word-for-word line`);
  assert.ok(p.stay.length >= 3 && p.walk.length >= 3, `${r.id}: 3+ stay and walk items`);
  assert.ok(p.closing && p.stayLabel && p.walkLabel, `${r.id}: closing and labels`);
  assert.ok((p.extras?.length ?? 0) >= 1, `${r.id}: extras`);
  // The unlock bullets promise these two in every result.
  const circle = p.extras?.find((x) => /Inner Circle/.test(x.title));
  assert.ok(circle, `${r.id}: inner circle checklist`);
  for (const tier of ["Inner circle", "Fun-at-parties", "Slow fade"]) assert.ok(circle.items.some((i) => i.label?.includes(tier)), `${r.id}: ${tier} tier`);
  const decoder = p.extras?.find((x) => /Line Decoder/.test(x.title));
  assert.equal(decoder?.items.length, 8, `${r.id}: the Line Decoder has the promised 8 lines`);
}
assert.equal(Object.keys(quiz.playbooks ?? {}).length, quiz.results.length, "no orphan playbooks");
assert.ok(quiz.unlock.bullets.some((b) => /8 classic lines/.test(b)));
assert.equal(quiz.unlock.name, "The Frenemy Decoder");
assert.equal(quiz.unlock.price, PRICE.tactical / 100, "price from lib/pricing.ts");

/* ---------------------------------------------------------------- script pack & bump */

const pack = quiz.scriptPack!;
assert.equal(pack.scripts.length, 12, "exactly 12 scripts");
assert.equal(new Set(pack.scripts.map((s) => s.id)).size, 12, "unique script ids");
assert.equal(pack.rules.length, 4, "4 rules");
assert.ok(pack.intro && pack.firstLabel && pack.firmerLabel);
for (const s of pack.scripts) assert.ok(s.scenario && s.why && s.first && s.firmer && s.first !== s.firmer, `script ${s.id} has two tiers`);
for (const id of ["good-news", "boyfriend", "jealous", "group-chat", "ditched"]) assert.ok(pack.scripts.some((s) => s.id === id), `required script ${id}`);
assert.deepEqual(pack.scripts.slice(0, 3).map((s) => s.id), ["good-news", "boyfriend", "ditched"], "strongest three first (checkout preview)");
assert.equal(quiz.orderBump.name, "The Classy Clapback Pack");
assert.equal(quiz.orderBump.price, PRICE.tacticalScripts / 100);
const quoted = [...(quiz.orderBump.pitch ?? "").matchAll(/“([^”]+)”/g)].map((m) => m[1]);
assert.ok(quoted.length >= 2, "pitch names real scripts");
for (const q of quoted) assert.ok(pack.scripts.some((s) => s.scenario === q), `pitch quotes a real script: “${q}”`);
assert.match(quiz.orderBump.pitch ?? "", /\b12\b/);

/* ---------------------------------------------------------------- share & trust */

assert.equal(quiz.shareMode, "about-friend");
const tpl = quiz.shareText ?? "";
assert.match(tpl, /\{title\}/);
assert.match(tpl, /\{url\}/);
assert.doesNotMatch(tpl, /\{score\}|\{shareLine\}|\{label\}/, "share text names only the result");
const allOptionText = quiz.questions.flatMap((q) => q.options.map((o) => o.text));
for (const r of quiz.results) for (const t of allOptionText) assert.ok(!(r.shareLine ?? "").includes(t), `${r.id} share line quotes none of her answers`);

const faqText = (quiz.faq ?? []).map((f) => f.q).join(" | ");
for (const re of [/what is a pick me girl/i, /sports|guy friends/i, /my friend is a pick me/i, /jealous/i]) assert.match(faqText, re);

// No clinical labels, fake urgency, invented proof or price anchors anywhere in the copy.
const everything = JSON.stringify(quiz);
assert.doesNotMatch(everything, /narcissis|disorder|enmesh|sociopath|psychopath|toxic/i, "no clinical labels");
assert.doesNotMatch(everything, /today only|limited time|hurry|price goes up|ends in|was \$|worth \$|instantly unlock|\d+% of (women|people)/i, "no urgency or anchors");
assert.doesNotMatch(everything, /make her (stop|change)|she'll (stop|change)|she will (stop|change)/i, "promises what you'll see, not what she'll do");

/* ---------------------------------------------------------------- copy QA (review fixes) */

// Receipts and the scorecard wrap her answer in “…”: an option must never carry its own double quotes,
// or she sees “you picked ““Omg…”””. Speech inside an option uses ‘…’.
for (const q of quiz.questions)
  for (const o of q.options) {
    assert.doesNotMatch(o.text, /[“”"]/, `Q${q.id}${o.key} has no double quotes (receipt reads cleanly)`);
    assert.equal(`you picked “${o.text}”`.match(/[“”]/g)?.length, 2, `Q${q.id}${o.key} receipt has one pair of quotes`);
  }
// Options are shuffled on screen, so the letters mean nothing to her: copy never refers to them.
assert.doesNotMatch(everything, /\bthe [ABC] answer|\b[ABC] answers\b|mostly-[ABC]\b/, "copy never mentions option letters");
// Verdicts can be shown on a 1-1-1 tie or beside one flagged answer, so they never claim "every time".
for (const d of quiz.dimensions) for (const k of LETTERS) assert.doesNotMatch(d.verdicts[k], /every time|\balways\b|\bnever\b/i, `${d.id} ${k} verdict doesn't overclaim`);

// Every quoted line the unlock bullets promise is really in the decoder, for every result.
const promisedLines = quiz.unlock.bullets.flatMap((b) => [...b.matchAll(/“([^”]+)”/g)].map((m) => m[1].toLowerCase().replace(/[.!?]$/, "")));
assert.ok(promisedLines.length >= 2, "bullets quote real lines");
for (const r of quiz.results) {
  const decoderLabels = (quiz.playbooks?.[r.id].extras ?? []).flatMap((x) => x.items.map((i) => (i.label ?? "").toLowerCase()));
  for (const line of promisedLines) assert.ok(decoderLabels.some((l) => l.includes(line)), `${r.id}: decoder has the promised line “${line}”`);
}
// The bump's promised extras exist with the promised counts.
const packExtra = (re: RegExp) => pack.extras?.find((x) => re.test(x.title));
assert.equal(packExtra(/4-Question Check/)?.items.length, 4, "the 4-question check has 4 questions");
assert.equal(packExtra(/Pushes Back/)?.items.length, 5, "5 calm replies for pushback");
assert.ok(packExtra(/Pushes Back/)?.items.some((i) => /just a joke/i.test(i.label ?? "")), "pushback covers “it was just a joke”");

// Scripts are copy-ready: the Copy button copies the whole line, so no stage directions or wrapping quotes.
for (const s of pack.scripts)
  for (const line of [s.first, s.firmer]) {
    assert.doesNotMatch(line, /^(Later|Privately|One-on-one|Quietly|Take it out|\(|“)/, `script ${s.id} line is copy-ready: ${line.slice(0, 30)}`);
    assert.doesNotMatch(line, /\b(Jake|Sam)\b/, `script ${s.id} has no example names to swap out`);
  }
// The paid unlock and the bump don't sell the same line twice.
const scriptLines = new Set(pack.scripts.flatMap((s) => [s.first, s.firmer]));
for (const r of quiz.results)
  for (const x of quiz.playbooks?.[r.id].extras ?? [])
    for (const i of x.items) for (const said of i.text.match(/“[^”]+”/g) ?? []) assert.ok(!scriptLines.has(said.slice(1, -1)), `${r.id} “${x.title}” doesn't duplicate a script line`);
// The pack has a group-chat script, so its intro and rules can't ban the group chat outright.
assert.doesNotMatch(pack.rules.join(" ") + pack.intro, /never in the group chat|involve the group chat/i, "rules don't contradict the group-chat script");
// No covert tests or games in any plan or script.
assert.doesNotMatch(JSON.stringify(quiz.playbooks) + JSON.stringify(pack), /make (him|her) jealous|play hard to get|test (her|him) by|see if she notices/i, "no games or covert tests");

console.log("pick-me.test: ok");
