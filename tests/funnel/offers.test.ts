import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { REPORT_BUILDERS, teaserOf } from "@/lib/report/builders";
import { REPORT_KEYS } from "@/lib/report/reportKeys";
import { EVERY_REPORT, FRIEND_ROLE_INSIDE, SABOTAGE_INSIDE, reportInside } from "@/lib/report/contents";
import { PAID_REPORT_INSIDE } from "@/lib/report/paidKinds";
import * as lists from "@/lib/quizzes/tickReports";
import * as safety from "@/lib/safety";
import { DRIVER_PLAN } from "@/lib/report/sabotage/plan";
import { scoreAttraction, scoreAttractor, scorePartner } from "@/lib/psychometrics/fromZero";
import { attractionQuestions } from "@/lib/psychometrics/attraction/questions";
import { attractorQuestions } from "@/lib/psychometrics/attractor/questions";
import { partnerAttachmentQuestions } from "@/lib/psychometrics/partner-attachment/questions";
import { friendUsedQuestions } from "@/lib/psychometrics/friend-used/questions";
import { generateFriendUsedProfile } from "@/lib/psychometrics/friend-used/scoring";
import { gaslightingQuestions } from "@/lib/psychometrics/gaslighting/questions";
import { calculateGaslightingScore } from "@/lib/psychometrics/gaslighting/scoring";
import { calculateBadGuysScore } from "@/app/why-do-i-pick-bad-guys/_lib/scoring";
import { calculateFriendScore } from "@/app/are-my-friends-bad-for-me/_lib/scoring";
import { TOXIC_FRIEND_QUESTIONS } from "@/app/toxic-friend-test/_data/questions";
import { calculateToxicScores } from "@/app/toxic-friend-test/_lib/scoring";

/**
 * WHAT THE PAY CARDS PROMISE, CHECKED AGAINST WHAT THE BUYER GETS.
 * Until Dec 2026 six cards listed things their report didn't have.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
type Q = { id: string; options: string[]; reverseScore?: boolean };
const read = (f: string) => readFileSync(f, "utf8");
const at = (qs: Q[], g: number) => Object.fromEntries(qs.map((q) => [q.id, q.options[Math.round((q.options.length - 1) * (q.reverseScore ? 1 - g : g))]]));
const same = (n: number, v: number) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i + 1, v]));
const battery = (qs: any[], score: (a: any) => any) => (g: number) => ({ profile: score(at(qs, g)), rawAnswers: at(qs, g) });

/** What each quiz saves, for the calmest, middle and most worrying answers. */
const SAVED: Record<string, (g: number) => unknown> = {
  badGuys: (g) => calculateBadGuysScore(same(50, 1 + g * 4)),
  friendsBad: (g) => calculateFriendScore(same(55, 1 + g * 4)),
  toxicFriend: (g) => calculateToxicScores(Object.fromEntries((TOXIC_FRIEND_QUESTIONS as any[]).map((q) => [q.id, q.responseType === "binary" ? (g > 0.5 !== Boolean(q.reverseCoded) ? "Yes" : "No") : `${q.reverseCoded ? 4 - g * 4 : g * 4} - x`]))),
  gaslighting: (g) => calculateGaslightingScore(gaslightingQuestions.map(() => g * 4)),
  attraction: battery(attractionQuestions, scoreAttraction),
  attractor: battery(attractorQuestions, scoreAttractor),
  attractedType: battery(attractorQuestions, scoreAttractor),
  partnerAttachment: battery(partnerAttachmentQuestions, scorePartner),
  friendUsed: battery(friendUsedQuestions, generateFriendUsedProfile),
};
assert.deepEqual(Object.keys(SAVED).sort(), [...REPORT_KEYS].sort(), "every report is checked here");

for (const key of REPORT_KEYS) {
  for (const g of [0, 0.5, 1]) {
    const d = REPORT_BUILDERS[key](SAVED[key](g));
    const t = teaserOf(d);
    const card = reportInside(t.contents);
    // The counts on the card are the report's own.
    const has = (re: RegExp) => card.find((l) => re.test(l)) ?? "";
    assert.ok(has(/areas explained/).includes(`${d.subscales.filter((s) => d.insights[s.key]).length} areas`), `${key}: areas`);
    assert.ok(d.subscales.every((s) => d.insights[s.key]), `${key}: every area on the chart is explained`);
    assert.ok(d.scripts.length >= 3 && has(/word-for-word/).startsWith(`${d.scripts.length} `), `${key}: scripts`);
    assert.ok(d.plan.length >= 3 && has(/-step plan/).includes(`${d.plan.length}-step`), `${key}: plan`);
    assert.ok(!d.faq?.length || has(/Straight answers/).includes(`${d.faq.length} questions`), `${key}: questions`);
    assert.ok(d.deepDive.length > 0 && t.score >= 0 && t.score <= 100, `${key}: score ${t.score}`);
    // "Your own answers, quoted back" only when there is something to quote.
    assert.equal(Boolean(has(/quoted back/)), t.contents.evidence, `${key}: answers`);
    assert.equal(card.at(-1), EVERY_REPORT);
  }
  // Someone who answered at all gets her answers quoted: worrying answers always leave evidence.
  assert.ok(teaserOf(REPORT_BUILDERS[key](SAVED[key](1))).contents.evidence, `${key}: the answers reach the report`);
}

