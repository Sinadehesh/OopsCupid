import assert from "node:assert/strict";
import { scoreAttraction, scoreAttractor, scorePartner } from "@/lib/psychometrics/fromZero";
import { attractionQuestions } from "@/lib/psychometrics/attraction/questions";
import { attractorQuestions } from "@/lib/psychometrics/attractor/questions";
import { partnerAttachmentQuestions } from "@/lib/psychometrics/partner-attachment/questions";
import { friendRoleQuestions } from "@/lib/psychometrics/friend-role/questions";
import { generateFriendRoleProfile } from "@/lib/psychometrics/friend-role/scoring";
import { friendUsedQuestions } from "@/lib/psychometrics/friend-used/questions";
import { generateFriendUsedProfile } from "@/lib/psychometrics/friend-used/scoring";
import { infidelityQuestions } from "@/lib/psychometrics/infidelity/questions";
import { generateInfidelityProfile } from "@/lib/psychometrics/infidelity/scoring";
import { gaslightingQuestions } from "@/lib/psychometrics/gaslighting/questions";
import { calculateGaslightingScore } from "@/lib/psychometrics/gaslighting/scoring";
import { sabotageQuestions } from "@/lib/psychometrics/sabotage/questions";
import { calculateSabotageScore } from "@/lib/psychometrics/sabotage/scoring";
import { calculateBadGuysScore } from "@/app/why-do-i-pick-bad-guys/_lib/scoring";
import { calculateBadGuysScore as calculateToxicPeople } from "@/app/why-do-i-attract-toxic-people/_lib/scoring";
import { calculateFriendScore } from "@/app/are-my-friends-bad-for-me/_lib/scoring";
import { TOXIC_FRIEND_QUESTIONS } from "@/app/toxic-friend-test/_data/questions";
import { calculateToxicScores } from "@/app/toxic-friend-test/_lib/scoring";
import { REPORT_BUILDERS, teaserOf } from "@/lib/report/builders";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * The scores people pay to have explained. For every long quiz: the calmest
 * possible answers give 0, the most worrying give 100, nothing leaves 0-100,
 * and a calm result never gets an alarming name.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
type Q = { id: string; options: string[]; reverseScore?: boolean };
/** Every question answered at the same point of its scale, 0 (calm) to 1 (worrying). */
const at = (qs: Q[], g: number) => Object.fromEntries(qs.map((q) => [q.id, q.options[Math.round((q.options.length - 1) * (q.reverseScore ? 1 - g : g))]]));
const same = (n: number, v: number) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i + 1, v]));
const inRange = (values: number[], what: string) => values.forEach((v) => assert.ok(v >= 0 && v <= 100, `${what}: ${v} is outside 0-100`));

// The three that counted every answer one step too high until Dec 24, 2026.
for (const [name, qs, score, index] of [
  ["attraction", attractionQuestions, scoreAttraction, "riskIndex"],
  ["attractor", attractorQuestions, scoreAttractor, "vulnerabilityIndex"],
  ["partner", partnerAttachmentQuestions, scorePartner, "volatilityIndex"],
] as [string, Q[], (a: any) => any, string][]) {
  const [low, mid, high] = [0, 0.5, 1].map((g) => score(at(qs, g)));
  assert.equal(low[index], 0, `${name}: calm answers are 0`);
  assert.ok(high[index] >= 90, `${name}: worrying answers are high (${high[index]})`);
  assert.ok(mid[index] > 30 && mid[index] < 65, `${name}: middle answers land in the middle (${mid[index]})`);
  for (const p of [low, mid, high]) inRange(Object.values(p.normalizedScores as Record<string, number>), name);
  inRange(Object.values(score(at(qs, 0)).normalizedScores), name);
}
// A reliable partner reads as secure, with nothing missing. He used to come out avoidant.
const steady = scorePartner(at(partnerAttachmentQuestions as Q[], 0));
assert.equal(steady.styleLabel, "Secure");
assert.equal(steady.normalizedScores.SecureBase, 0);
assert.equal(scorePartner(at(partnerAttachmentQuestions as Q[], 1)).normalizedScores.SecureBase, 100);
assert.equal(scorePartner(at(partnerAttachmentQuestions as Q[], 0.5)).styleLabel, "Secure", "'Sometimes' on everything is not the most alarming type");

