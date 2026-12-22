import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { MANUAL_LINES, MANUAL_SLUGS, PAGES, manualCredit, manualPath, manualReturn, mixLabel } from "@/lib/manual/catalogue";
import { MANUALS, manualPreviewsFor } from "@/lib/manual/content";
import { NAME_MAX, cleanManualName, fillAll, fillText } from "@/lib/manual/fill";
import { pdfBytes, pdfName } from "@/lib/manual/pdf";
import { manualQuestions } from "@/lib/manual/questions";
import { cleanLetters, mixOf, reportRows } from "@/lib/manual/report";
import { bucketOf, comedySells } from "@/lib/monetization";
import { PRICE, pricingFaq, priceOf } from "@/lib/pricing";
import { funnelQuiz } from "@/lib/funnel/registry";
import { typeQuiz } from "@/lib/quizzes/typeQuizzes";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";

// The Owner's Manual (Dec 22, 2026): $4.99, one manual per result of four comedy quizzes.
process.env.ACCESS_TOKEN_SECRET = "test-secret-for-manual-tests";
const { mintAccessToken, ownsManual, readAccessToken } = await import("@/lib/stripe/access");

const DASH = /[\u2013\u2014]/;

// 1. Every result a quiz can give has a model and a full manual, and nothing is left over.
for (const slug of MANUAL_SLUGS) {
  const line = MANUAL_LINES[slug];
  const results = line.kind === "type" ? Object.keys(typeQuiz(slug)!.types) : funnelQuiz(slug)!.results.map((r) => r.id);
  assert.deepEqual(line.models.map((m) => m.id).sort(), [...results].sort(), `${slug}: a model for every result`);
  assert.deepEqual(Object.keys(MANUALS[slug]).sort(), [...results].sort(), `${slug}: a manual for every result`);
  assert.equal(bucketOf(slug), "pure_comedy", `${slug}: the manual is a joke product, sold on joke quizzes only`);
  assert.ok(!DASH.test(JSON.stringify(line)), `${slug}: no em or en dashes on the offer`);

  for (const [type, m] of Object.entries(MANUALS[slug])) {
    const at = `${slug}/${type}`;
    const text = JSON.stringify(m);
    assert.deepEqual(
      [m.intro.length, m.parts.length, m.specs.length, m.start.length, m.modes.length, m.lights.length, m.faults.length, m.care.length, m.never.length, m.vouchers.length, m.warranty.length],
      [2, 5, 8, 5, 4, 6, 5, 5, 5, 8, 4],
      `${at}: every section is full`
    );
    assert.ok(!DASH.test(text), `${at}: no em or en dashes`);
    assert.ok(!text.includes("$"), `${at}: no prices inside`);
    // "{his}." would print "her." for a girlfriend: a possessive always needs its noun.
    assert.ok(!/\{[hH]is\}(["'.,;:!?)]|$)/.test(text), `${at}: a possessive with no noun after it`);
    for (const who of ["he", "she"] as const) {
      const filled = JSON.stringify(fillAll(m, "Sam", who));
      assert.ok(!/[{][A-Za-z]+[}]/.test(filled.replace(/\{"|"\}/g, "")), `${at}: a token was left unfilled (${who})`);
      assert.ok(!/undefined|\bnull\b/.test(filled), `${at}: undefined text (${who})`);
    }
    for (const list of [m.specs.map((s) => s.k), m.lights.map((l) => l.says), m.vouchers.map((v) => v.title), m.modes.map((x) => x.name), m.faults.map((f) => f.fault)]) {
      assert.equal(new Set(list).size, list.length, `${at}: nothing is listed twice`);
    }
    // The free look inside is word for word what's in the paid manual.
    const p = manualPreviewsFor(slug)[type];
    assert.ok(p.lights.length === 2 && p.specs.length === 3 && p.lights.every((l) => m.lights.includes(l)) && m.vouchers.includes(p.voucher), `${at}: an honest preview`);
  }
}
assert.equal(MANUAL_SLUGS.reduce((n, s) => n + Object.keys(MANUALS[s]).length, 0), 17, "manuals, one per result (three are shared by the two dumb quizzes)");

// 2. The answers page quotes the quiz: every question has a label, every letter an answer.
for (const slug of MANUAL_SLUGS) {
  const qs = manualQuestions(slug);
  assert.ok(qs.every((q) => q.topic && q.options.length >= 3 && q.options.every((o) => o.text)), `${slug}: labels and answers`);
  assert.equal(qs.length, Object.keys(MANUAL_LINES[slug].topics).length);
  const all = "a".repeat(qs.length);
  assert.equal(cleanLetters(all.toUpperCase(), qs), all);
  assert.equal(cleanLetters(all.slice(1), qs), "", "one letter short is no answers");
  assert.equal(cleanLetters(`z${all.slice(1)}`, qs), "", "a letter with no option is no answers");
  assert.equal(cleanLetters(null, qs), "");
  assert.equal(reportRows(qs, all)[0].answer, qs[0].options[0].text);
  assert.equal(reportRows(qs, "")[0].answer, "", "without answers it prints lines to fill in by hand");
  assert.equal(mixOf(qs, all).reduce((n, m) => n + m.n, 0), qs.length);
  for (const m of mixOf(qs, all)) assert.ok(mixLabel(slug, m.t).length > 3, `${slug}: ${m.t} has a readable name`);
}

// 3. The name stays harmless whatever is typed, and nothing in it is read as a pattern.
assert.equal(cleanManualName("  <b>Josh</b>\n"), "bJoshb");
assert.equal(cleanManualName("Zoë-Mae O'Neil Jr."), "Zoë-Mae O'Neil Jr.");
assert.equal(cleanManualName("x".repeat(80)).length, NAME_MAX);
assert.equal(cleanManualName(42), "");
assert.equal(fillText("Your {name}. {He} loves {his} sofa.", "", "she"), "Your Girlfriend. She loves her sofa.");
assert.equal(fillText("{name}", "$& Co", "he"), "& Co");
assert.equal(manualCredit("what-kind-of-girlfriend-am-i", "golden", "Tom"), "Issued to Tom");
assert.equal(manualCredit("golden-retriever-or-black-cat-boyfriend", "golden", "Jess"), "Prepared by Jess");

// 4. Money: one price everywhere, sold and opened only through the manual's own page.
assert.equal(STRIPE_PRODUCTS["owners-manual"].amount, PRICE.ownersManual);
assert.equal(STRIPE_PRODUCTS["owners-manual"].displayPrice, priceOf("ownersManual"));
assert.ok(PRICE.ownersManual >= 299 && PRICE.ownersManual <= 499, "inside the comedy price band (docs/growth/CRO-PLAN.md)");
const path = manualPath("is-my-boyfriend-stupid", "weaponized");
assert.deepEqual(manualReturn(path), { slug: "is-my-boyfriend-stupid", type: "weaponized" });
assert.equal(manualReturn("/is-my-boyfriend-stupid"), null);
assert.equal(manualReturn("/owners-manual/is-he-avoidant?type=avoidant"), null);
assert.ok(!manualReturn("/owners-manual/is-my-boyfriend-stupid?type=nonsense")?.type, "an unknown result isn't sold");

const mint = (sku: Parameters<typeof mintAccessToken>[1], read?: string) => readAccessToken(mintAccessToken("cs_test", sku, null, read));
const owner = mint("owners-manual", path.slice(1));
assert.equal(ownsManual(owner, "is-my-boyfriend-stupid"), true);
assert.equal(ownsManual(owner, "is-my-girlfriend-dumb"), false, "one quiz's manual doesn't open another's");
assert.equal(owner?.premiumReport, false);
assert.deepEqual(mint("owners-manual", "is-my-boyfriend-stupid")?.reads, [], "bought off the manual's page it opens nothing");
assert.equal(ownsManual(mint("compare", "is-my-boyfriend-stupid"), "is-my-boyfriend-stupid"), false, "the roast doesn't open the manual");
assert.equal(ownsManual(mint("report-workbook-bundle", path.slice(1)), "is-my-boyfriend-stupid"), false, "nor does the Pattern Pass");
assert.equal(ownsManual(null, "is-my-boyfriend-stupid"), false);

// 5. "Do I have to pay?" on a comedy quiz says what that page really sells.
for (const slug of MANUAL_SLUGS) {
  const a = pricingFaq("pure_comedy", comedySells(slug)).a;
  assert.ok(a.includes(priceOf("ownersManual")), `${slug}: the FAQ names the manual's price`);
  assert.equal(a.includes(priceOf("compare")), MANUAL_LINES[slug].kind === "funnel", `${slug}: the 2-player roast is named only where it's sold`);
}
for (const slug of ["is-my-friend-a-pick-me", "whats-my-toxic-trait"]) {
  assert.ok(!pricingFaq("pure_comedy", comedySells(slug)).a.includes(priceOf("ownersManual")), `${slug}: no manual here`);
}

// 6. The PDF file itself: right page count, right offsets, a title that survives any name.
{
  const jpeg = new Uint8Array([0xff, 0xd8, 1, 2, 3, 0xff, 0xd9]);
  const bytes = pdfBytes(Array.from({ length: PAGES }, () => ({ jpeg, width: 10, height: 13 })), [612, 792], "The Owner's Manual: Zoë");
  const text = Buffer.from(bytes).toString("latin1");
  assert.ok(text.startsWith("%PDF-1.4") && text.trimEnd().endsWith("%%EOF"));
  assert.ok(text.includes(`/Count ${PAGES} `));
  assert.equal(text.match(/\/Type \/Page /g)?.length, PAGES);
  const start = Number(text.match(/startxref\n(\d+)/)![1]);
  assert.equal(text.slice(start, start + 4), "xref");
  const rows = text.slice(start).split("\n").filter((l) => / 00000 n /.test(l));
  assert.equal(rows.length, 3 + PAGES * 3);
  rows.forEach((row, i) => assert.ok(text.slice(Number(row.slice(0, 10))).startsWith(`${i + 1} 0 obj`), `object ${i + 1} is where the table says`));
  assert.ok(text.includes("00EB"), "ë is kept in the document title");
  assert.equal(pdfName("Zoë-Mae"), "Owners-Manual-Zoe-Mae.pdf");
  assert.equal(pdfName(""), "Owners-Manual.pdf");
}

// "Your answers stay on your phone": they never go into the address that is sent to checkout.
{
  const offer = readFileSync("components/manual/ManualOffer.tsx", "utf8");
  assert.match(offer, /returnTo=\{manualPath\(slug, type\)\}/, "checkout gets the page and the result, nothing else");
  assert.ok(!/#a=/.test(offer), "the offer puts no answers in an address");
  // Her own private link carries them after the #, and /unlocked passes only that on.
  assert.match(readFileSync("components/manual/ManualPage.tsx", "utf8"), /\$\{keep\}\$\{letters \? `#a=\$\{letters\}` : ""\}/);
  assert.match(readFileSync("app/unlocked/page.tsx", "utf8"), /\/\^#a=\[a-z\]\{1,40\}\$\//);
}

console.log("manual.test.ts passed");
