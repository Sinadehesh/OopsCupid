import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import {
  answersFromLetters,
  bandOf,
  challengePath,
  cleanName,
  funnelRows,
  lettersOf,
  maskOf,
  readChallenge,
  selectedFromMask,
  summarise,
  tickRows,
} from "../../lib/compare";
import { roastFor } from "../../lib/compare/roast";
import { funnelCard, tickCard } from "../../lib/share/receipt";
import { FUNNEL_QUIZZES } from "../../lib/funnel/registry";
import { TICK_TESTS, scoreTick } from "../../lib/quizzes/tickTests";
import { compareKindOf } from "../../lib/monetization";
import { scoreOf } from "../../lib/funnel/scoring";
import type { OptionKey, QuizDefinition } from "../../lib/funnel/types";

process.env.ACCESS_TOKEN_SECRET = "test-secret-for-compare-tests";
const { mintAccessToken, readAccessToken } = await import("../../lib/stripe/access");

// COMPARE & ROAST: the challenge link carries player 1's answers, nothing else is stored.

// --- 12-question quizzes ---
const gf = (FUNNEL_QUIZZES as Record<string, QuizDefinition>)["is-my-girlfriend-dumb"];
const ids = gf.questions.map((q) => q.id);
const mine: Record<number, OptionKey> = Object.fromEntries(ids.map((id, i) => [id, (["A", "B", "C"] as OptionKey[])[i % 3]]));
const letters = lettersOf(ids, mine);
assert.equal(letters.length, 12);
assert.deepEqual(answersFromLetters(ids, letters), mine, "letters round-trip");
assert.equal(answersFromLetters(ids, letters.slice(1)), null, "wrong length refused");
assert.equal(answersFromLetters(ids, letters.replace("A", "D")), null, "bad letter refused");
assert.equal(lettersOf(ids, { ...mine, [ids[3]]: undefined }), "", "an unfinished quiz makes no link");

// The link: answers and mode in the query, the name after # (never in analytics or logs).
const path = challengePath("is-my-girlfriend-dumb", letters, "Jess <script>", "partner");
assert.ok(path.startsWith(`/is-my-girlfriend-dumb?vs=${letters}&m=p#n=`), path);
assert.ok(!path.includes("<"), "name is cleaned");
const [q, h] = path.split("?")[1].split("#");
const ch = readChallenge(`?${q}`, `#${h}`, { kind: "funnel", questionIds: ids });
assert.deepEqual(ch, { vs: letters, name: "Jess script", mode: "partner" });
assert.equal(readChallenge("?vs=ABC", "", { kind: "funnel", questionIds: ids }), null, "a short code is ignored");
assert.equal(readChallenge("", "", { kind: "funnel", questionIds: ids }), null);
assert.equal(cleanName("  A very long name that goes on  "), "A very long name");
assert.equal(cleanName(42), "");

// Two players: count and first split are right.
const theirs = { ...mine, [ids[3]]: mine[ids[3]] === "C" ? "A" : "C", [ids[7]]: mine[ids[7]] === "C" ? "B" : "C" } as Record<number, OptionKey>;
const rows = funnelRows(gf.questions, theirs, mine);
const sum = summarise(rows);
assert.equal(sum.disagreed, 2);
assert.equal(sum.first?.n, 4, "the teaser names Question #4");
assert.equal(sum.band, "telepathic", "10 of 12 is basically telepathic");
assert.equal(bandOf(11, 12), "brainCell");
assert.equal(bandOf(0, 12), "strangers");
assert.equal(bandOf(6, 12), "twoMovies");

// The paid roast: one line per split, never on an agreement, stable for the same pair, no dashes.
const roast = roastFor({ kind: "funnel", slug: gf.id, rows, band: sum.band, mode: "partner", sender: "Jess" });
assert.deepEqual(Object.keys(roast.lines).map(Number).sort((a, b) => a - b), [4, 8]);
assert.ok(roast.lines[4].includes("Jess") || roast.lines[4].includes("You"), roast.lines[4]);
assert.deepEqual(roastFor({ kind: "funnel", slug: gf.id, rows, band: sum.band, mode: "partner", sender: "Jess" }), roast, "same pair, same jokes");
assert.equal(roast.archetype.name, "Basically Telepathic");
assert.equal(roastFor({ kind: "funnel", slug: gf.id, rows, band: "brainCell", mode: "friend", sender: "" }).archetype.name, "Twin Flames, Platonic");
assert.ok(roast.top.length <= 3 && roast.top.every((n) => [4, 8].includes(n)));
for (const r of [roast, roastFor({ kind: "funnel", slug: gf.id, rows, band: "strangers", mode: "friend", sender: "" })]) {
  const all = JSON.stringify(r);
  assert.ok(!/[–—]/.test(all), "no en or em dashes");
  assert.ok(!/therap|diagnos|trauma|disorder/i.test(all), "no therapy talk in a roast");
}

// Every template reads right with a name, "They" or "You" in either seat (no "You is", "You has").
for (const sender of ["Jess", ""]) {
  for (let seed = 0; seed < 40; seed++) {
    const mix: Record<number, OptionKey> = Object.fromEntries(ids.map((id, i) => [id, (["A", "B", "C"] as OptionKey[])[(i * 7 + seed) % 3]]));
    const r = roastFor({ kind: "funnel", slug: `${gf.id}${seed}`, rows: funnelRows(gf.questions, mix, mine), band: "twoMovies", mode: "friend", sender });
    for (const line of Object.values(r.lines)) {
      assert.ok(!/\bYou (is|has|remembers|was|says)\b/.test(line), `grammar: ${line}`);
      assert.ok(!/“[^”]{60,}”/.test(line), `a roast line doesn't re-quote a long answer: ${line}`);
    }
  }
}

