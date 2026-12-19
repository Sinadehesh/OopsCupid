import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { PRICE, priceOf } from "../../lib/pricing";
import { STRIPE_PRODUCTS, isSku } from "../../lib/stripe/products";
import { FUNNEL_EVENTS } from "../../lib/funnelCount";
import { PRIVATE_KITS, kitPath, privateKitMeta, privateReturnOk } from "../../lib/private/catalogue";
import { PRIVATE_TESTS, privateTestBySlug, privateTestForKit } from "../../lib/private/tests";
import { PRIVATE_ESSAYS, privateEssayBySlug } from "../../lib/private/essays";
import { ALL_PRIVATE_KITS, privateKitBySlug } from "../../lib/private/kits";
import {
  areaScores,
  areasWeakestFirst,
  bandOf,
  isComplete,
  lowAnswers,
  orderSections,
  overallScore,
  ruleMatches,
  type Answers,
} from "../../lib/private/score";
import type { PrivateTest } from "../../lib/private/types";

process.env.ACCESS_TOKEN_SECRET = "test-secret-for-private-tests";
const { mintAccessToken, readAccessToken, ownsPrivateKit } = await import("../../lib/stripe/access");

/* ---------- Price and products: one price for the line, charged as shown. ---------- */

assert.equal(PRICE.privateKit, 24900);
assert.equal(priceOf("privateKit"), "$249");
for (const meta of PRIVATE_KITS) {
  assert.ok(isSku(meta.sku), `${meta.slug}: ${meta.sku} is a SKU`);
  const p = STRIPE_PRODUCTS[meta.sku];
  assert.equal(p.amount, PRICE.privateKit, `${meta.sku} charges the Private price`);
  assert.equal(p.displayPrice, "$249");
  assert.equal(p.grants.privateKit, meta.slug, `${meta.sku} grants its own kit`);
  assert.equal(p.grants.premiumReport, false);
  assert.equal(p.grants.workbook, false);
}

/* ---------- Entitlements: a kit opens only when bought on its own page. ---------- */

const readsOf = (sku: Parameters<typeof mintAccessToken>[1], slug?: string) =>
  readAccessToken(mintAccessToken("cs_test", sku, null, slug))?.reads ?? [];

assert.deepEqual(readsOf("private-offsite", "private/kits/couples-offsite"), ["private/couples-offsite"]);
assert.deepEqual(readsOf("private-dating", "private/kits/private-dating"), ["private/private-dating"]);
assert.deepEqual(readsOf("private-dossier", "private/kits/second-marriage"), ["private/second-marriage"]);
assert.deepEqual(readsOf("private-offsite", "private/kits/private-dating"), [], "a kit bought on another kit's page records nothing");
assert.deepEqual(readsOf("private-dating", "private/dating-privacy-check"), [], "nor on the check page");
assert.deepEqual(readsOf("private-dating"), []);

const bought = readAccessToken(mintAccessToken("cs_k", "private-dating", null, "private/kits/private-dating"));
assert.equal(ownsPrivateKit(bought, "private-dating"), true);
assert.equal(ownsPrivateKit(bought, "couples-offsite"), false, "one kit does not open another");
assert.equal(bought?.premiumReport, false, "a kit does not unlock the reports");
const report = readAccessToken(mintAccessToken("cs_r", "premium-report", null, "is-he-cheating"));
assert.equal(ownsPrivateKit(report, "private-dating"), false, "the $19.99 report does not open a $249 kit");
const pass = readAccessToken(mintAccessToken("cs_pp", "report-workbook-bundle", null, undefined));
assert.equal(ownsPrivateKit(pass, "couples-offsite"), false, "nor does the Pattern Pass");
assert.equal(ownsPrivateKit(null, "couples-offsite"), false);
// Purchases add up: a second kit keeps the first.
const both = readAccessToken(mintAccessToken("cs_2", "private-offsite", bought, "private/kits/couples-offsite"));
assert.equal(ownsPrivateKit(both, "private-dating"), true);
assert.equal(ownsPrivateKit(both, "couples-offsite"), true);

/* ---------- The checkout's page rule. ---------- */

