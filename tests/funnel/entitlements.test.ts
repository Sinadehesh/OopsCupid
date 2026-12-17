import assert from "node:assert/strict";
import { PRICE } from "../../lib/pricing";

// mintAccessToken signs with ACCESS_TOKEN_SECRET; a throwaway value is enough here.
process.env.ACCESS_TOKEN_SECRET = "test-secret-for-entitlement-tests";

const { mintAccessToken, readAccessToken, canRead } = await import("../../lib/stripe/access");

const reads = (sku: Parameters<typeof mintAccessToken>[1], slug?: string, existing?: string[]) => {
  const prev = existing ? readAccessToken(mintAccessToken("cs_prev", "quick-read", null, undefined)) : null;
  if (prev && existing) prev.reads = existing;
  return readAccessToken(mintAccessToken("cs_test", sku, prev, slug))?.reads ?? [];
};

// A funnel breakdown is recorded for its own quiz page only, under its own key.
assert.deepEqual(reads("breakdown", "is-he-avoidant"), ["is-he-avoidant:breakdown"]);
assert.deepEqual(reads("breakdown-scripts", "is-my-boyfriend-stupid").sort(), ["is-my-boyfriend-stupid:breakdown", "is-my-boyfriend-stupid:scripts"]);
assert.deepEqual(reads("scripts", "is-my-friend-a-pick-me"), ["is-my-friend-a-pick-me:scripts"]);

// It can never open a Quick Read, a guide or a non-funnel page, even with a crafted returnTo.
assert.deepEqual(reads("breakdown", "is-he-a-player"), [], "breakdown on a tap-test page records nothing");
assert.deepEqual(reads("breakdown", "guides/some-guide"), [], "breakdown on a guide records nothing");
assert.deepEqual(reads("scripts", "is-he-a-player"), [], "scripts on a tap-test page records nothing");
const claims = readAccessToken(mintAccessToken("cs_x", "breakdown", null, "is-he-avoidant"));
assert.equal(canRead(claims, "is-he-avoidant"), false, "the breakdown does not unlock the Quick Read on the same slug");
assert.equal(claims?.premiumReport, false);

// The existing products behave exactly as before.
assert.deepEqual(reads("quick-read", "is-he-a-player"), ["is-he-a-player"]);
assert.deepEqual(reads("guide", "guides/some-guide"), ["guides/some-guide"]);
assert.deepEqual(reads("guide", "is-he-a-player"), [], "a guide still cannot open a test read");

// A single programme opens only that programme; the kit opens the kit.
const { ownsProgramme } = await import("../../lib/stripe/access");
assert.deepEqual(reads("programme", "workbook/hold-steady"), ["programmes/hold-steady"]);
const prog = readAccessToken(mintAccessToken("cs_p", "programme", null, "workbook/loving-someone-who-pulls-away"));
assert.equal(ownsProgramme(prog, "loving-someone-who-pulls-away"), true);
assert.equal(ownsProgramme(prog, "earned-security"), false, "one programme does not open another");
assert.equal(prog?.workbook, false);
assert.deepEqual(reads("programme", "is-he-avoidant"), [], "a programme bought off a programme page records nothing");
assert.deepEqual(reads("first-date-kit", "kits/first-date-kit"), ["kits/first-date-kit"]);
const bundle = readAccessToken(mintAccessToken("cs_k", "report-first-date", null, "attraction-patterns/premium"));
assert.equal(bundle?.premiumReport, true);
assert.ok(bundle?.reads?.includes("kits/first-date-kit"));

// The $30 upgrade grants what the Pattern Pass grants.
const up = readAccessToken(mintAccessToken("cs_u", "pass-upgrade", prog, undefined));
assert.equal(up?.workbook, true);
assert.equal(up?.premiumReport, true);
assert.equal(ownsProgramme(up, "earned-security"), true, "after the upgrade every programme is open");

// Report + programme ($29.99): every in-depth report, plus the one programme
// the checkout recorded (verify passes "workbook/<slug>" as the read slug).
const rp = readAccessToken(mintAccessToken("cs_rp", "report-programme", null, "workbook/after-the-doubt"));
assert.equal(rp?.premiumReport, true);
assert.equal(rp?.workbook, false, "the bundle is one programme, not the Pass");
assert.equal(ownsProgramme(rp, "after-the-doubt"), true);
assert.equal(ownsProgramme(rp, "earned-security"), false);
assert.deepEqual(reads("report-programme", "is-he-cheating/premium"), [], "without a recorded programme it opens no programme");

// No route to the Pass costs more than the $49 Pass.
const { passUpgradeAmount, STRIPE_PRODUCTS } = await import("../../lib/stripe/products");
const pass = STRIPE_PRODUCTS["report-workbook-bundle"].amount ?? 4900;
const P = STRIPE_PRODUCTS;
assert.equal(passUpgradeAmount({}), null, "nothing owned, no upgrade");
assert.ok(P.programme.amount! + passUpgradeAmount({ programme: true })! <= pass);
assert.ok(P["premium-report"].amount! + passUpgradeAmount({ premiumReport: true })! <= pass);
assert.ok(P["report-programme"].amount! + passUpgradeAmount({ premiumReport: true, programme: true })! <= pass);
assert.ok(P["report-programme"].amount! < P["premium-report"].amount! + P.programme.amount!, "the bundle is cheaper than the two apart");
assert.equal(P.breakdown.amount, PRICE.tactical);
assert.equal(P.compare.amount, PRICE.compare);
assert.equal(P["breakdown-scripts"].amount, P.breakdown.amount! + P.scripts.amount!, "breakdown + scripts is the two prices added");

// Dollars everywhere since Dec 8, 2026: every product is charged inline in
// CURRENCY, and the price the page shows is the amount Stripe charges.
const { CURRENCY, priceLabel } = await import("../../lib/stripe/products");
assert.equal(CURRENCY, "usd");
for (const p of Object.values(P)) {
  assert.ok(Number.isInteger(p.amount) && p.amount > 0, `${p.sku} has an inline amount`);
  assert.equal(p.displayPrice, priceLabel(p.amount), `${p.sku} shows what it charges`);
  assert.equal("priceId" in p, false, `${p.sku} uses no dashboard Price (those are in euros)`);
}

// Purchases add up.
assert.deepEqual(reads("scripts", "is-he-avoidant", ["is-he-avoidant:breakdown"]).sort(), ["is-he-avoidant:breakdown", "is-he-avoidant:scripts"]);

console.log("entitlements.test: ok");
