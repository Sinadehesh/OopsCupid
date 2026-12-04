import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { CHRISTMAS_PAGES, freeGiftIdeas, giftCount, letterTemplates, messageCount, messageGroups, type Who } from "../../lib/seo/christmas";

// The Christmas search pages (Dec 4, 2026): every page exists, reads right
// for a boyfriend and a girlfriend, and its title tells the truth.
const WHO: Who[] = ["boyfriend", "girlfriend"];
const dash = /[–—]/;
const badVerb = /\b(he|she) (choose|guess|read|want|love|open|see|make|take|send|get)\b/i;

const allText = (who: Who) => [
  ...messageGroups(who).flatMap((g) => [g.title, g.intro, ...g.messages]),
  ...letterTemplates(who).flatMap((l) => [l.title, l.when, l.body]),
  ...freeGiftIdeas(who).flatMap((g) => g.ideas.flatMap((i) => [i.title, i.how])),
];

for (const who of WHO) {
  for (const t of allText(who)) {
    assert.ok(!/\{\w+\}/.test(t), `${who}: unfilled placeholder in "${t.slice(0, 60)}"`);
    assert.ok(!dash.test(t), `${who}: en or em dash in "${t.slice(0, 60)}"`);
    assert.ok(!badVerb.test(t), `${who}: verb doesn't agree in "${t.slice(0, 80)}"`);
  }
  const other = who === "boyfriend" ? /\bgirlfriend\b/i : /\bboyfriend\b/i;
  for (const t of allText(who)) assert.ok(!other.test(t), `${who} page mentions the other: "${t.slice(0, 60)}"`);
}

for (const p of CHRISTMAS_PAGES) {
  assert.ok(existsSync(`app/${p.slug}/page.tsx`), `${p.slug}: page file missing`);
  assert.ok(p.seoTitle.length <= 75, `${p.slug}: title too long (${p.seoTitle.length})`);
  assert.ok(p.description.length <= 160, `${p.slug}: description too long for the snippet (${p.description.length})`);
  assert.ok(p.faq.length >= 3, `${p.slug}: needs at least 3 FAQs`);
  for (const t of [p.seoTitle, p.description, p.h1, p.answer, ...p.faq.flatMap((f) => [f.q, f.a])]) {
    assert.ok(!dash.test(t), `${p.slug}: en or em dash`);
    assert.ok(!/\{\w+\}/.test(t), `${p.slug}: unfilled placeholder`);
    assert.ok(!badVerb.test(t), `${p.slug}: verb doesn't agree in "${t.slice(0, 80)}"`);
  }
  // Counts in titles are the real counts.
  if (p.kind === "messages" && p.who) assert.ok(p.seoTitle.includes(String(messageCount(p.who))), `${p.slug}: message count`);
  if (p.kind === "gifts" && p.who) assert.ok(p.seoTitle.includes(String(giftCount(p.who))), `${p.slug}: gift count`);
  if (p.kind === "letter" && p.who) assert.equal(letterTemplates(p.who).length, 5, `${p.slug}: "5 templates"`);
}
assert.equal(new Set(CHRISTMAS_PAGES.map((p) => p.slug)).size, CHRISTMAS_PAGES.length, "slugs are unique");

console.log(`christmas.test: ok (${CHRISTMAS_PAGES.length} pages)`);
