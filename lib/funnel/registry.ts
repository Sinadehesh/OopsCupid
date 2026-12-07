import type { QuizDefinition } from "./types";
import { boyfriendDumbQuiz } from "./quizzes/boyfriend-dumb";
import { girlfriendDumbQuiz } from "./quizzes/girlfriend-dumb";
import { pickMeQuiz } from "./quizzes/pick-me";
import { avoidantQuiz } from "./quizzes/avoidant";
import { mamasBoyQuiz } from "./quizzes/mamas-boy";

/**
 * The 12-question funnel quizzes, keyed by the live URL slug they replaced.
 *
 * These four pages were 30-second tap tests that ranked and got clicks but
 * did not sell. The URLs, the search-matched titles and the indexable text
 * are kept (see lib/funnel/page.tsx); the interactive part is now the funnel
 * quiz in components/funnel/QuizEngine.tsx. The old tap-test data still lives
 * in lib/quizzes/tickTests* because other pages list and link to it.
 */
export const FUNNEL_QUIZZES: Record<string, QuizDefinition> = {
  "is-my-boyfriend-stupid": boyfriendDumbQuiz,
  "is-my-girlfriend-dumb": girlfriendDumbQuiz,
  "is-my-friend-a-pick-me": pickMeQuiz,
  "is-he-avoidant": avoidantQuiz,
  "is-he-a-mamas-boy": mamasBoyQuiz,
};

export function funnelQuiz(slug: string): QuizDefinition | undefined {
  return FUNNEL_QUIZZES[slug];
}

/** What the paid parts are sold as, by which of the quiz's products are in the basket. */
export function skuFor(quiz: QuizDefinition, itemIds: string[]): "breakdown" | "breakdown-scripts" | "scripts" {
  const unlock = itemIds.includes(quiz.unlock.id);
  const scripts = itemIds.includes(quiz.orderBump.id);
  if (unlock && scripts) return "breakdown-scripts";
  return unlock ? "breakdown" : "scripts";
}
