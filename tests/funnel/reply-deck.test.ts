import assert from "node:assert/strict";
import { BUCKET_BY_SLUG } from "@/lib/bucketMap";
import { FUNNEL_EVENTS } from "@/lib/funnelCount";
import { MANUAL_SLUGS } from "@/lib/manual/catalogue";
import { PRICE, priceOf } from "@/lib/pricing";
import { DECK_READ, deckPath, isDeckPath, quizTopic, topicIds, topics } from "@/lib/replies/catalogue";
import { deckEnabled, soloGuide } from "@/lib/replies/solo";
import { GUIDES } from "@/lib/guides/guides";
import { parseDeck } from "@/lib/replies/deck";
import { sixPsProblems } from "@/lib/share/sixPs";
import { soloPins } from "@/lib/share/soloPins";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";
import { readSlugFor } from "@/lib/stripe/readSlug";

process.env.ACCESS_TOKEN_SECRET = "test-secret-for-deck-tests";
const { mintAccessToken, readAccessToken } = await import("@/lib/stripe/access");

const comedy = Object.keys(BUCKET_BY_SLUG).filter(s => BUCKET_BY_SLUG[s] === "pure_comedy");
assert.deepEqual([...MANUAL_SLUGS, ...Object.keys(quizTopic)].sort(), comedy.sort());
for (const [slug, topic] of Object.entries(quizTopic)) {
  assert.ok(topicIds.includes(topic));
  const guide = soloGuide(slug);
  assert.ok(guide && GUIDES.some(g => g.slug === guide.slug && g.sections.length > 1), slug);
}
assert.equal(STRIPE_PRODUCTS["reply-deck"].amount, PRICE.replyDeck);
assert.equal(priceOf("replyDeck"), "$2.99");
assert.equal(topicIds.length, 6);
const fixture = Object.fromEntries(topicIds.map(t => [t, Array.from({ length: 4 }, (_, n) => ({
  title: n === 0 ? topics[t].scene : t + n,
  replies: [0, 1, 2].map(i => n === 0 && i === 1 ? topics[t].line : t + n + i),
}))]));
for (const bad of [undefined, "{", "{}", JSON.stringify({ ...fixture, mixed: [] })]) {
  assert.equal(parseDeck(bad), null);
}
const deck = parseDeck(process.env.REPLY_DECK_V1 ?? JSON.stringify(fixture));
assert.ok(deck);
assert.equal(new Set(Object.values(deck).flat().map(s => s.title)).size, 24);
const lines = Object.values(deck).flat().flatMap(s => s.replies);
assert.equal(lines.length, 72);
assert.equal(new Set(lines.map(s => s.trim()).filter(Boolean)).size, 72);

const previous = readAccessToken(mintAccessToken("cs_previous", "quick-read", null, "is-he-a-player"));
assert.ok(!previous?.reads?.includes(DECK_READ));
assert.ok(isDeckPath("/reply-deck"));
for (const topic of topicIds) {
  assert.equal(deck[topic].length, 4);
  assert.equal(deck[topic][0].title, topics[topic].scene);
  assert.equal(deck[topic][0].replies[1], topics[topic].line);
  const returnTo = deckPath(topic);
  assert.ok(isDeckPath(returnTo));
  const read = readSlugFor({ metadata: { sku: "reply-deck", returnTo } });
  assert.equal(read, "reply-deck");
  // Verification and restoration both derive the same grant regardless of selected topic.
  for (const before of [null, previous]) {
    const access = readAccessToken(mintAccessToken("cs_deck", "reply-deck", before, read));
    assert.deepEqual(access?.reads, [...(before?.reads ?? []), DECK_READ]);
    assert.equal(access?.premiumReport, false);
  }
}
for (const bad of ["/", "//example.com", "/reply-deck?topic=other", "/reply-deck?topic=plans&other=1"]) {
  assert.equal(isDeckPath(bad), false);
}
assert.deepEqual(readAccessToken(mintAccessToken("cs_bad", "reply-deck", null, "other"))?.reads ?? [], []);
assert.equal(soloPins.length, 10);
assert.equal(new Set(soloPins.map(p => p.slug)).size, 10);
for (const pin of soloPins) {
  const url = new URL(pin.link);
  assert.deepEqual(sixPsProblems(pin.ps), [], pin.slug);
  assert.equal(url.origin, "https://www.oopscupid.com");
  assert.equal(url.pathname, "/" + pin.quiz);
  assert.equal(url.searchParams.get("utm_campaign"), "solo");
  assert.equal(url.searchParams.get("utm_source"), "pinterest");
  assert.equal(url.searchParams.get("utm_content"), pin.slug);
  assert.ok(pin.pinDescription.includes(priceOf(pin.gift ? "ownersManual" : deckEnabled ? "replyDeck" : "guide")));
  if (pin.gift) assert.ok(MANUAL_SLUGS.some(s => s === pin.quiz));
  else assert.equal(pin.answer, topics[quizTopic[pin.quiz]].line);
}
for (const step of ["offer_session", "checkout_ready", "checkout_failed", "pin_landing"] as const) {
  assert.ok(FUNNEL_EVENTS.includes(step));
}