assert.equal(privateReturnOk("couples-offsite", "/private/kits/couples-offsite"), true);
assert.equal(privateReturnOk("couples-offsite", "/private/kits/couples-offsite/"), true);
assert.equal(privateReturnOk("couples-offsite", "/private/kits/couples-offsite?utm_source=x#kit"), true);
assert.equal(privateReturnOk("couples-offsite", "/private/kits/private-dating"), false);
assert.equal(privateReturnOk("couples-offsite", "/private/couples-alignment-check"), false);
assert.equal(privateReturnOk("couples-offsite", "/"), false);
assert.equal(privateReturnOk("couples-offsite", "/private/kits/couples-offsite-x"), false);
const checkoutRoute = readFileSync("app/api/checkout/route.ts", "utf8");
assert.match(checkoutRoute, /grants\.privateKit && !privateReturnOk\(/, "the checkout route enforces the page rule");

/* ---------- Checks, catalogue and kits agree. ---------- */

assert.equal(PRIVATE_KITS.length, PRIVATE_TESTS.length);
for (const meta of PRIVATE_KITS) {
  const test = privateTestForKit(meta.slug);
  assert.ok(test, `${meta.slug} has a check`);
  assert.equal(test.slug, meta.test);
  const kit = privateKitBySlug(meta.slug);
  assert.ok(kit, `${meta.slug} has kit content`);
  assert.equal(kit.test, test.slug);
  assert.equal(kitPath(meta.slug), `/private/kits/${meta.slug}`);
}
assert.equal(ALL_PRIVATE_KITS.length, PRIVATE_KITS.length);

/* ---------- Every check is well formed. ---------- */

const best = (t: PrivateTest): Answers =>
  Object.fromEntries(t.questions.map((q) => [q.id, Math.max(0, q.options.findIndex((o) => !o.na && o.score === 3))]));
const lowest = (q: PrivateTest["questions"][number]) => {
  const scored = q.options.map((o, i) => ({ o, i })).filter(({ o }) => !o.na);
  return scored.reduce((m, x) => (x.o.score < m.o.score ? x : m), scored[0]).i;
};
const worst = (t: PrivateTest): Answers => Object.fromEntries(t.questions.map((q) => [q.id, q.area ? lowest(q) : 0]));

for (const t of PRIVATE_TESTS) {
  assert.equal(privateTestBySlug(t.slug), t);
  const ids = t.questions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, `${t.slug}: question ids are unique`);
  const areaIds = t.areas.map((a) => a.id);
  for (const q of t.questions) {
    assert.ok(q.options.length >= 2 && q.options.length <= 5, `${t.slug}/${q.id}: 2 to 5 options`);
    assert.equal(new Set(q.options.map((o) => o.label)).size, q.options.length, `${t.slug}/${q.id}: option labels are unique`);
    if (!q.area) {
      assert.ok(q.options.every((o) => o.score === 0 && !o.na), `${t.slug}/${q.id}: context questions are never scored`);
      continue;
    }
    assert.ok(areaIds.includes(q.area), `${t.slug}/${q.id}: area ${q.area} exists`);
    for (const o of q.options) assert.ok(Number.isInteger(o.score) && o.score >= 0 && o.score <= 3, `${t.slug}/${q.id}: score 0 to 3`);
    assert.ok(q.options.some((o) => !o.na && o.score === 3), `${t.slug}/${q.id}: has a best answer`);
    assert.ok(q.options.some((o) => !o.na && o.score <= 1), `${t.slug}/${q.id}: has a low answer`);
  }
  for (const a of areaIds) assert.ok(t.questions.filter((q) => q.area === a).length >= 2, `${t.slug}: area ${a} has 2+ questions`);
  assert.ok(t.bands.every((b, i) => i === 0 || b.min < t.bands[i - 1].min), `${t.slug}: bands run highest first`);
  assert.equal(t.bands[t.bands.length - 1].min, 0, `${t.slug}: the last band catches everything`);

  // Scoring ends where it should.
  const top = best(t);
  assert.ok(isComplete(t, top));
  assert.equal(overallScore(t, top), 1);
  assert.equal(bandOf(t, 1).id, t.bands[0].id);
  const bottom = worst(t);
  assert.ok(overallScore(t, bottom) < 0.2, `${t.slug}: worst answers score near zero`);
  assert.equal(bandOf(t, overallScore(t, bottom)).id, t.bands[t.bands.length - 1].id);
  assert.equal(isComplete(t, {}), false);
  assert.equal(lowAnswers(t, top).length, 0, `${t.slug}: best answers have no low answers`);
  assert.equal(lowAnswers(t, bottom).length, t.questions.filter((q) => q.area).length, `${t.slug}: worst answers are all low`);
  assert.ok(t.essays.length >= 1 && t.essays.every((s) => privateEssayBySlug(s)), `${t.slug}: its essays exist`);
}

