import assert from "node:assert/strict";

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
assert.equal(canRead(claims, "is-he-avoidant"), false, "the €1.99 breakdown does not unlock the €2.99 Quick Read on the same slug");
assert.equal(claims?.premiumReport, false);

// The existing products behave exactly as before.
assert.deepEqual(reads("quick-read", "is-he-a-player"), ["is-he-a-player"]);
assert.deepEqual(reads("guide", "guides/some-guide"), ["guides/some-guide"]);
assert.deepEqual(reads("guide", "is-he-a-player"), [], "a guide still cannot open a test read");

// Purchases add up.
assert.deepEqual(reads("scripts", "is-he-avoidant", ["is-he-avoidant:breakdown"]).sort(), ["is-he-avoidant:breakdown", "is-he-avoidant:scripts"]);

console.log("entitlements.test: ok");
