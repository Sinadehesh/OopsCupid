import assert from "node:assert/strict";
import { isOtherStoreCheckout } from "../../lib/stripe/otherStores";

// Gilded Alibi checkouts (its Payment Link copies this metadata onto every session) are skipped.
assert.equal(isOtherStoreCheckout({ metadata: { product: "twelfth-chime" } }), true);

// OopsCupid's own checkouts, the donate link (no metadata) and anything unknown are still recorded.
assert.equal(isOtherStoreCheckout({ metadata: { sku: "breakdown", returnTo: "/is-he-avoidant" } }), false);
assert.equal(isOtherStoreCheckout({ metadata: {} }), false);
assert.equal(isOtherStoreCheckout({ metadata: null }), false);
assert.equal(isOtherStoreCheckout({ metadata: { product: "something-else" } }), false);

console.log("other-stores: ok");