// "Doesn't apply" answers leave an area out instead of scoring it zero.
{
  const t = privateTestBySlug("second-marriage-money-check")!;
  const a = best(t);
  a.m3 = 4;
  a.m5 = 4;
  const children = areaScores(t, a).find((x) => x.area.id === "children");
  assert.equal(children?.score, null);
  assert.equal(overallScore(t, a), 1, "an area that doesn't apply doesn't pull the score down");
  assert.ok(!areasWeakestFirst(t, a).some((x) => x.area.id === "children"));
}

/* ---------- Kits: every low answer has a note, every rule points at real answers. ---------- */

for (const kit of ALL_PRIVATE_KITS) {
  const t = privateTestBySlug(kit.test)!;
  const scored = t.questions.filter((q) => q.area);
  for (const q of scored) assert.ok(kit.notes[q.id]?.length > 40, `${kit.slug}: a note for ${q.id}`);
  for (const id of Object.keys(kit.notes)) assert.ok(scored.some((q) => q.id === id), `${kit.slug}: note ${id} is for a scored question`);

  const ruleIds = kit.contradictions.map((c) => c.id);
  assert.equal(new Set(ruleIds).size, ruleIds.length, `${kit.slug}: contradiction ids are unique`);
  for (const c of kit.contradictions) {
    assert.ok(c.when.length >= 2, `${kit.slug}/${c.id}: compares two answers`);
    assert.equal(new Set(c.when.map((w) => w.q)).size, c.when.length, `${kit.slug}/${c.id}: two different questions`);
    for (const w of c.when) {
      const q = t.questions.find((x) => x.id === w.q);
      assert.ok(q, `${kit.slug}/${c.id}: ${w.q} exists`);
      assert.ok(w.any.length && w.any.every((i) => Number.isInteger(i) && i >= 0 && i < q.options.length && !q.options[i].na), `${kit.slug}/${c.id}: options of ${w.q} exist`);
    }
    // It can actually fire.
    const a: Answers = { ...best(t) };
    for (const w of c.when) a[w.q] = w.any[0];
    assert.ok(ruleMatches(c, a), `${kit.slug}/${c.id}: can match`);
  }

  // One section per area, so her order covers the whole kit.
  for (const area of t.areas) assert.equal(kit.sections.filter((s) => s.area === area.id).length, 1, `${kit.slug}: one section for ${area.id}`);
  for (const s of kit.sections) assert.ok(s.area ? !s.fixed : s.fixed, `${kit.slug}/${s.id}: either an area or fixed`);
  const sectionIds = kit.sections.map((s) => s.id);
  assert.equal(new Set(sectionIds).size, sectionIds.length, `${kit.slug}: section ids are unique`);

  // Weakest area first; fixed sections stay at the ends.
  const a = best(t);
  const weakestArea = t.areas[t.areas.length - 1].id;
  for (const q of t.questions.filter((q) => q.area === weakestArea)) a[q.id] = lowest(q);
  const ordered = orderSections(kit.sections, t, a);
  assert.equal(ordered.length, kit.sections.length);
  assert.equal(ordered.find((s) => !s.fixed)?.area, weakestArea, `${kit.slug}: the weakest area comes first`);
  assert.equal(ordered[0].fixed, "start");
  assert.equal(ordered[ordered.length - 1].fixed, "end");
  assert.deepEqual(orderSections(kit.sections, t, null), kit.sections, "without a check, the kit's own order");

  // Worksheets: unique ids; a summary block has something to summarise.
  const blocks = kit.sections.flatMap((s) => s.blocks);
  const sheets = blocks.flatMap((b) => (b.kind === "worksheet" ? [b] : []));
  assert.equal(new Set(sheets.map((s) => s.id)).size, sheets.length, `${kit.slug}: worksheet ids are unique`);
  if (blocks.some((b) => b.kind === "summary")) assert.ok(sheets.some((s) => s.summary), `${kit.slug}: the summary has worksheets`);
  assert.ok(kit.sources.length >= 3, `${kit.slug}: cites its sources`);

  if (kit.timetable) {
    const areaSections = kit.sections.filter((s) => s.area).length;
    assert.equal(kit.timetable.slots.length, areaSections, `${kit.slug}: one weekend slot per area session`);
    for (const b of kit.timetable.between ?? []) assert.ok(b.afterSlot >= 0 && b.afterSlot < kit.timetable.slots.length);
  }
}

