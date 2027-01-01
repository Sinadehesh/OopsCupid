import { priceOf } from "@/lib/pricing";
import { guideMetaBySlug } from "@/lib/guides/meta";

// Only this boolean is public. The paid content never goes into the client bundle.
export const deckEnabled = process.env.NEXT_PUBLIC_DECK_ENABLED === "1";

export const soloLabel = deckEnabled ? `Reply Deck ${priceOf("replyDeck")}` : `guide ${priceOf("guide")}`;

const byQuiz: Record<string, string> = {
  "am-i-a-pick-me": "frenemy-files",
  "am-i-mothering-my-boyfriend": "clueless-or-careless",
  "am-i-the-mom-friend": "therapist-friend",
  "are-you-the-therapist-friend": "therapist-friend",
  "is-he-a-pick-me-boy": "clueless-or-careless",
  "is-he-a-player": "hot-and-cold",
  "is-my-friend-a-pick-me": "frenemy-files",
  "is-my-friend-mad-at-me": "pattern-or-overthinking",
  "is-my-fwb-catching-feelings": "what-are-we",
  "whats-my-toxic-trait": "why-you-run",
  "decode-his-text": "last-seen-spiral",
  "guess-the-attachment-style": "hot-and-cold",
  "gaslighting-or-not": "too-sensitive",
  "friend-or-frenemy": "frenemy-files",
  "friend-vs-friend": "frenemy-files",
  "him-vs-your-ex": "clueless-or-careless",
  "red-flag-or-green-flag": "red-flag-field-guide",
  "flag-runner": "red-flag-field-guide",
  "love-tower": "why-you-run",
  "kiss-the-frogs": "red-flag-field-guide",
  "heart-wars": "hot-and-cold",
  daily: "red-flag-field-guide",
};

export function soloGuide(slug: string) {
  return guideMetaBySlug(byQuiz[slug]);
}
