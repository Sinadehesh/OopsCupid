import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { PLAYS } from "../../lib/share/plays";
import { TEST_DECKS } from "../../lib/share/testDecks";
import { KIT } from "../../lib/share/kit";
import { caption, sixPsProblems } from "../../lib/share/sixPs";

// Every reel, slideshow and pin states all six marketing Ps (owner's rule,
// Dec 4, 2026): people, product, price, place, promotion, process.
const config = readFileSync("next.config.mjs", "utf8");
const shortLinks = new Set([...config.matchAll(/source:\s*"\/([a-z0-9-]+)"/g)].map((m) => m[1]));
const pageExists = (path: string) => shortLinks.has(path) || existsSync(`app/${path}/page.tsx`);

const decks = [...TEST_DECKS, ...PLAYS, ...KIT];
assert.ok(decks.length > 30, "all decks loaded");
for (const d of decks) {
  assert.deepEqual(sixPsProblems(d.ps), [], `${d.slug}: missing ${sixPsProblems(d.ps).join("; ")}`);
  const path = d.ps.place.replace(/^oopscupid\.com\//, "");
  assert.ok(pageExists(path), `${d.slug}: ${d.ps.place} is not a page or short link`);
  // The caption is built from the six, so all of them reach the post.
  for (const part of [d.ps.hook, d.ps.place]) assert.ok(d.tiktok.includes(part), `${d.slug}: caption lost "${part}"`);
  assert.ok(d.tiktok.startsWith(d.ps.hook), `${d.slug}: the hook must be the first line`);
  assert.ok(d.tiktok.length <= 2200, `${d.slug}: caption over TikTok's 2,200 characters`);
  assert.ok(!/[–—]/.test(d.tiktok), `${d.slug}: no en or em dashes in copy`);
}
for (const k of KIT) {
  assert.ok(k.pinDescription.includes(k.ps.place), `${k.slug}: the pin names its page`);
  assert.ok(/free/i.test(k.pinDescription), `${k.slug}: the pin says it's free`);
}

// The checker itself catches each missing P.
const good = TEST_DECKS[0].ps;
assert.deepEqual(sixPsProblems(good), []);
assert.equal(sixPsProblems({ ...good, place: "oopscupid.com" }).length, 1, "domain alone is not a place");
assert.equal(sixPsProblems({ ...good, price: "No sign-up" }).length, 1, "price must be stated");
assert.equal(sixPsProblems({ ...good, process: "Quick" }).length, 1, "process needs how long");
assert.equal(sixPsProblems({ ...good, people: "Everyone" }).length, 1, "people must address her");
assert.ok(caption(good, "#x").endsWith("#x"));

console.log(`six-ps.test: ok (${decks.length} posts)`);
