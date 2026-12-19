import { isFunnelSlug } from "@/lib/funnel/slugs";
import { funnelQuiz } from "@/lib/funnel/registry";
import { TICK_TESTS } from "@/lib/quizzes/tickTests";
import { TYPE_QUIZZES } from "@/lib/quizzes/typeQuizzes";
import { blurb, caption, type SixPs } from "./sixPs";
import { XMAS_KIT } from "./christmasKit";
import { HINGE_KIT } from "./hingeKit";

/**
 * THE SHARE KIT: everything needed to post a quiz on Pinterest and TikTok,
 * generated from the quiz data itself so a new quiz gets its pin, its
 * slideshow and its captions with no extra work.
 *
 * Pinterest is the one free channel where a post links straight to the
 * page and keeps sending visits for months; TikTok slideshows are where
 * the audience is. The slides only ever show the quiz's own items or
 * types, so nothing is promised that the page doesn't deliver.
 */

export const SITE = "https://www.oopscupid.com";

export type Slide =
  | { kind: "hook"; emoji: string; title: string; sub: string }
  | { kind: "list"; heading: string; lines: string[] }
  | { kind: "type"; emoji: string; title: string; line: string }
  /** `cta` replaces the plain address, e.g. a short path like oopscupid.com/bf. */
  | { kind: "end"; title: string; sub: string; cta?: string }
  /** A question she asks out loud, with the quiz's four answers. */
  | { kind: "ask"; n: string; q: string; options: { emoji: string; label: string }[] }
  /** A moment to call red or green before swiping to the verdict. */
  | { kind: "flag"; n: string; text: string }
  | { kind: "verdict"; flag: "red" | "green"; beige?: boolean; why: string }
  /** One card to screenshot and mark: 12 or 16 squares. */
  | { kind: "bingo"; name: string; items: string[] };

/** What any slideshow needs. Quiz entries add their pin on top. */
export interface Deck {
  slug: string;
  /** The page the post leads to. */
  url: string;
  title: string;
  emoji: string;
  bg: string;
  slides: Slide[];
  /** The six Ps this post states (lib/share/sixPs.ts); the caption is built from them. */
  ps: SixPs;
  /** The caption, for TikTok and Instagram alike: caption(ps, tags). */
  tiktok: string;
}

/** The ps and the caption made from them, for a deck literal. */
export function post(ps: SixPs, tags: string): { ps: SixPs; tiktok: string } {
  return { ps, tiktok: caption(ps, tags) };
}

export interface KitEntry extends Deck {
  fg: string;
  /** "Free 30-second quiz" and the like, for the pin. */
  badge: string;
  /** Four teaser lines for the pin. */
  pinLines: string[];
  /** Tick boxes or a type list on the pin. */
  pinStyle: "tick" | "type";
  /** The curiosity line under the teaser, e.g. "+ 10 more inside". */
  pinMore: string;
  pinTitle: string;
  pinDescription: string;
  /** The pin's button; "Take the quiz →" when not set. */
  pinCta?: string;
  /** Pinterest keywords for the bulk upload; the quiz defaults when not set. */
  pinKeywords?: string;
}

function spread<T>(xs: T[], n: number): T[] {
  if (xs.length <= n) return xs;
  return Array.from({ length: n }, (_, i) => xs[Math.floor((i * xs.length) / n)]);
}

/** At most `size` per slide, spread evenly so the last slide isn't a stub. */
function chunks<T>(xs: T[], size: number): T[][] {
  const pages = Math.ceil(xs.length / size);
  const out: T[][] = [];
  let at = 0;
  for (let p = 0; p < pages; p++) {
    const take = Math.ceil((xs.length - at) / (pages - p));
    out.push(xs.slice(at, at + take));
    at += take;
  }
  return out;
}

const TICK_TAGS = "#relationshiptok #datingadvice #redflags #quiz";
const TYPE_TAGS = "#relationshiptok #quiz #datingadvice #personalityquiz";

function tickPs(t: (typeof TICK_TESTS)[number], process: string): SixPs {
  return {
    hook: `${t.question} ${t.emoji}`,
    people: "If this has been on your mind",
    cta: "count how many are true and comment your number 👇",
    product: `Take the "${t.short || t.question}" quiz`,
    place: `oopscupid.com/${t.slug}`,
    process,
    price: "Free, result on screen, no sign-up",
  };
}

