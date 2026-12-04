/**
 * THE 6 Ps (owner's rule, Dec 4, 2026): every post, caption and pin says
 * all six marketing Ps, so a stranger who sees one post knows who it's
 * for, what it is, what it costs, where to get it, why to act now and how
 * it works. A post that leaves one out loses the people it didn't answer.
 *
 *   People     who it's for, said to her ("If he's warm one day and gone the next")
 *   Product    what she gets, as an action ("Take the \"Is he avoidant?\" test")
 *   Price      always stated ("Free, no sign-up")
 *   Place      the exact page, never just the domain ("oopscupid.com/avoidant")
 *   Promotion  the hook (first line) and one call to action ("comment your number 👇")
 *   Process    how it works and how long ("12 everyday moments, about 3 minutes")
 *
 * tests/funnel/six-ps.test.ts checks every reel and pin against these rules.
 * The written guide is docs/growth/SIX-PS.md.
 */
export interface SixPs {
  people: string;
  product: string;
  price: string;
  place: string;
  /** Promotion, part 1: the first line. */
  hook: string;
  /** Promotion, part 2: the one thing to do now. */
  cta: string;
  process: string;
}

const trimEnd = (s: string) => s.trim().replace(/[.\s]+$/, "");

/** The caption, for TikTok and Instagram alike: hook, who + action, what + where, how + price, tags. */
export function caption(p: SixPs, tags: string): string {
  return [
    p.hook.trim(),
    `${trimEnd(p.people)}: ${p.cta.trim()}`,
    `${trimEnd(p.product)}: ${p.place.trim()}`,
    `${trimEnd(p.process)}. ${trimEnd(p.price)}.`,
    tags.trim(),
  ].join("\n\n");
}

/** A short version for pins and bios, without the hook or tags. */
export function blurb(p: SixPs): string {
  const product = trimEnd(p.product);
  return `${trimEnd(p.people)}: ${product.charAt(0).toLowerCase()}${product.slice(1)} at ${p.place}. ${trimEnd(p.process)}. ${trimEnd(p.price)}.`;
}

/** What a post is missing, in plain words. Empty when all six are there. */
export function sixPsProblems(p: SixPs): string[] {
  const out: string[] = [];
  if (!/\b(if|you|your|you're)\b/i.test(p.people) || p.people.trim().length < 12) out.push("People: say who it's for, to her (\"If you…\")");
  if (p.product.trim().length < 8) out.push("Product: say what she gets");
  if (!/\bfree\b/i.test(p.price)) out.push("Price: say it's free (or the price)");
  if (!/^oopscupid\.com\/[a-z0-9-]+$/.test(p.place.trim())) out.push("Place: give the exact page, e.g. oopscupid.com/avoidant");
  if (p.hook.trim().length < 8) out.push("Promotion: a hook for the first line");
  if (!/\b(comment|take|send|count|tap|make|share|tag|screenshot|ask|call|tell|save)\b/i.test(p.cta)) out.push("Promotion: one clear call to action");
  if (!/\d+\s*(?:\S+\s+){0,2}(questions?|moments|seconds?|minutes?|taps|guesses|cards|squares|swipes)\b|\bminute\b/i.test(p.process)) out.push("Process: how it works and how long");
  return out;
}
