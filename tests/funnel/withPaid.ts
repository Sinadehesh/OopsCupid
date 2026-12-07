// The public quiz definitions merged with their server-only paid content, for the content tests.
import { boyfriendDumbQuiz as boyfriend } from "../../lib/funnel/quizzes/boyfriend-dumb";
import { girlfriendDumbQuiz as girlfriend } from "../../lib/funnel/quizzes/girlfriend-dumb";
import { pickMeQuiz as pickMe } from "../../lib/funnel/quizzes/pick-me";
import { avoidantQuiz as avoidant } from "../../lib/funnel/quizzes/avoidant";
import { mamasBoyQuiz as mamasBoy } from "../../lib/funnel/quizzes/mamas-boy";
import { PAID } from "../../lib/funnel/paid";

export const boyfriendDumbQuiz = { ...boyfriend, ...PAID["is-my-boyfriend-stupid"] };
export const girlfriendDumbQuiz = { ...girlfriend, ...PAID["is-my-girlfriend-dumb"] };
export const pickMeQuiz = { ...pickMe, ...PAID["is-my-friend-a-pick-me"] };
export const avoidantQuiz = { ...avoidant, ...PAID["is-he-avoidant"] };
export const mamasBoyQuiz = { ...mamasBoy, ...PAID["is-he-a-mamas-boy"] };