function typePs(x: (typeof TYPE_QUIZZES)[number]): SixPs {
  const minutes = Math.max(1, Math.round((x.questions.length * 10) / 60));
  return {
    hook: `${x.title} ${x.emoji}`,
    people: "If you're curious what you bring to a relationship",
    cta: "comment which one you are, then tag a friend 👇",
    product: `Take the "${x.title.replace(/[?!.]+$/, "")}" quiz`,
    place: `oopscupid.com/${x.slug}`,
    process: `${x.questions.length} questions, about ${minutes} minute${minutes === 1 ? "" : "s"}`,
    price: "Free, no sign-up",
  };
}

function tickEntry(t: (typeof TICK_TESTS)[number]): KitEntry {
  const seconds = t.items.length <= 12 ? 30 : 40;
  // These pages now run the 12-question quiz (lib/funnel): say so on the pin.
  const funnel = isFunnelSlug(t.slug) ? funnelQuiz(t.slug) : undefined;
  const length = funnel ? "Free 2-minute quiz" : `Free ${seconds}-second quiz`;
  const url = `${SITE}/${t.slug}`;
  const pages = chunks(t.items.map((i) => i.text), 4);
  return {
    slug: t.slug,
    url,
    title: t.question,
    emoji: t.emoji,
    bg: t.bg,
    fg: t.fg,
    badge: length,
    pinLines: spread(t.items, 4).map((i) => i.text),
    pinStyle: "tick",
    pinMore: `+ ${t.items.length - 4} more inside. How many are true?`,
    slides: [
      { kind: "hook", emoji: t.emoji, title: t.question, sub: "Count the ones that are true 👇 be honest" },
      ...pages.map((lines, k) => ({ kind: "list" as const, heading: `${k + 1}/${pages.length}`, lines })),
      { kind: "end", title: "How many did you get?", sub: "Comment your number 👇 The full quiz is free:" },
    ],
    ...post(tickPs(t, funnel ? "12 questions, about 2 minutes" : `${t.items.length} quick taps, about ${seconds} seconds`), TICK_TAGS),
    pinTitle: `${t.question} ${length}`.slice(0, 100),
    pinDescription: `${funnel?.seo?.metaDescription ?? t.seo.description} ${blurb(tickPs(t, funnel ? "12 questions, about 2 minutes" : `${t.items.length} quick taps, about ${seconds} seconds`))}`.slice(0, 500),
  };
}

function typeEntry(x: (typeof TYPE_QUIZZES)[number]): KitEntry {
  const url = `${SITE}/${x.slug}`;
  const types = Object.values(x.types);
  return {
    slug: x.slug,
    url,
    title: x.title,
    emoji: x.emoji,
    bg: x.bg,
    fg: x.fg,
    badge: `Free quiz · ${x.questions.length} questions`,
    pinLines: spread(types, 4).map((t) => `${t.emoji} ${t.title}`),
    pinStyle: "type",
    pinMore: types.length > 4 ? `+ ${types.length - 4} more. Which one are you?` : "Which one are you?",
    slides: [
      { kind: "hook", emoji: x.emoji, title: x.title, sub: "Swipe and tell me which one you are →" },
      ...types.map((t) => ({ kind: "type" as const, emoji: t.emoji, title: t.title, line: t.line })),
      { kind: "end", title: "Which one are you?", sub: "Take the free quiz and find out for sure:" },
    ],
    ...post(typePs(x), TYPE_TAGS),
    // "What's your toxic trait? Free quiz", "Quick attachment style quiz (free)".
    pinTitle: (/[?!.]$/.test(x.title) ? `${x.title} Free quiz` : /quiz$/i.test(x.title) ? `${x.title} (free)` : `${x.title}: free quiz`).slice(0, 100),
    pinDescription: `${x.seo.description} ${blurb(typePs(x))}`.slice(0, 500),
  };
}

/** Christmas first until it's over (Dec 4), then the Hinge pages for the January rush (Dec 18), then type quizzes: they're the most shareable thing on the site. */
export const KIT: KitEntry[] = [...XMAS_KIT, ...HINGE_KIT, ...TYPE_QUIZZES.map(typeEntry), ...TICK_TESTS.map(tickEntry)];

export function kitEntry(slug: string) {
  return KIT.find((k) => k.slug === slug);
}
