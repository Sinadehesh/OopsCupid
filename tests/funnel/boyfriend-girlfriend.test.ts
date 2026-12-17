import assert from "node:assert/strict";
import { PRICE } from "../../lib/pricing";
import { breakdownOf, freeSampleOf, receiptOf, scoreOf } from "../../lib/funnel/scoring";
import type { Counts, OptionKey, QuizDefinition } from "../../lib/funnel/types";
import { resolveCanOrWont } from "../../lib/funnel/quizzes/boyfriend-dumb";
import { boyfriendDumbQuiz, girlfriendDumbQuiz } from "./withPaid";
import { CAN_OR_WONT_RESULT_IDS } from "../../lib/funnel/quizzes/can-or-wont-products";

// Both Can't-or-Won't editions: structure, the result rule, receipts, products and copy guardrails.

const LETTERS: OptionKey[] = ["A", "B", "C"];
const quizzes: QuizDefinition[] = [boyfriendDumbQuiz, girlfriendDumbQuiz];

/** Answers with the given counts, filled in question order (A's first, then B's, then C's). */
function answersFor(quiz: QuizDefinition, a: number, b: number, c: number) {
  assert.equal(a + b + c, quiz.questions.length, `counts must add up to ${quiz.questions.length}`);
  const letters = [...Array(a).fill("A"), ...Array(b).fill("B"), ...Array(c).fill("C")] as OptionKey[];
  return Object.fromEntries(quiz.questions.map((q, i) => [q.id, letters[i]])) as Record<number, OptionKey>;
}
const resultOf = (quiz: QuizDefinition, a: number, b: number, c: number) => scoreOf(quiz, answersFor(quiz, a, b, c)).result.id;

/** Every string anywhere in a value (functions are skipped). */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