// --- checklists ---
const tick = TICK_TESTS.find((t) => t.slug === "is-he-a-player")!;
assert.equal(tick.bucket, "pure_comedy");
const itemIds = tick.items.map((i) => i.id);
const a = [itemIds[0], itemIds[2], itemIds[itemIds.length - 1]];
const mask = maskOf(itemIds, a);
assert.deepEqual(selectedFromMask(itemIds, mask), a, "bitmask round-trip");
assert.deepEqual(selectedFromMask(itemIds, maskOf(itemIds, [])), []);
assert.equal(selectedFromMask(itemIds, (BigInt(1) << BigInt(itemIds.length)).toString(36)), null, "a bit past the last item is refused");
assert.equal(selectedFromMask(itemIds, "zz!"), null);
const trows = tickRows(tick.items, a, [itemIds[0]]);
assert.equal(summarise(trows).disagreed, 2);
const troast = roastFor({ kind: "tick", slug: tick.slug, rows: trows, band: "telepathic", mode: "friend", sender: "" });
assert.equal(Object.keys(troast.lines).length, 2);
for (const line of Object.values(troast.lines)) assert.ok(/they|They|you|You/.test(line), line);

// --- where it's sold ---
for (const [slug, quiz] of Object.entries(FUNNEL_QUIZZES as Record<string, QuizDefinition>)) {
  assert.equal(compareKindOf(slug), quiz.bucket === "pure_comedy" ? "funnel" : null, slug);
}
assert.equal(compareKindOf("is-he-a-player"), "tick");
assert.equal(compareKindOf("is-my-boyfriend-toxic"), null, "never on a clinical test");

// The $2.99 unlock records "<slug>:compare" for a comedy page only, and nothing else.
const reads = (slug: string) => readAccessToken(mintAccessToken("cs_cmp", "compare", null, slug))?.reads ?? [];
assert.deepEqual(reads("is-my-girlfriend-dumb"), ["is-my-girlfriend-dumb:compare"]);
assert.deepEqual(reads("is-he-a-player"), ["is-he-a-player:compare"]);
assert.deepEqual(reads("is-he-avoidant"), [], "not on a relatable quiz");
assert.deepEqual(reads("is-my-boyfriend-toxic"), [], "not on a clinical test");
const claims = readAccessToken(mintAccessToken("cs_cmp", "compare", null, "is-my-girlfriend-dumb"));
assert.equal(claims?.premiumReport, false, "the roast unlocks no report");
assert.ok(!claims?.reads?.includes("is-my-girlfriend-dumb:breakdown"), "nor the breakdown");

// --- the story card ---
const score = scoreOf(gf, mine);
const card = funnelCard(gf, mine, score.result, "oopscupid.com/is-my-girlfriend-dumb");
const flagged = ids.filter((id) => mine[id] !== "C").length;
assert.equal(card.headline, `${flagged}/12 ${score.result.label}`);
assert.ok(card.items.length >= 1 && card.items.length <= 3);
assert.equal(card.link, "oopscupid.com/is-my-girlfriend-dumb");
assert.ok(card.stamp.length > 0 && card.stamp.length <= 90);
// A quiz about a friend never quotes the answers about her on a card that gets posted.
const pm = (FUNNEL_QUIZZES as Record<string, QuizDefinition>)["is-my-friend-a-pick-me"];
const pmAnswers = Object.fromEntries(pm.questions.map((x) => [x.id, "A"])) as Record<number, OptionKey>;
const pmCard = funnelCard(pm, pmAnswers, scoreOf(pm, pmAnswers).result, "oopscupid.com/is-my-friend-a-pick-me");
const quoted = pm.questions.flatMap((x) => x.options.map((o) => o.text));
for (const it of pmCard.items) assert.ok(!quoted.some((t) => t.startsWith(it.replace(/…$/, ""))), `pick-me card quotes an answer: ${it}`);
assert.equal(pmCard.itemsLabel, "Where it showed");
const tc = tickCard(tick, scoreTick(tick, a), "oopscupid.com/is-he-a-player");
assert.equal(tc.headline, `3/${tick.items.length} ${scoreTick(tick, a).band === "pattern" ? "CERTIFIED" : "A LITTLE BIT"}`);
assert.equal(tc.items.length, 3);

// A 2-player link carries answers, so Google Analytics (which records the address) never loads on one, and the sender is told.
const layout = readFileSync("app/layout.tsx", "utf8");
const guard = layout.match(/window\.ocLoadGtm=function\(\)\{if\(([^{]*?)\)return;/)?.[1] ?? "";
const loads = (pathname: string, search: string) => !new Function("window", "location", `return Boolean(${guard})`)({}, { pathname, search });
const link = new URL(challengePath("is-my-friend-a-pick-me", "ABCABCABCABC", "Jess", "friend"), "https://www.oopscupid.com");
assert.equal(loads(link.pathname, link.search), false, "a challenge link is private");
assert.equal(loads("/survey/know", "?x=1"), false, "a survey link is private");
assert.equal(loads("/is-my-friend-a-pick-me", "?utm_source=tiktok"), true, "an ordinary visit is counted");
assert.match(readFileSync("components/share/StoryCardBar.tsx", "utf8"), /A challenge link carries your answers/);

console.log("compare: links, diff, roast, entitlement and story cards ok");