// The other engines.
for (const g of [0, 0.5, 1]) {
  inRange(Object.values(generateFriendRoleProfile(at(friendRoleQuestions as Q[], g)).normalizedScores), "friend role");
  const used = generateFriendUsedProfile(at(friendUsedQuestions as Q[], g));
  assert.equal(used.useRiskIndex, [0, used.useRiskIndex, 100][g * 2]);
  const inf = generateInfidelityProfile(at(infidelityQuestions as Q[], g));
  assert.equal(inf.suspicionIndex, [0, inf.suspicionIndex, 100][g * 2]);
}
const gas = (v: number) => calculateGaslightingScore(gaslightingQuestions.map(() => v));
assert.deepEqual([gas(0).totalScore, gas(4).totalScore], [0, 200]);
const sab = (v: number) => calculateSabotageScore((sabotageQuestions as any[]).map((q) => (q.isReverse ? 4 - v : v)));
assert.deepEqual([sab(0).totalScore, sab(4).totalScore], [0, 200]);
const toxicFriend = (v: number) =>
  calculateToxicScores(Object.fromEntries((TOXIC_FRIEND_QUESTIONS as any[]).map((q) => [q.id, q.responseType === "binary" ? (v >= 2 !== Boolean(q.reverseCoded) ? "Yes" : "No") : `${q.reverseCoded ? 4 - v : v} - x`])));
assert.deepEqual([0, 4].map((v) => teaserOf(REPORT_BUILDERS.toxicFriend(toxicFriend(v))).score), [0, 100]);

// The three "Never to Always" quizzes: 0 and 100 at the ends, in every area.
for (const [name, report, score, n] of [
  ["bad guys", "badGuys", calculateBadGuysScore, 50],
  ["bad friends", "friendsBad", calculateFriendScore, 55],
] as [string, "badGuys" | "friendsBad", (a: any) => any, number][]) {
  for (const [v, want] of [[1, 0], [5, 100]]) {
    const d = teaserOf(REPORT_BUILDERS[report](score(same(n, v))));
    assert.equal(d.score, want, `${name} at ${v}`);
    d.subscales.forEach((s) => assert.equal(s.value, want, `${name}, ${s.label} at ${v}`));
  }
}

// A calm result gets a calm sentence, whichever area happened to rank first.
const ALARM = /red flag|chase|costing you|addicted|withholds|ignoring|punishes|compete|imagination|confusion/i;
for (const f of [calculateBadGuysScore, calculateToxicPeople]) {
  for (const v of [1, 2]) assert.doesNotMatch(f(same(50, v)).customHeadline, ALARM);
  assert.match(f(same(50, 5)).customHeadline, /You/);
}
for (const v of [1, 2]) assert.doesNotMatch(calculateFriendScore(same(55, v)).customHeadline, ALARM);
// Results saved before the fix are scored again from the answers inside them.
const old = { ...calculateBadGuysScore(same(50, 1)), customHeadline: "You are ignoring the red flags to keep the connection." };
assert.doesNotMatch(REPORT_BUILDERS.badGuys(old).archetype ?? "", ALARM);
const oldProfile = { rawAnswers: at(partnerAttachmentQuestions as Q[], 0), profile: { styleLabel: "Dismissive-Avoidant", volatilityIndex: 21, normalizedScores: { Anxiety: 21, Avoidance: 21, FearfulRisk: 21, SecureBase: 121 } } };
assert.equal(REPORT_BUILDERS.partnerAttachment(oldProfile).archetype, "Secure");

// Nobody calls the three one-step-high engines directly.
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => (f === "node_modules" ? [] : statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : /\.tsx?$/.test(f) ? [join(d, f)] : []));
const direct = ["app", "components", "lib"].flatMap(walk).filter((f) => /import [^;]*(generateAttractionProfile|generateAttractorProfile|generatePartnerAttachmentProfile)/.test(readFileSync(f, "utf8")));
assert.deepEqual(direct, ["lib/psychometrics/fromZero.ts"]);

console.log("scoring.test.ts passed");