// The self-sabotage card: five drivers, each with four steps and three lines; six AI readings.
assert.equal(Object.keys(DRIVER_PLAN).length, 5);
for (const [k, p] of Object.entries(DRIVER_PLAN)) {
  assert.equal(p.steps.length, 4, `${k} steps`);
  assert.equal(p.say.length, 3, `${k} lines`);
}
const sab = read("app/why-do-i-sabotage-relationships/_components/SabotagePremiumReport.tsx");
assert.equal(sab.match(/<AIBlock field=/g)?.length, 6);
assert.ok(SABOTAGE_INSIDE.some((l) => /Six short readings/.test(l)) && SABOTAGE_INSIDE.some((l) => /four-step/.test(l)));
assert.match(read("app/why-do-i-sabotage-relationships/_components/SabotageReport.tsx"), /oc_sabotage_answers: answers/, "the answers are sent, so they can be quoted");
// The friend-role card: its four named sections are in the report.
const role = read("app/friend-group-role/_components/FriendRolePremiumBody.tsx");
for (const [line, heading] of [["The Deep Profile", "The Deep Profile"], ["The Resentment Trap", "The Resentment Trap"], ["How friends tend to see", "How friends tend to see you"], ["Three things to change", "The Evolution Blueprint"], ["all ten scores", "Your Full Trait Breakdown"]]) {
  assert.ok(FRIEND_ROLE_INSIDE.some((l) => l.includes(line)), line);
  assert.ok(role.includes(heading), heading);
}
// The three with their own paywall lists: the numbers they name.
const manip = read("lib/report/manipulation/breakdown.ts") + read("app/is-he-manipulative/_components/ManipulationBreakdown.tsx");
const infid = read("lib/report/infidelity/breakdown.ts") + read("app/is-he-cheating/_components/InfidelityBreakdown.tsx");
const attach = read("lib/report/attachment/breakdown.ts") + read("app/attachment-style-quiz/_components/AttachmentPremiumBody.tsx");
for (const [src, titles] of [
  [manip, ["Your 7-day plan", "Six things controlling partners often say", "Five things to say", "Can he change?"]],
  [infid, ["Your 7-day plan", "Six things people say or do when asked", "Six things to say", "Can it be worked through?"]],
  [attach, ["Your 7-day plan", "Six moments that set your pattern off", "Five things to say", "Your five areas"]],
] as [string, string[]][]) for (const t of titles) assert.ok(src.includes(t), t);
assert.match(infid, /No checking today: not his phone/, "the plan doesn't depend on checking his phone");

// The quick tests name only what the report has, in the paywall's own words.
assert.ok(lists.MANIPULATION_REPORT.every((l) => PAID_REPORT_INSIDE.manipulation!.includes(l)));
assert.ok(lists.ATTACHMENT_REPORT.every((l) => PAID_REPORT_INSIDE.attachment!.includes(l)));
assert.ok(lists.CHEATING_REPORT.slice(0, 3).every((l) => PAID_REPORT_INSIDE.infidelity!.includes(l)));
for (const l of Object.values(lists)) assert.ok(l.length >= 3 && l.every((x) => typeof x === "string" && x.length > 10));
const count = (k: "badGuys" | "toxicFriend" | "partnerAttachment") => REPORT_BUILDERS[k](SAVED[k](1));
assert.equal(count("badGuys").subscales.length, 10);
assert.equal(count("toxicFriend").subscales.length, 7);
for (const k of ["badGuys", "toxicFriend", "partnerAttachment"] as const) assert.equal(count(k).scripts.length, 4, `${k}: four scripts`);

// Things the reports never had, and scary words, stay out of the pages.
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : /\.tsx?$/.test(f) ? [join(d, f)] : []));
const pages = ["app", "components", "lib"].flatMap(walk);
const unused = ["components/report/UnlockBanner.tsx", "components/report/MasterReport.tsx", "components/report/InfidelityMasterReport.tsx"];
const strip = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
for (const f of pages.filter((p) => !unused.includes(p))) {
  assert.doesNotMatch(strip(read(f)), /Master-File|Master File|AI Reality Defense|Aura Signature|Power Move Playbook|88% Match/, f);
}
// The market is the USA: every line that names a British helpline names its American one first.
for (const [name, line] of Object.entries(safety)) {
  for (const [uk, us] of [["0808 2000 247", "1-800-799-7233"], ["116 123", "988"], ["0808 500 2222", "1-800-656-4673"]]) {
    if (line.includes(uk)) assert.ok(line.includes(us) && line.indexOf(us) < line.indexOf(uk), `${name}: ${us} before ${uk}`);
  }
}
for (const f of pages) {
  const s = read(f);
  if (s.includes("0808 2000 247")) assert.ok(s.includes("1-800-799-7233"), `${f}: the US line is missing`);
}

// A buyer comes back to the report, never to question 1: every pay button inside a
// quiz that has a report page returns there (self-sabotage didn't, until Jan 1, 2027).
for (const quiz of readdirSync("app").filter((d) => existsSync(join("app", d, "premium")))) {
  for (const f of walk(join("app", quiz)).filter((p) => p.endsWith(".tsx"))) {
    for (const [, to] of strip(read(f)).matchAll(/returnTo="([^"]+)"/g)) assert.ok(to.endsWith("/premium"), `${f}: a buyer lands on ${to}`);
  }
}
assert.match(read("components/report/premium/ReportOffer.tsx"), /returnTo = `\$\{quizPath\}\/premium`/);
// The two cards that sell a report before its test say so, and use the checked lists.
for (const f of ["app/things-he-says/_components/PhrasePicker.tsx", "components/tick/TickPicker.tsx"]) assert.match(read(f), /After paying you take the/, f);
assert.match(read("app/things-he-says/_components/PhrasePicker.tsx"), /MANIPULATION_REPORT\.map/);

console.log("offers.test.ts passed");
