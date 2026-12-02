import type { Program } from "./types";

/**
 * What can be said about each programme without its sessions: names,
 * promises, prices, which quizzes lead to it. Safe to import anywhere,
 * including components that run in the browser.
 *
 * The sessions themselves (lib/programs/content/*) are paid writing. They
 * are joined on in lib/programs/registry.ts, which only server code may
 * import: a browser component importing the registry would ship all 140
 * sessions to every visitor, which is how weeks 2 to 4 were readable for
 * free until Dec 2026.
 */
export type ProgramMeta = Omit<Program, "weeks" | "outline">;

export const PROGRAM_META: ProgramMeta[] = [
  {
    slug: "trust-your-own-mind",
    title: "Back to Your Own Mind",
    subtitle: "Recovering your judgement after manipulation and gaslighting",
    forQuizzes: ["/is-he-manipulative", "/is-he-gaslighting-me", "/things-he-says"],
    whoFor: "For you if you have started to doubt your own memory, apologise for things you did not do, or feel you cannot win a conversation with him.",
    outcomes: [
      "A written record of what actually happens, that you can trust when you are told otherwise",
      "The ability to hear the sentences that end conversations, while they are happening",
      "One calm sentence that stops a reality argument without agreeing to his version",
      "A boundary you can keep whether or not he agrees with it",
      "A plan for the days the doubt comes back",
    ],
    methods: ["CBT", "DBT interpersonal effectiveness", "schema therapy", "motivational interviewing", "ACT", "compassion-focused therapy"],
    reviewFocus: "recovering self-trust after manipulation and gaslighting in a relationship",
    accent: "#6366F1",
    status: "live",
    safety:
      "This is a self-help programme, not therapy and not a safety plan. If you are afraid of your partner, if he has hurt you or threatened to, or if you are thinking about leaving and worried about his reaction, please talk to a specialist service. In the UK, Refuge runs a free 24-hour helpline on 0808 2000 247. If you are in immediate danger, call 999 (or 112 in the EU).",
  },
  {
    slug: "earned-security",
    title: "Steady, Not Starving",
    subtitle: "Quieting the anxious alarm in relationships",
    forQuizzes: ["/attachment-style-quiz"],
    whoFor: "For you if an unanswered message can take over your whole day, and closeness never quite feels safe enough to relax into.",
    outcomes: [
      "Knowing what sets your alarm off, and catching it before it runs",
      "Asking directly for what you need instead of testing",
      "Soothing yourself first, so reassurance is a bonus rather than a lifeline",
      "Noticing when calm reads as boring, and choosing it anyway",
    ],
    methods: ["attachment-based work", "emotionally focused therapy", "CBT", "DBT distress tolerance", "ACT"],
    reviewFocus: "anxious attachment: the protest behaviours, reassurance seeking and spiralling that come with fear of abandonment",
    accent: "#0EA5E9",
    status: "live",
    safety:
      "This is a self-help programme, not therapy. If anxiety about relationships is stopping you sleeping, eating or getting through the day, or if you have thoughts of harming yourself, please speak to your GP or a mental health professional. In the UK, Samaritans are free and available day and night on 116 123.",
  },
  {
    slug: "choosing-differently",
    title: "Not My Type Anymore",
    subtitle: "Breaking the pull toward the wrong partners",
    forQuizzes: [
      "/why-do-i-pick-bad-guys",
      "/why-do-i-attract-toxic-people",
      "/what-kind-of-person-do-i-attract",
      "/who-is-attracted-to-me",
      "/attraction-patterns",
      "/why-do-i-keep-dating-the-same-type",
    ],
    whoFor: "For you if you keep ending up with the same kind of person, and the ones who treat you well somehow never feel like enough.",
    outcomes: [
      "A clear map of your pattern across past relationships",
      "Telling chemistry apart from compatibility, early",
      "A short list of non-negotiables you actually use",
      "A way of dating that gives calm a chance",
      "A written plan for the day the old pull comes back",
    ],
    methods: ["schema therapy", "CBT", "ACT", "behavioural experiments", "relapse prevention", "compassion-focused therapy"],
    reviewFocus: "a repeating pattern of choosing emotionally unavailable or harmful partners, and learning to choose differently",
    accent: "#F43F5E",
    status: "live",
    safety:
      "This is a self-help programme, not therapy. It is about patterns in who you choose, and it never means that anyone who treated you badly was your fault. If someone you are with now frightens you, controls you or hurts you, please talk to a specialist service rather than working on it alone. In the UK, Refuge runs a free 24-hour helpline on 0808 2000 247. If you are in immediate danger, call 999 (or 112 in the EU).",
  },
  {
    slug: "letting-people-in",
    title: "Let Them In",
    subtitle: "For the part of you that pulls away when it gets close",
    forQuizzes: ["/why-do-i-sabotage-relationships"],
    whoFor: "For you if you lose interest, pick fights or find the exit just as things are getting good.",
    outcomes: [
      "Recognising the moment you start to pull away, and what triggers it",
      "Staying ten minutes longer than the urge wants you to",
      "Naming a return time instead of vanishing",
      "Letting someone help you with something small",
      "Asking the real question instead of running a test",
    ],
    methods: ["attachment-based work", "CBT", "exposure", "schema therapy", "ACT", "compassion-focused therapy"],
    reviewFocus: "avoidance and self-sabotage in close relationships: pulling away, testing people and leaving when intimacy grows",
    accent: "#0D9488",
    status: "live",
    safety:
      "This is a self-help programme, not therapy. If closeness brings back memories of abuse or trauma, or you feel numb or detached for much of the time, please talk to your GP or a trauma-informed therapist. In the UK, Samaritans are free and available day and night on 116 123.",
  },
  {
    slug: "friendships-that-give-back",
    title: "Mutual: The Friendship Rebalance",
    subtitle: "Ending one-sided friendships and finding your people",
    forQuizzes: ["/toxic-friend-test", "/are-my-friends-bad-for-me", "/are-your-friends-using-you", "/friend-group-role", "/is-my-best-friend-toxic", "/is-my-friend-a-pick-me"],
    whoFor: "For you if you are always the one who gives, listens and organises, and you leave some friends feeling worse than when you arrived.",
    outcomes: [
      "A clear picture of who restores you and who drains you",
      "Saying no without a reason, and surviving it",
      "Asking for something back, once, to see what happens",
      "Letting a draining friendship fade, or ending it well",
    ],
    methods: ["CBT", "DBT interpersonal effectiveness", "schema therapy", "ACT", "behavioural experiments"],
    reviewFocus: "one-sided, draining or toxic friendships and the habit of people-pleasing",
    accent: "#F59E0B",
    status: "live",
    safety:
      "This is a self-help programme, not therapy. If a friend threatens you, controls you or makes you feel unsafe, or if things are making you feel hopeless, please talk to someone you trust or to your GP. In the UK, Samaritans are free and available day and night on 116 123.",
  },
  {
    slug: "after-the-doubt",
    title: "Off Duty: Quit the Checking",
    subtitle: "Suspicion, checking, and deciding what you will do",
    forQuizzes: ["/is-he-cheating"],
    whoFor: "For you if you cannot stop checking, cannot stop wondering, and cannot tell whether it is your gut or your fear.",
    outcomes: [
      "Separating what you have seen from what you fear",
      "Breaking the checking cycle that never brings relief",
      "Asking the direct question, well",
      "Deciding what you will do with the answer",
    ],
    methods: ["CBT", "exposure and response prevention", "DBT interpersonal effectiveness", "motivational interviewing"],
    reviewFocus: "suspected infidelity: the checking, the rumination, and deciding what to do",
    accent: "#DC2626",
    status: "live",
    safety:
      "This is a self-help programme, not therapy, and it never tells you whether your partner is or is not cheating. If you are afraid of how your partner might react to being asked, if they have hurt or threatened you, please talk to a specialist service before confronting them. In the UK, Refuge runs a free 24-hour helpline on 0808 2000 247. If you are in immediate danger, call 999 (or 112 in the EU).",
  },
  {
    slug: "loving-someone-who-pulls-away",
    title: "Hold Steady, Don't Chase",
    subtitle: "When your partner goes distant the closer you get",
    forQuizzes: ["/partners-attachment-style", "/is-he-avoidant"],
    whoFor: "For you if the more you reach for him, the further he goes, and you are exhausted from chasing.",
    outcomes: [
      "Understanding his distance without taking it as rejection",
      "Stopping the chase without going cold yourself",
      "Asking for one specific thing, clearly",
      "Knowing what you need in order to stay",
    ],
    methods: ["emotionally focused therapy", "Gottman method", "DBT", "ACT", "behavioural activation", "compassion-focused therapy"],
    reviewFocus: "being in a relationship with an avoidant or withdrawing partner, and the pursue-withdraw cycle",
    accent: "#8B5CF6",
    status: "live",
    safety:
      "This is a self-help programme, not therapy. It is about a partner who withdraws, not one who controls. If your partner's distance comes with threats, intimidation, punishing silences meant to frighten you, or any harm, please talk to a specialist service. In the UK, Refuge runs a free 24-hour helpline on 0808 2000 247. If you are in immediate danger, call 999 (or 112 in the EU).",
  },
];

export const LIVE_PROGRAM_META = PROGRAM_META.filter((p) => p.status === "live");

/** The programme a quiz's results should offer, if one is live. */
export function programMetaForQuiz(quizPath: string): ProgramMeta | undefined {
  const path = quizPath.replace(/\/premium$/, "");
  return LIVE_PROGRAM_META.find((p) => p.forQuizzes.includes(path));
}
