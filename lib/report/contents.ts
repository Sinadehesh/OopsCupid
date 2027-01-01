import type { DossierTeaser } from "./dossier";

/**
 * What a built report contains, in the words its pay card uses. The counts
 * come from the report itself (lib/report/builders.ts, teaserOf), so the card
 * can't promise a section that isn't there.
 */
export function reportInside(c: DossierTeaser["contents"]): string[] {
  return [
    c.evidence && "Your own answers, quoted back, including the ones that contradict each other",
    c.dimensions > 0 && `Each of your ${c.dimensions} areas explained: what drives it and the one thing to change`,
    c.deepDive > 0 && "Why this pattern exists, in plain language",
    c.scripts > 0 && `${c.scripts} word-for-word scripts for the conversations this raises`,
    c.planSteps > 0 && `A ${c.planSteps}-step plan for the next two weeks`,
    c.faq > 0 && `Straight answers to ${c.faq} questions a result like this raises`,
    EVERY_REPORT,
  ].filter(Boolean) as string[];
}

/** True of the $19.99 purchase itself, whichever report it was bought from. */
export const EVERY_REPORT = "Every other report on the site, unlocked too";

/** The friend-group role report (FriendRolePremiumBody). */
export const FRIEND_ROLE_INSIDE = [
  "The Deep Profile: what your role gives the group, and what it takes from you",
  "The Resentment Trap: how a role like yours builds up quiet resentment",
  "How friends tend to see someone in your role",
  "Three things to change: one now, one this week, one this month",
  "Your own answers, quoted back, with all ten scores",
  EVERY_REPORT,
];

/** The self-sabotage report (SabotagePremiumReport). */
export const SABOTAGE_INSIDE = [
  "Your five areas, each read at your own level",
  "A four-step plan for your strongest driver, for the next two weeks",
  "Three things to say in place of the old move, word for word",
  "Six short readings an AI writes from your scores",
  "Your own answers, quoted back",
  EVERY_REPORT,
];
