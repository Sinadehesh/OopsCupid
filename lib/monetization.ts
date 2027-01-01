import type { ComedySells, MonetizationBucket } from "@/lib/pricing";
import { deckEnabled, soloGuide } from "@/lib/replies/solo";
import { isManualSlug } from "@/lib/manual/catalogue";
import { FUNNEL_QUIZZES } from "@/lib/funnel/registry";
import { TICK_TESTS } from "@/lib/quizzes/tickTests";
import { TYPE_QUIZZES } from "@/lib/quizzes/typeQuizzes";
import { quizRegistry } from "@/lib/quizzes/registry";
import { CHOICE_GAMES } from "@/lib/quizzes/choiceGames";
import { VERSUS_GAMES } from "@/lib/quizzes/versus";

/**
 * Which bucket a page is in, looked up from the `bucket` field every quiz
 * definition carries (lib/pricing.ts explains the buckets). Server code and
 * tests use this; a client component reads its own quiz's `bucket` instead,
 * so it doesn't ship every quiz's data.
 */

/** Pages with no quiz data file. The arcade games are comedy. */
export const OTHER_PAGES: Record<string, MonetizationBucket> = {
  "flag-runner": "pure_comedy",
  "love-tower": "pure_comedy",
  "kiss-the-frogs": "pure_comedy",
  "heart-wars": "pure_comedy",
  "red-flag-or-green-flag": "pure_comedy",
  daily: "pure_comedy",
  "things-he-says": "relatable_pain",
};

const strip = (slug: string) => slug.replace(/^\/+/, "").split(/[?#]/)[0];

export function bucketOf(slug: string): MonetizationBucket | undefined {
  const s = strip(slug);
  // The 12-question quiz wins: it replaced the checklist at the same address.
  const funnel = (FUNNEL_QUIZZES as Record<string, { bucket: MonetizationBucket }>)[s];
  if (funnel) return funnel.bucket;
  return (
    TICK_TESTS.find((t) => t.slug === s)?.bucket ??
    TYPE_QUIZZES.find((q) => q.slug === s)?.bucket ??
    quizRegistry.find((q) => strip(q.slug) === s)?.bucket ??
    CHOICE_GAMES.find((g) => g.slug === s)?.bucket ??
    VERSUS_GAMES.find((g) => g.slug === s)?.bucket ??
    OTHER_PAGES[s]
  );
}

/** How a comedy page compares two players' answers: per question (12-question quizzes) or per ticked item (checklists). */
export type CompareKind = "funnel" | "tick";

/** The Compare & Roast engine for a page, or null when it doesn't sell one. */
export function compareKindOf(slug: string): CompareKind | null {
  const s = strip(slug);
  const funnel = (FUNNEL_QUIZZES as Record<string, { bucket: MonetizationBucket }>)[s];
  if (funnel) return funnel.bucket === "pure_comedy" ? "funnel" : null;
  const tick = TICK_TESTS.find((t) => t.slug === s);
  return tick?.bucket === "pure_comedy" ? "tick" : null;
}

/** What a comedy quiz's page sells, for its FAQ (pricingFaq in lib/pricing.ts). */
export function comedySells(slug: string): ComedySells {
  const guide = soloGuide(strip(slug));
  return {
    compare: compareKindOf(slug) !== null,
    manual: isManualSlug(strip(slug)),
    replyDeck: Boolean(guide && deckEnabled),
    guide: !deckEnabled ? guide?.title : undefined,
  };
}
