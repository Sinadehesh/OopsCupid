import assert from "node:assert/strict";
import { FUNNEL_NEXT, QUICK_TESTS } from "../../lib/quizzes/tickTests";
import { isFunnelSlug } from "../../lib/funnel/slugs";

// Dec 8, 2026 (docs/growth/PANEL.md): after a 40-second test, "Up next" is the
// 12-question quiz on the same question. Every pair must point at real pages.
const quick = new Set(QUICK_TESTS.map((t) => t.slug));
for (const [from, to] of Object.entries(FUNNEL_NEXT)) {
  assert.ok(quick.has(from), `${from} is a 40-second test`);
  assert.ok(isFunnelSlug(to), `${to} is a funnel quiz`);
  assert.ok(quick.has(to), `${to} has a Next up card (emoji, colour, name)`);
  assert.notEqual(from, to);
}

console.log("routing.test: ok");
