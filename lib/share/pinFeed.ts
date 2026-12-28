import { KIT, SITE, type KitEntry } from "./kit";
import { XMAS_KIT } from "./christmasKit";
import { soloPins } from "./soloPins";

/**
 * THE PIN FEED (/pins.xml): Pinterest reads this address by itself, about
 * once a day, and turns every new entry into a pin. So the pins go out
 * daily with nobody uploading anything.
 *
 * How it stays daily: the list below is in a fixed order and three more
 * entries come out each day from FIRST_DAY. Nothing already out ever
 * changes its guid, because Pinterest would pin it a second time.
 * New quizzes join at the end by themselves; never reorder FIRST.
 */
export const FIRST_DAY = "2026-12-28";
export const PER_DAY = 3;
/** Pinterest only needs the newest entries; a short feed also keeps a late start from posting everything at once. */
const KEEP_DAYS = 7;

/** The pages people from Pinterest already stay on (Google Analytics, December 2026) and the quizzes our films are about. */
const FIRST = [
  "golden-retriever-or-black-cat-boyfriend",
  "am-i-avoidant",
  "decode-his-text",
  "what-kind-of-girlfriend-am-i",
  "is-he-avoidant",
  "is-my-friend-a-pick-me",
];

export interface FeedPin {
  guid: string;
  title: string;
  description: string;
  link: string;
  image: string;
  out: Date;
}

type Source = { slug: string; title: string; description: string; url: string; campaign: string };

function sources(): Source[] {
  const christmas = new Set(XMAS_KIT.map((k) => k.slug));
  const quiz = (k: KitEntry): Source => ({ slug: k.slug, title: k.pinTitle, description: k.pinDescription, url: k.url, campaign: "pins" });
  const all = KIT.filter((k) => !christmas.has(k.slug)).map(quiz);
  const first = FIRST.flatMap((slug) => all.filter((k) => k.slug === slug));
  const rest = all.filter((k) => !FIRST.includes(k.slug));
  const solo = soloPins.map((p): Source => ({ slug: p.slug, title: p.pinTitle, description: p.pinDescription, url: p.url, campaign: "solo" }));
  // One hand-written pin, then two quiz pins, until the hand-written ones run out.
  const quizzes = [...first, ...rest];
  const mixed: Source[] = [];
  while (solo.length || quizzes.length) mixed.push(...solo.splice(0, 1), ...quizzes.splice(0, 2));
  return mixed;
}

/** Every pin with the moment it comes out, oldest first. */
export function pinPlan(): FeedPin[] {
  const start = Date.parse(`${FIRST_DAY}T06:00:00Z`);
  return sources().map((s, i) => ({
    guid: `oopscupid-pin-${s.slug}`,
    title: s.title,
    description: s.description,
    link: `${s.url}?utm_source=pinterest&utm_medium=organic_social&utm_campaign=${s.campaign}&utm_content=${s.slug}`,
    image: `${SITE}/pins/${s.slug}.png`,
    // Three a day, a minute apart so that readers keep their order.
    out: new Date(start + Math.floor(i / PER_DAY) * 86_400_000 + (i % PER_DAY) * 60_000),
  }));
}

/** What the feed shows at a moment: the last days' pins, newest first. After the last pin it keeps showing the last ones. */
export function pinsOut(now: Date): FeedPin[] {
  return pinPlan().filter((p) => p.out <= now).slice(-KEEP_DAYS * PER_DAY).reverse();
}

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export function pinFeed(now: Date): string {
  const items = pinsOut(now).map((p) => `    <item>
      <title>${xml(p.title)}</title>
      <description>${xml(p.description)}</description>
      <link>${xml(p.link)}</link>
      <guid isPermaLink="false">${xml(p.guid)}</guid>
      <pubDate>${p.out.toUTCString()}</pubDate>
      <enclosure url="${xml(p.image)}" length="0" type="image/png" />
      <media:content url="${xml(p.image)}" medium="image" type="image/png" />
    </item>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>OopsCupid: free relationship quizzes</title>
    <link>${SITE}</link>
    <description>Free relationship and friendship quizzes with the result on screen.</description>
    <language>en-us</language>
    <atom:link href="${SITE}/pins.xml" rel="self" type="application/rss+xml" />
${items.join("\n")}
  </channel>
</rss>
`;
}
