import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { FIRST_DAY, PER_DAY, pinFeed, pinPlan, pinsOut } from "../../lib/share/pinFeed";

// The feed Pinterest reads by itself (/pins.xml): a few new pins a day,
// each one opening a page that exists, and never the same pin twice.
const plan = pinPlan();
assert.ok(plan.length > 30, "a few weeks of pins");
assert.equal(new Set(plan.map((p) => p.guid)).size, plan.length, "every pin has its own guid");
assert.equal(new Set(plan.map((p) => p.link)).size, plan.length, "every pin can be told apart in the numbers");
for (const p of plan) {
  const url = new URL(p.link);
  assert.equal(url.hostname, "www.oopscupid.com", `${p.guid}: Pinterest only takes links to the claimed site`);
  const parent = url.pathname.slice(0, url.pathname.lastIndexOf("/"));
  assert.ok(existsSync(`app${url.pathname}/page.tsx`) || existsSync(`app${parent}/[slug]/page.tsx`), `${p.guid}: ${url.pathname} is not a page`);
  assert.equal(url.searchParams.get("utm_source"), "pinterest");
  assert.ok(p.title.length > 0 && p.title.length <= 100, `${p.guid}: title is ${p.title.length} characters`);
  assert.ok(p.description.length > 0 && p.description.length <= 500, `${p.guid}: description is ${p.description.length} characters`);
  assert.ok(!/christmas/i.test(p.guid), `${p.guid}: Christmas is over`);
}

const at = (day: number) => new Date(Date.parse(`${FIRST_DAY}T12:00:00Z`) + day * 86_400_000);
assert.equal(pinsOut(at(-1)).length, 0, "nothing before the first day");
assert.equal(pinsOut(at(0)).length, PER_DAY);
const [monday, tuesday] = [pinsOut(at(3)), pinsOut(at(4))];
const fresh = tuesday.filter((p) => !monday.some((m) => m.guid === p.guid));
assert.equal(fresh.length, PER_DAY, "three new ones each day");
assert.deepEqual(tuesday.slice(0, PER_DAY), fresh, "newest first");
assert.ok(pinsOut(at(400)).length > 0, "the feed is never empty after the last pin");

const feed = pinFeed(at(6));
assert.equal(feed.match(/<item>/g)?.length, pinsOut(at(6)).length);
assert.ok(!/&(?!amp;|lt;|gt;|quot;|apos;)/.test(feed), "every ampersand is escaped");
assert.equal(feed.match(/\/pins\/[a-z0-9-]+\.png/g)?.length, pinsOut(at(6)).length, "every pin has its picture, and only once");

console.log(`pin-feed.test: ok (${plan.length} pins, ${Math.ceil(plan.length / PER_DAY)} days)`);
