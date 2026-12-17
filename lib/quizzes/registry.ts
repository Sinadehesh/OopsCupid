import type { MonetizationBucket } from "@/lib/pricing";
/**
 * CENTRAL QUIZ REGISTRY
 *
 * Single source of truth for every funnel on the site. Powers:
 *  - sitemap.ts (SEO)
 *  - RelatedQuizzes internal linking (SEO)
 *  - Offer ladder mapping (monetization) via `topic`
 *  - Structured data (Quiz JSON-LD)
 *
 * Adding a new quiz = add one entry here and it is automatically
 * included in the sitemap, related-quiz blocks, and offer routing.
 */

export type QuizTopic =
  | "infidelity"
  | "manipulation"
  | "gaslighting"
  | "attachment"
  | "attraction-patterns"
  | "self-sabotage"
  | "toxic-friends"
  | "red-flags";

export interface QuizEntry {
  /** What this quiz's result page sells (lib/pricing.ts). Required: a joke quiz must never end in a therapy pitch. */
  bucket: MonetizationBucket;
  slug: string; // route, e.g. "/is-he-cheating"
  title: string; // display + link anchor text
  seoTitle: string; // for JSON-LD name
  description: string;
  topic: QuizTopic;
  hub: "him" | "me" | "friends";
  questionCount?: number;
  minutes?: number; // completion estimate shown in rich results
  isQuiz: boolean; // false = article / info page
}

