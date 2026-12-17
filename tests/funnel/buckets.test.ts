import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { BUCKET_IDS, BUCKET_OFFER, PRICE, money, pricingFaq } from "@/lib/pricing";
import { OTHER_PAGES, bucketOf, compareKindOf } from "@/lib/monetization";
import { FUNNEL_QUIZZES } from "@/lib/funnel/registry";
import { TICK_TESTS } from "@/lib/quizzes/tickTests";
import { TYPE_QUIZZES } from "@/lib/quizzes/typeQuizzes";
import { quizRegistry } from "@/lib/quizzes/registry";
import { CHOICE_GAMES } from "@/lib/quizzes/choiceGames";
import { VERSUS_GAMES } from "@/lib/quizzes/versus";
import { BUCKET_BY_SLUG } from "@/lib/bucketMap";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";
import type { QuizDefinition } from "@/lib/funnel/types";

// Every quiz on the site carries a valid monetisation bucket, and the
// browser's copy of the map (lib/bucketMap.ts, for analytics) matches it.
// To regenerate the map after adding a quiz: UPDATE_BUCKETS=1 npm run test:funnel

const strip = (s: string) => s.replace(/^\/+/, "");
const all: [string, string][] = [
  ...Object.entries(FUNNEL_QUIZZES as Record<string, QuizDefinition>).map(([slug, q]) => [slug, q.bucket] as [string, string]),
  ...TICK_TESTS.map((t) => [t.slug, t.bucket] as [string, string]),
  ...TYPE_QUIZZES.map((q) => [q.slug, q.bucket] as [string, string]),
  ...quizRegistry.map((q) => [strip(q.slug), q.bucket] as [string, string]),
  ...CHOICE_GAMES.map((g) => [g.slug, g.bucket] as [string, string]),
  ...VERSUS_GAMES.map((g) => [g.slug, g.bucket] as [string, string]),
  ...Object.entries(OTHER_PAGES),
];

for (const [slug, bucket] of all) {
  assert.ok((BUCKET_IDS as readonly string[]).includes(bucket), `${slug} has no valid bucket (got ${bucket})`);
}

// The map, in the order bucketOf() resolves (the 12-question quiz wins over a checklist at the same address).
const expected: Record<string, string> = {};
for (const [slug] of all) if (!(slug in expected)) expected[slug] = bucketOf(slug)!;
const sorted = Object.fromEntries(Object.entries(expected).sort(([a], [b]) => a.localeCompare(b)));

if (process.env.UPDATE_BUCKETS) {
  const body = Object.entries(sorted)
    .map(([k, v]) => `  ${/^[a-z][a-z0-9]*$/.test(k) ? k : JSON.stringify(k)}: "${v}",`)
    .join("\n");
  const file = `import type { MonetizationBucket } from "./pricing";

/**
 * Every quiz page's monetisation bucket, by slug, for the browser (analytics
 * tags every funnel event with it). GENERATED from the quiz data files by
 * tests/funnel/buckets.test.ts: never edit by hand. After adding a quiz, run
 *   UPDATE_BUCKETS=1 npm run test:funnel
 * The test fails whenever this file and the quiz data disagree.
 */
export const BUCKET_BY_SLUG: Record<string, MonetizationBucket> = {
${body}
};
`;
  writeFileSync(new URL("../../lib/bucketMap.ts", `file://${process.cwd()}/tests/funnel/`), file);
  console.log(`lib/bucketMap.ts written (${Object.keys(sorted).length} pages)`);
} else {
  assert.deepEqual({ ...BUCKET_BY_SLUG }, sorted, "lib/bucketMap.ts is out of date: run UPDATE_BUCKETS=1 npm run test:funnel");
}

// The joke quizzes never sell a self-help product, and Compare & Roast exists exactly on them.
for (const slug of Object.keys(FUNNEL_QUIZZES)) {
  const q = (FUNNEL_QUIZZES as Record<string, QuizDefinition>)[slug];
  assert.equal(compareKindOf(slug) === "funnel", q.bucket === "pure_comedy", `${slug}: Compare & Roast only on comedy`);
  for (const f of q.faq ?? []) assert.ok(!/\$\d/.test(f.a) && !/€/.test(f.a), `${slug}: a FAQ answer hardcodes a price ("${f.q}"); prices come from lib/pricing.ts`);
}
for (const t of TICK_TESTS) assert.equal(compareKindOf(t.slug) === "tick", t.bucket === "pure_comedy" && !(t.slug in FUNNEL_QUIZZES), `${t.slug}: Compare & Roast only on comedy checklists`);

// The pricing FAQ says the same price the checkout charges.
assert.ok(pricingFaq("pure_comedy").a.includes(money(STRIPE_PRODUCTS.compare.amount)));
assert.ok(pricingFaq("relatable_pain").a.includes(money(STRIPE_PRODUCTS.breakdown.amount)));
assert.ok(pricingFaq("relatable_pain").a.includes(money(STRIPE_PRODUCTS["quick-read"].amount)));
assert.ok(pricingFaq("clinical_diagnostic").a.includes(money(STRIPE_PRODUCTS["premium-report"].amount)));
assert.equal(STRIPE_PRODUCTS.compare.amount, PRICE.compare);
// The brief's price bands: comedy 2.99 (4.99 duo), relatable 4.99 to 7.99, clinical 14.99 to 19.99.
assert.equal(PRICE.compare, 299);
assert.ok(PRICE.tactical >= 499 && PRICE.tactical <= 799 && PRICE.quickRead >= 499 && PRICE.quickRead <= 799);
assert.ok(PRICE.fullReport >= 1499 && PRICE.fullReport <= 1999);
for (const b of BUCKET_IDS) assert.ok(!/therap|diagnos|clinical|trauma/i.test(`${BUCKET_OFFER[b].cta} ${BUCKET_OFFER[b].line}`) || b === "clinical_diagnostic", `${b}: no therapy words on a playful offer`);
assert.ok(!/[–—]/.test(JSON.stringify(BUCKET_OFFER)), "no en or em dashes in offer copy");

// No page hardcodes a price in the files that used to drift.
for (const f of ["app/page.tsx", "components/layout/Footer.tsx", "components/home/StorySections.tsx", "lib/quizzes/tickPage.tsx", "app/guides/page.tsx", "app/workbook/page.tsx", "components/guides/GuideUnlock.tsx"]) {
  const src = readFileSync(f, "utf8")
    .split("\n")
    .filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l))
    .join("\n");
  assert.ok(!/[$€]\d/.test(src), `${f} hardcodes a price; use lib/pricing.ts`);
}

console.log(`buckets: ${Object.keys(sorted).length} pages, all tagged; pricing consistent`);
