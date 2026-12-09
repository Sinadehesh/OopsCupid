import assert from "node:assert/strict";
import { PAID, planPreviewFor } from "../../lib/funnel/paid";
import { funnelQuiz } from "../../lib/funnel/registry";
import type { FunnelSlug } from "../../lib/funnel/slugs";

// The paywall's 7-day plan preview (Dec 8, 2026): every result of every funnel
// quiz gets one, and it shows Day 1 in full and Days 2 to 7 by title only.
for (const slug of Object.keys(PAID) as FunnelSlug[]) {
  const quiz = funnelQuiz(slug)!;
  const previews = planPreviewFor(slug);
  for (const r of quiz.results) {
    const p = previews[r.id];
    const book = PAID[slug].playbooks[r.id];
    assert.ok(p, `${slug}/${r.id} has a plan preview`);
    assert.equal(p.name, book.litmusName);
    assert.equal(p.later.length, 6, `${slug}/${r.id}: Days 2 to 7 by title`);
    assert.equal(new Set(p.later).size, p.later.length, `${slug}/${r.id}: day titles are unique`);
    const day1 = book.litmus.find((d) => d.day === 1)!;
    assert.deepEqual(p.first, { title: day1.title, action: day1.action });

    // Nothing else of the paid plan rides along: no "watch" notes, no later actions.
    const shipped = JSON.stringify(p);
    for (const d of book.litmus) {
      assert.ok(!shipped.includes(d.watch), `${slug}/${r.id}: Day ${d.day}'s watch note stays paid`);
      if (d.day !== 1) assert.ok(!shipped.includes(d.action), `${slug}/${r.id}: Day ${d.day}'s action stays paid`);
    }
    for (const para of book.whatsHappening) assert.ok(!shipped.includes(para), `${slug}/${r.id}: the write-up stays paid`);
  }
}

console.log("plan-preview.test: ok");