export const quizRegistry: QuizEntry[] = [
  // ── HIM: partner behavior ────────────────────────────────────────────────
  {
    slug: "/is-he-cheating",
    bucket: "clinical_diagnostic",
    title: "Is He Cheating? Test",
    seoTitle: "Is He Cheating On Me? Behavioral Diagnostic Test",
    description:
      "A 100-question behavioral assessment that analyzes his phone habits, schedule changes, and emotional distance to help you examine the pattern.",
    topic: "infidelity",
    hub: "him",
    questionCount: 100,
    minutes: 13,
    isQuiz: true,
  },
  {
    slug: "/is-he-manipulative",
    bucket: "clinical_diagnostic",
    title: "Is He Manipulative? Test",
    seoTitle: "Is He Manipulative? Manipulation Tactics Test",
    description:
      "Identify the exact manipulation tactics being used on you, guilt trips, DARVO, love bombing, and get scripts to shut them down.",
    topic: "manipulation",
    hub: "him",
    questionCount: 20, // the free test; 73 more questions are in the paid report
    minutes: 4,
    isQuiz: true,
  },
  {
    slug: "/is-he-gaslighting-me",
    bucket: "clinical_diagnostic",
    title: "Is He Gaslighting Me? Test",
    seoTitle: "Is He Gaslighting Me? Reality-Check Test",
    description:
      "Stop asking yourself if you're crazy. This test maps his statements against the patterns researchers have documented in gaslighting and gives you a clear answer.",
    topic: "gaslighting",
    hub: "him",
    questionCount: 50,
    minutes: 7,
    isQuiz: true,
  },
  {
    slug: "/partners-attachment-style",
    bucket: "clinical_diagnostic",
    title: "His Attachment Style Quiz",
    seoTitle: "What Is My Partner's Attachment Style? Quiz",
    description:
      "Decode whether he is avoidant, anxious, or secure, and what that means for how he handles conflict, distance, and commitment.",
    topic: "attachment",
    hub: "him",
    questionCount: 60,
    minutes: 8,
    isQuiz: true,
  },

  // ── ME: own patterns ─────────────────────────────────────────────────────
  {
    slug: "/attachment-style-quiz",
    bucket: "clinical_diagnostic",
    title: "Attachment Style Quiz",
    seoTitle: "What Is My Attachment Style? Free Quiz",
    description:
      "Find out if you're anxious, avoidant, fearful-avoidant, or secure, and how your style silently picks your partners for you.",
    topic: "attachment",
    hub: "me",
    questionCount: 92,
    minutes: 12,
    isQuiz: true,
  },
  {
    slug: "/why-do-i-attract-toxic-people",
    bucket: "clinical_diagnostic",
    title: "Why Do I Attract Toxic People? Quiz",
    seoTitle: "Why Do I Attract Toxic People? Pattern Diagnostic",
    description:
      "Map the childhood loops and boundary gaps that make you a magnet for toxic partners, and learn how to break the cycle.",
    topic: "attraction-patterns",
    hub: "me",
    questionCount: 50,
    minutes: 7,
    isQuiz: true,
  },
  {
    slug: "/why-do-i-sabotage-relationships",
    bucket: "clinical_diagnostic",
    title: "Why Do I Sabotage Relationships? Quiz",
    seoTitle: "Why Do I Self-Sabotage Relationships? Diagnostic",
    description:
      "Identify your exact sabotage pattern, pushing away, testing, picking fights, and where it was installed.",
    topic: "self-sabotage",
    hub: "me",
    questionCount: 50,
    minutes: 7,
    isQuiz: true,
  },
  {
    slug: "/attraction-patterns",
    bucket: "clinical_diagnostic",
    title: "Attraction Patterns Quiz",
    seoTitle: "What's My Attraction Pattern? Dating Type Quiz",
    description:
      "Discover the hidden template deciding who you fall for, and why the same 'type' keeps finding you.",
    topic: "attraction-patterns",
    hub: "me",
    questionCount: 78,
    minutes: 10,
    isQuiz: true,
  },
  {
    slug: "/why-do-i-pick-bad-guys",
    bucket: "clinical_diagnostic",
    title: "Why Do I Pick Bad Guys? Quiz",
    seoTitle: "Why Do I Keep Picking Bad Guys? Pattern Quiz",
    description:
      "A pattern diagnostic that reveals why 'nice' feels boring and chaos feels like chemistry.",
    topic: "attraction-patterns",
    hub: "me",
    questionCount: 50,
    minutes: 7,
    isQuiz: true,
  },
  {
    slug: "/why-do-i-keep-dating-the-same-type",
    bucket: "clinical_diagnostic",
    title: "Why Do I Date The Same Type?",
    seoTitle: "Why Do I Keep Dating The Same Type? Explained",
    description:
      "The psychology of repetition compulsion in dating, and the quiz that maps your version of it.",
    topic: "attraction-patterns",
    hub: "me",
    isQuiz: false,
  },
  {
    slug: "/what-kind-of-person-do-i-attract",
    bucket: "clinical_diagnostic",
    title: "What Kind of Person Do I Attract?",
    seoTitle: "What Kind of Person Do I Attract? Quiz",
    description:
      "Find out the personality type your energy pulls in, and whether that's working for you or against you.",
    topic: "attraction-patterns",
    hub: "me",
    questionCount: 78,
    minutes: 10,
    isQuiz: true,
  },
  {
    slug: "/who-is-attracted-to-me",
    bucket: "clinical_diagnostic",
    title: "Who Is Attracted To Me? Quiz",
    seoTitle: "Who Is Attracted To Me? Attraction Profile Quiz",
    description:
      "Map your attraction profile: who notices you, who pursues you, and why.",
    topic: "attraction-patterns",
    hub: "me",
    questionCount: 78,
    minutes: 10,
    isQuiz: true,
  },

  // ── FRIENDS ──────────────────────────────────────────────────────────────
  {
    slug: "/toxic-friend-test",
    bucket: "clinical_diagnostic",
    title: "Toxic Friend Test",
    seoTitle: "Is My Friend Toxic? Free Toxic Friend Test",
    description:
      "Score your friendship across control, competition, and energy drain to find out if it's toxic or just going through a rough patch.",
    topic: "toxic-friends",
    hub: "friends",
    questionCount: 120,
    minutes: 16,
    isQuiz: true,
  },
  {
    slug: "/are-my-friends-bad-for-me",
    bucket: "clinical_diagnostic",
    title: "Are My Friends Bad For Me? Quiz",
    seoTitle: "Are My Friends Bad For Me? Friend Group Audit",
    description:
      "Audit your whole friend group's effect on your confidence, habits, and stress levels.",
    topic: "toxic-friends",
    hub: "friends",
    questionCount: 55,
    minutes: 7,
    isQuiz: true,
  },
  {
    slug: "/are-your-friends-using-you",
    bucket: "clinical_diagnostic",
    title: "Are Your Friends Using You? Quiz",
    seoTitle: "Are My Friends Using Me? One-Sided Friendship Test",
    description:
      "Measure the give-take balance in your friendships and find out if you're a friend or a free resource.",
    topic: "toxic-friends",
    hub: "friends",
    questionCount: 108,
    minutes: 14,
    isQuiz: true,
  },
  {
    slug: "/friend-group-role",
    bucket: "clinical_diagnostic",
    title: "Friend Group Role Quiz",
    seoTitle: "What's My Role In The Friend Group? Quiz",
    description:
      "Find out which role you've been cast in, the fixer, the entertainer, the afterthought, and whether it's costing you.",
    topic: "toxic-friends",
    hub: "friends",
    questionCount: 120,
    minutes: 16,
    isQuiz: true,
  },
  {
    slug: "/is-my-best-friend-toxic",
    bucket: "clinical_diagnostic",
    title: "Is My Best Friend Toxic?",
    seoTitle: "Is My Best Friend Toxic? Signs & Test",
    description:
      "The specific signs that separate a difficult best friend from a toxic one.",
    topic: "toxic-friends",
    hub: "friends",
    isQuiz: false,
  },

  // ── ARTICLES / INFO PAGES (internal-link targets) ────────────────────────
  {
    slug: "/love-bombing-signs",
    bucket: "clinical_diagnostic",
    title: "Love Bombing Signs",
    seoTitle: "Love Bombing Signs: Too Much Too Fast",
    description: "How to tell intense romance from a manipulation on-ramp.",
    topic: "manipulation",
    hub: "him",
    isQuiz: false,
  },
  {
    slug: "/relationship-red-flags",
    bucket: "clinical_diagnostic",
    title: "Relationship Red Flags",
    seoTitle: "Relationship Red Flags: The Complete Guide",
    description: "Every red flag, ranked by how dangerous it actually is.",
    topic: "red-flags",
    hub: "him",
    isQuiz: false,
  },
  {
    slug: "/red-flags-in-a-relationship",
    bucket: "clinical_diagnostic",
    title: "Red Flags in a Relationship: The Checklist",
    seoTitle: "Red Flags in a Relationship: The 24-Sign Checklist",
    description: "24 warning signs, what each one looks like, and which ones count on their own.",
    topic: "red-flags",
    hub: "him",
    isQuiz: false,
  },
  {
    slug: "/understanding-attachment-styles",
    bucket: "clinical_diagnostic",
    title: "Understanding Attachment Styles",
    seoTitle: "Attachment Styles Explained: Anxious, Avoidant, Secure",
    description: "The plain-language guide to attachment theory in dating.",
    topic: "attachment",
    hub: "me",
    isQuiz: false,
  },
  {
    slug: "/toxic-friendships",
    bucket: "clinical_diagnostic",
    title: "Toxic Friendships Hub",
    seoTitle: "Toxic Friendships: Tests, Signs & What To Do",
    description: "Every toxic-friendship test and guide in one place.",
    topic: "toxic-friends",
    hub: "friends",
    isQuiz: false,
  },
];

/** Quizzes only (for sitemap priority & related-quiz blocks). */
export const allQuizzes = quizRegistry.filter((q) => q.isQuiz);

/** Related content for internal linking: same topic first, then same hub. */
export function getRelated(slug: string, count = 4): QuizEntry[] {
  const current = quizRegistry.find((q) => q.slug === slug);
  if (!current) return allQuizzes.slice(0, count);
  const sameTopic = quizRegistry.filter(
    (q) => q.slug !== slug && q.topic === current.topic
  );
  const sameHub = quizRegistry.filter(
    (q) =>
      q.slug !== slug && q.topic !== current.topic && q.hub === current.hub
  );
  return [...sameTopic, ...sameHub].slice(0, count);
}
