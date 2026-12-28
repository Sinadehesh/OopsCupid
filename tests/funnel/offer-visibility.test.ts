import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { deckEnabled } from "@/lib/replies/solo";
import { products } from "@/lib/productMenu";
import { PRICE } from "@/lib/pricing";
import { kitBySlug } from "@/lib/kits";
import { isManualSlug } from "@/lib/manual/catalogue";
import { compareKindOf } from "@/lib/monetization";
import { funnelQuiz } from "@/lib/funnel/registry";
import { tickTestBySlug } from "@/lib/quizzes/tickTests";
import { FUNNEL_EVENTS } from "@/lib/funnelCount";

// Each standalone product gets a distinct route to its own offer. The three
// combinations below are only available once a base product has been selected.
const addOns = new Set(["tacticalScripts", "reportProgramme", "reportFirstDate"]);
assert.equal(products.some(p => p.price === "replyDeck"), deckEnabled);
if (!deckEnabled) addOns.add("replyDeck");
assert.deepEqual(products.map(p => p.price).sort(), Object.keys(PRICE).filter(k => !addOns.has(k)).sort());
assert.equal(new Set(products.map(p => p.href)).size, products.length);
for (const { href, price } of products) {
  const [path, anchor] = href.split("#");
  const slug = path.slice(1);
  const page = `app/${slug}/page.tsx`;
  if (path.startsWith("/kits/")) assert.ok(kitBySlug(slug.slice(5)), href);
  else assert.ok(existsSync(page), href);
  if (anchor) assert.ok(readFileSync(page, "utf8").includes(`id="${anchor}"`), href);
  if (price === "ownersManual") assert.ok(isManualSlug(slug));
  if (price === "compare") assert.ok(compareKindOf(slug));
  if (price === "tactical") assert.equal(funnelQuiz(slug)?.bucket, "relatable_pain");
  if (price === "quickRead") {
    assert.ok(!funnelQuiz(slug));
    const test = tickTestBySlug(slug);
    assert.ok(test && test.bucket !== "pure_comedy", "Only non-comedy checklists offer a personal read");
  }
}

assert.ok(FUNNEL_EVENTS.includes("products_open"));
assert.ok(FUNNEL_EVENTS.includes("product_select"));
const menu = readFileSync("components/offers/ProductMenu.tsx", "utf8");
assert.ok(!menu.includes("paywall_cta_seen"), "Browsing products is not a purchase button view");
const engine = readFileSync("components/funnel/QuizEngine.tsx", "utf8");
assert.match(engine, /id="result-title"[\s\S]*renderOffer\(\{ answers, result, score \}\)[\s\S]*renderSharing\(\{/);
assert.match(engine, /ref=\{ctaRef\}[\s\S]*Preview the scorecard and plan/);
assert.ok(!engine.includes("shouldAutoAsk"));
assert.ok(!readFileSync("components/email/EmailPopup.tsx", "utf8").includes("shouldAutoAsk"));