/* ---------- House rules on every word of the line. ---------- */

const strings = (v: unknown): string[] =>
  typeof v === "string" ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === "object" ? Object.values(v).flatMap(strings) : [];
const copy = [...strings(PRIVATE_TESTS), ...strings(PRIVATE_KITS), ...strings(ALL_PRIVATE_KITS), ...strings(PRIVATE_ESSAYS)];
for (const s of copy) {
  assert.ok(!/[\u2013\u2014]/.test(s), `no em or en dashes: "${s.slice(0, 80)}"`);
  assert.ok(!/clinically|proven to|guaranteed to|\bsecret formula\b/i.test(s), `no clinical or proven claims: "${s.slice(0, 80)}"`);
  assert.ok(!/only \d+ (left|spots)|hurry|ends tonight|last chance/i.test(s), `no invented urgency: "${s.slice(0, 80)}"`);
}
assert.ok(!copy.some((s) => /75% of founders/i.test(s)), "the unverified founder-regret figure stays out");

/* ---------- Essays. ---------- */

assert.equal(new Set(PRIVATE_ESSAYS.map((e) => e.slug)).size, PRIVATE_ESSAYS.length);
for (const e of PRIVATE_ESSAYS) {
  assert.ok(privateTestBySlug(e.check), `${e.slug}: its check exists`);
  assert.ok(e.metaTitle.length <= 70, `${e.slug}: meta title fits (${e.metaTitle.length})`);
  assert.ok(e.description.length >= 80 && e.description.length <= 240, `${e.slug}: description length (${e.description.length})`);
  assert.ok(e.sections.length >= 3 && e.faq.length >= 2 && e.sources.length >= 2, `${e.slug}: sections, FAQs and sources`);
  assert.ok(PRIVATE_TESTS.some((t) => t.essays.includes(e.slug)), `${e.slug}: linked from its check`);
}

/* ---------- The pivot poll's fourth reason is counted. ---------- */

assert.ok((FUNNEL_EVENTS as readonly string[]).includes("nobuy_partner"));

/* ---------- Paid text stays on the server. ---------- */

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(f) ? [p] : [];
  });
for (const file of [...walk("components"), ...walk("app"), ...walk("lib")]) {
  const src = readFileSync(file, "utf8");
  const isClient = /^\s*["']use client["']/.test(src);
  const importsKits = /from\s+["'][^"']*private\/kits(\/(?!types["'])[^"']*)?["']/.test(src);
  if (isClient) assert.ok(!importsKits, `${file}: a client file must not import the paid kits`);
}
for (const f of readdirSync("lib/private/kits")) {
  if (f === "types.ts") continue;
  assert.match(readFileSync(join("lib/private/kits", f), "utf8"), /^import "server-only";/, `lib/private/kits/${f} is server only`);
}
// The kit page checks the cookie before it renders the kit.
const kitPage = readFileSync("app/private/kits/[slug]/page.tsx", "utf8");
assert.ok(kitPage.indexOf("ownsPrivateKit(claims, slug)") < kitPage.indexOf("privateKitBySlug(slug)"), "access is checked before the kit is read");
assert.match(kitPage, /robots: \{ index: false/, "the kit page is noindex");
// The free result never shows the paid notes.
assert.ok(!/notes|contradictions/.test(readFileSync("components/private/PrivateTest.tsx", "utf8")), "the free result has no paid evidence");
assert.ok(privateKitMeta("couples-offsite"));

console.log("private: OK");