for (const quiz of quizzes) {
  const tag = quiz.id;

  /* ---------------------------------------------------------------- structure */

  assert.equal(quiz.questions.length, 12, `${tag}: 12 questions`);
  const ids = quiz.questions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, `${tag}: unique question ids`);
  for (const q of quiz.questions) {
    assert.deepEqual(q.options.map((o) => o.key), LETTERS, `${tag} Q${q.id}: exactly A, B, C`);
    assert.ok(q.options.every((o) => o.text.trim().length > 20), `${tag} Q${q.id}: every option stands alone`);
    assert.ok(quiz.dimensions.some((d) => d.id === q.dimension), `${tag} Q${q.id}: dimension "${q.dimension}" exists`);
    const lengths = q.options.map((o) => o.text.length);
    assert.ok(Math.max(...lengths) / Math.min(...lengths) <= 1.3, `${tag} Q${q.id}: options similar in length (not gameable)`);
  }
  // Across the quiz, no letter is reliably the longest or shortest option.
  const avg = (k: OptionKey) => quiz.questions.reduce((s, q) => s + q.options.find((o) => o.key === k)!.text.length, 0) / 12;
  assert.ok(Math.max(...LETTERS.map(avg)) - Math.min(...LETTERS.map(avg)) < 4, `${tag}: average option length within 4 chars per letter`);
  for (const d of quiz.dimensions) {
    assert.ok(quiz.questions.filter((q) => q.dimension === d.id).length >= 3, `${tag}: dimension ${d.id} has at least 3 questions`);
    assert.ok(d.name.length <= 28, `${tag}: dimension name "${d.name}" is short enough for the analysing beat`);
    for (const k of LETTERS) assert.ok(d.verdicts[k].length > 30, `${tag}: ${d.id} verdict ${k} written`);
  }
  for (const n of Object.keys(quiz.milestones ?? {})) assert.ok(ids.includes(Number(n)), `${tag}: milestone ${n} sits above a real question`);

  /* ---------------------------------------------------------------- results, receipts, playbooks */

  assert.deepEqual(quiz.results.map((r) => r.id).sort(), [...CAN_OR_WONT_RESULT_IDS].sort(), `${tag}: the 4 shared result ids`);
  for (const r of quiz.results) {
    assert.ok(r.paywallHeadline && r.shareLine && r.receiptIntro, `${tag}: ${r.id} has paywall headline, share line and receipt intro`);
    assert.ok(r.receiptLetters?.length, `${tag}: ${r.id} has receipt letters`);
    for (const k of r.receiptLetters!) assert.ok(LETTERS.includes(k), `${tag}: ${r.id} receipt letter ${k} is valid`);
    const pb = quiz.playbooks?.[r.id];
    assert.ok(pb, `${tag}: result ${r.id} has a playbook`);
    assert.equal(pb.whatsHappening.length, 3, `${tag}: ${r.id} has 3 whatsHappening paragraphs`);
    assert.equal(pb.litmusName, "The 7-Day Can't-or-Won't Week", `${tag}: ${r.id} plan name`);
    assert.deepEqual(pb.litmus.map((d) => d.day), [1, 2, 3, 4, 5, 6, 7], `${tag}: ${r.id} plan has days 1-7`);
    for (const d of pb.litmus) assert.ok(d.title && d.action.length > 20 && d.watch.length > 20, `${tag}: ${r.id} day ${d.day} has an action and a watch`);
    assert.match(pb.litmus[2].action, /say: “[^”]{60,}”/i, `${tag}: ${r.id} Day 3 has a word-for-word line`);
    assert.ok(pb.stay.length >= 3 && pb.walk.length >= 3, `${tag}: ${r.id} has 3+ stay and 3+ walk items`);
    assert.ok(pb.closing.length > 20, `${tag}: ${r.id} has a closing line`);
    const decoder = pb.extras?.find((x) => /reaction means$/.test(x.title));
    assert.ok(decoder, `${tag}: ${r.id} has the "What their reaction means" decoder`);
    assert.equal(decoder.items.length, 8, `${tag}: ${r.id} decoder has the 8 items the paywall promises`);
    const jobs = pb.extras?.find((x) => x.title === "8 good first jobs to hand back");
    assert.equal(jobs?.items.length, 8, `${tag}: ${r.id} has the 8 jobs the paywall promises`);
  }
  const order = quiz.tellPriority ?? [];
  assert.equal(new Set(order).size, order.length, `${tag}: tellPriority has no duplicates`);
  for (const id of order) assert.ok(ids.includes(id), `${tag}: tellPriority id ${id} exists`);
  assert.equal(order.length, 12, `${tag}: tellPriority covers every question`);
  const impact = quiz.questions.find((q) => q.options.some((o) => o.text.includes("If you don't like how I do it, do it yourself")));
  assert.equal(order[0], impact?.id, `${tag}: the impact question is first in tellPriority`);
  assert.equal(quiz.questions.filter((q) => /cost you/.test(q.prompt)).length, 1, `${tag}: exactly one reaction-to-impact question`);

  /* ---------------------------------------------------------------- products */

  assert.equal(quiz.unlock.price, PRICE.tactical / 100, `${tag}: unlock price from lib/pricing.ts`);
  assert.equal(quiz.orderBump.price, PRICE.tacticalScripts / 100, `${tag}: bump price from lib/pricing.ts`);
  assert.match(quiz.unlock.name, /^(His|Her) Can't-or-Won't Scorecard$/, `${tag}: unlock name`);
  assert.equal(quiz.orderBump.name, "The “You're Just Better at It” Comeback Pack", `${tag}: bump name`);
  assert.ok(quiz.unlock.bullets.some((b) => b.includes("8 reactions")), `${tag}: decoder count stated`);
  assert.ok(quiz.unlock.bullets.some((b) => b.includes("8 good first jobs")), `${tag}: jobs count stated`);
  const pack = quiz.scriptPack!;
  assert.equal(pack.scripts.length, 12, `${tag}: 12 scripts`);
  assert.equal(new Set(pack.scripts.map((s) => s.id)).size, 12, `${tag}: unique script ids`);
  assert.equal(pack.rules.length, 4, `${tag}: 4 rules`);
  assert.ok(pack.intro.length > 40, `${tag}: script pack intro`);
  for (const s of pack.scripts) assert.ok(s.first && s.firmer && s.why && s.scenario, `${tag}: script ${s.id} has both tiers`);
  assert.ok(pack.extras?.some((x) => x.title === "The Who-Does-What List" && x.items.some((i) => /thinking jobs/i.test(i.label ?? ""))), `${tag}: Who-Does-What list with thinking jobs`);
  // Every line quoted in the bump pitch must be a real script in the pack.
  const quoted = [...(quiz.orderBump.pitch ?? "").matchAll(/“([^”]+)”/g)].map((m) => m[1].replace(/[\s,.…!?]+$/, "").toLowerCase());
  assert.ok(quoted.length >= 2, `${tag}: pitch quotes real lines`);
  for (const line of quoted) {
    assert.ok(pack.scripts.some((s) => s.scenario.toLowerCase().includes(line)), `${tag}: pitch line “${line}” exists in the pack`);
  }
  // The checkout previews the first 3 scenarios: they must be the 3 signature lines.
  assert.deepEqual(pack.scripts.slice(0, 3).map((s) => s.id), ["better-at-it", "tell-me-what-to-do", "do-it-yourself"], `${tag}: strongest 3 first`);

  /* ---------------------------------------------------------------- resolver edge cases (through scoreOf) */

  const cases: [number, number, number, string, string][] = [
    [4, 4, 4, "selective", "3-way tie goes to the mixed result"],
    [12, 0, 0, "weaponized", "all A"],
    [0, 12, 0, "golden-retriever", "all B"],
    [0, 0, 12, "competent", "all C"],
    [6, 5, 1, "selective", "close A/B split"],
    [7, 4, 1, "selective", "A under double B is still close"],
    [8, 4, 0, "weaponized", "A at double B"],
    [7, 3, 2, "weaponized", "clear A"],
    [0, 8, 4, "golden-retriever", "8B/4C"],
    [3, 6, 3, "golden-retriever", "B at double A"],
    [3, 5, 4, "selective", "B under double A"],
    [6, 6, 0, "selective", "A=B tie"],
    [6, 0, 6, "selective", "A=C tie never goes to weaponized"],
    [5, 2, 5, "selective", "A=C tie with some B"],
    [0, 6, 6, "golden-retriever", "B=C tie goes to the milder flag result"],
    [2, 5, 5, "golden-retriever", "B=C tie with some A"],
    [3, 3, 6, "competent", "C at 6 and strictly top"],
    [3, 0, 9, "competent", "a keeper can have up to 3 won't answers"],
    [1, 5, 6, "competent", "C at 6 beats 5 can't"],
    [5, 1, 6, "selective", "C at 6 but 5 won't: not a keeper"],
    [4, 2, 6, "selective", "C at 6 but 4 won't: not a keeper"],
    [4, 0, 8, "selective", "C majority but 4 won't: capable, still selective"],
    [5, 0, 7, "selective", "C majority but 5 won't"],
    [4, 3, 5, "selective", "C leads with only 5: not a keeper"],
    [7, 0, 5, "weaponized", "A beats C with no B"],
    [6, 1, 5, "weaponized", "A single top letter and at least double B"],
  ];
  for (const [a, b, c, want, why] of cases) assert.equal(resultOf(quiz, a, b, c), want, `${tag} ${a}A/${b}B/${c}C → ${want} (${why})`);

  /* ---------------------------------------------------------------- scoring line, receipts, free sample */

  const s = scoreOf(quiz, answersFor(quiz, 7, 3, 2));
  assert.equal(s.scoreLine, "7 won't · 3 can't · 2 did it", `${tag}: honest score line`);
  assert.ok(Math.abs(s.bar - 7 / 12) < 1e-9, `${tag}: bar is the "won't" share`);
  assert.ok(!/\d+\s*\/\s*100|%/.test(s.scoreLine), `${tag}: no 0-100 index`);

  // Receipt: Q7 (impact) wins over every other A answer.
  const allA = answersFor(quiz, 12, 0, 0);
  const weaponized = quiz.results.find((r) => r.id === "weaponized")!;
  assert.equal(receiptOf(quiz, allA, weaponized)?.question.id, order[0], `${tag}: receipt quotes the impact question first`);
  assert.match(receiptOf(quiz, allA, weaponized)!.text, /do it yourself/, `${tag}: receipt quotes her exact option`);
  // Selective quotes a "won't" (A) answer first.
  const mixedAnswers = answersFor(quiz, 4, 4, 4);
  const mixed = scoreOf(quiz, mixedAnswers);
  assert.equal(mixed.result.id, "selective");
  const mixedReceipt = receiptOf(quiz, mixedAnswers, mixed.result);
  assert.equal(mixedReceipt && mixedAnswers[mixedReceipt.question.id], "A", `${tag}: selective receipt quotes a "won't" answer`);
  // Golden retriever quotes a B answer.
  const goldenAnswers = answersFor(quiz, 0, 8, 4);
  const golden = scoreOf(quiz, goldenAnswers);
  const goldenReceipt = receiptOf(quiz, goldenAnswers, golden.result);
  assert.equal(goldenReceipt && goldenAnswers[goldenReceipt.question.id], "B", `${tag}: golden receipt quotes a "can't" answer`);
  // Keeper: the free sample is the cleanest dimension, and the receipt is a C answer.
  const keeperAnswers = { ...answersFor(quiz, 0, 0, 12), [order[0]]: "B" as OptionKey };
  const keeper = scoreOf(quiz, keeperAnswers);
  assert.equal(keeper.result.id, "competent");
  const sample = freeSampleOf(breakdownOf(quiz, keeperAnswers), keeper.result);
  const pushbackDim = quiz.questions.find((q) => q.id === order[0])!.dimension;
  assert.notEqual(sample?.dimension.id, pushbackDim, `${tag}: keeper free sample is a clean dimension, not the flagged one`);
  const keeperReceipt = receiptOf(quiz, keeperAnswers, keeper.result);
  assert.equal(keeperReceipt && keeperAnswers[keeperReceipt.question.id], "C", `${tag}: keeper receipt quotes a "did it" answer`);

  /* ---------------------------------------------------------------- copy guardrails */

  // "100% vibes" is the one allowed joke number; anything else that looks like a statistic fails.
  const sales = strings([quiz.title, quiz.subtitle, quiz.introNote, quiz.results, quiz.unlock, quiz.orderBump, quiz.dimensions, quiz.shareText])
    .join("\n")
    .replace(/100% vibes/g, "");
  const everything = strings({ ...quiz, resolveResult: undefined }).join("\n");
  assert.doesNotMatch(everything, /narcissis|disorder|enmesh|ADHD|Disguise|Strategic Damsel|Playing-Dumb Score/i, `${tag}: no clinical labels or rejected names`);
  assert.doesNotMatch(sales, /%|\/100|worth \$|was \$|today only|limited time|hurry|\d[\d,]* (people|women|men) (bought|unlocked|took)/i, `${tag}: no stats, anchors, urgency or fake social proof in sales copy`);
  assert.doesNotMatch(everything, /make (him|her) (commit|change)|(he|she)'ll step up|guaranteed/i, `${tag}: never promises what the partner will do`);
  assert.doesNotMatch(sales, /\bBath\b/, `${tag}: the Bath statistic is only allowed in the FAQ`);
  assert.ok((quiz.faq?.length ?? 0) >= 5, `${tag}: FAQ for SEO`);
  // Share text: every token the engine fills, the score labelled, and the copy-rule ending.
  for (const t of ["{title}", "{label}", "{shareLine}", "{url}"]) assert.ok(quiz.shareText?.includes(t), `${tag}: shareText has ${t}`);
  assert.match(quiz.shareText ?? "", /Score: \{score\}/, `${tag}: shareText labels the score`);
  assert.match(quiz.shareText ?? "", /Take it about yours: \{url\}$/, `${tag}: shareText ends with the invite`);
  assert.ok((quiz.seo?.metaDescription.length ?? 999) <= 160, `${tag}: meta description fits in a Google snippet`);
  // No covert tests: every plan that says "don't rescue" announced it out loud on Day 3.
  for (const [id, pb] of Object.entries(quiz.playbooks ?? {})) {
    if (pb.litmus.some((d) => /^Don't rescue/.test(d.title))) {
      assert.match(pb.litmus[2].action, /if (something|things?) slips?|fixing things if they slip/i, `${tag}: ${id} announces the no-rescue rule on Day 3`);
    }
  }
  assert.doesNotMatch(strings(quiz.scriptPack?.rules).join("\n"), /silence does/i, `${tag}: no silent-treatment framing in the rules`);
  // One spelling system (the quiz says mom, favorite, trash).
  assert.doesNotMatch(everything, /\b(bins?|grey|favourite|colour|mum|apologis\w*)\b/i, `${tag}: US English throughout`);
  // The selective paywall only promises what the scorecard shows (fronts, not per-answer labels).
  assert.doesNotMatch(strings(quiz.results.map((r) => r.paywallHeadline)).join("\n"), /every flagged answer into/i, `${tag}: no per-answer sorting promise`);
  assert.ok(quiz.seo?.titleTag && quiz.shortName && quiz.introBadge && quiz.startLabel && quiz.related?.cta, `${tag}: funnel fields set`);
  assert.match(strings([quiz.subtitle, quiz.introNote]).join(" "), /\bstupid\b/, `${tag}: "stupid" appears once in the intro`);
}

/* ---------------------------------------------------------------- the resolver, exhaustively */

const all: Counts[] = [];
for (let A = 0; A <= 12; A++) for (let B = 0; B <= 12 - A; B++) all.push({ A, B, C: 12 - A - B });
assert.equal(all.length, 91);
for (const c of all) {
  const id = resolveCanOrWont(c);
  const label = `${c.A}A/${c.B}B/${c.C}C → ${id}`;
  assert.ok((CAN_OR_WONT_RESULT_IDS as readonly string[]).includes(id), `${label}: a real result id`);
  const top = Math.max(c.A, c.B, c.C);
  const leaders = LETTERS.filter((k) => c[k] === top);
  if (id === "weaponized") assert.ok(c.A > c.B && c.A > c.C, `${label}: weaponized only when A is the single top letter`);
  if (leaders.length > 1 && leaders.includes("A")) assert.equal(id, "selective", `${label}: ties involving A go to selective`);
  if (leaders.length > 1 && !leaders.includes("A")) assert.equal(id, "golden-retriever", `${label}: B/C ties go to golden-retriever`);
  if (id === "competent") assert.ok(c.C >= 6 && c.A <= 3, `${label}: a keeper needs 6+ "did it" and at most 3 "won't" answers`);
  if (c.C >= 6 && c.C > c.A && c.C > c.B && c.A <= 3) assert.equal(id, "competent", `${label}: every clear keeper is found`);
  if (id === "selective") assert.ok(c.A >= 3, `${label}: selective always has a "won't" answer to quote`);
  if (id === "golden-retriever") assert.ok(c.B > c.A, `${label}: golden-retriever never outvoted by "won't"`);
}

/* ---------------------------------------------------------------- the two editions, side by side */

assert.equal(boyfriendDumbQuiz.id, "is-my-boyfriend-dumb");
assert.equal(girlfriendDumbQuiz.id, "is-my-girlfriend-dumb");
assert.equal(boyfriendDumbQuiz.related?.href, "/is-my-girlfriend-dumb");
assert.equal(girlfriendDumbQuiz.related?.href, "/is-my-boyfriend-stupid");
assert.equal(boyfriendDumbQuiz.related?.cta, "Think you're the smart one? Make him take the girlfriend version about you.");
assert.match(girlfriendDumbQuiz.related?.cta ?? "", /Dare them to take the boyfriend version/);
const productIds = [boyfriendDumbQuiz, girlfriendDumbQuiz].flatMap((q) => [q.unlock.id, q.orderBump.id]);
assert.equal(new Set(productIds).size, 4, "each edition has its own product ids");
assert.deepEqual([girlfriendDumbQuiz.unlock.id, girlfriendDumbQuiz.orderBump.id], ["girlfriend-scorecard", "girlfriend-comeback-scripts"]);
assert.equal(boyfriendDumbQuiz.unlock.id, "boyfriend-scorecard", "boyfriend unlock id unchanged");

// Pronoun leaks: the shared factory and each quiz's copy only ever use their own partner's pronouns.
const bfText = strings({ ...boyfriendDumbQuiz, resolveResult: undefined, related: undefined }).join("\n");
const gfText = strings({ ...girlfriendDumbQuiz, resolveResult: undefined, related: undefined }).join("\n");
assert.doesNotMatch(bfText, /\b(she|her|hers|herself)\b/i, "boyfriend edition never says she/her");
assert.doesNotMatch(gfText, /\b(he|him|his|himself)\b/i, "girlfriend edition never says he/him/his");
// No damsel stereotypes in the girlfriend edition.
assert.doesNotMatch(gfText, /spider|pump(ing)? gas|gas station|parking|\bpark the\b|\bjars?\b|damsel/i, "girlfriend edition avoids damsel stereotypes");
assert.doesNotMatch(gfText, /golden retriever/i, "girlfriend edition never calls her a golden retriever (she's the silly goose)");
// "his" doubles as a standalone possessive in English; "her" does not ("clearly hers"). The factory must never
// end a phrase on the possessive, or the girlfriend edition reads "make it officially her".
assert.doesNotMatch(gfText, /\b(officially|clearly|really|is|are) her\b(?! \w)/i, "girlfriend edition never uses \"her\" where \"hers\" is meant");
// Same structure from one source.
assert.deepEqual(
  Object.keys(boyfriendDumbQuiz.playbooks ?? {}).sort(),
  Object.keys(girlfriendDumbQuiz.playbooks ?? {}).sort(),
  "both editions share the playbook keys",
);
assert.deepEqual(
  boyfriendDumbQuiz.scriptPack?.scripts.map((s) => s.id),
  girlfriendDumbQuiz.scriptPack?.scripts.map((s) => s.id),
  "both editions share the script pack",
);
assert.equal(boyfriendDumbQuiz.scriptPack?.firmerLabel, "If he tries it twice");
assert.equal(girlfriendDumbQuiz.scriptPack?.firmerLabel, "If she tries it twice");
// The Bath statistic: boyfriend FAQ only, population named.
assert.ok(boyfriendDumbQuiz.faq?.some((f) => /University of Bath/.test(f.a) && /3,000 US parents/.test(f.a)), "Bath cited with its population");
assert.ok(!girlfriendDumbQuiz.faq?.some((f) => /Bath/.test(f.a)), "Bath not used in the girlfriend edition");

console.log("boyfriend-girlfriend.test: ok");
