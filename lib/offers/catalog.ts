import type { QuizTopic } from "@/lib/quizzes/registry";
import { STRIPE_PRODUCTS, type Sku } from "@/lib/stripe/products";

/**
 * CENTRAL OFFER CATALOG, the value ladder behind every funnel.
 *
 * Ladder logic (ascending commitment):
 *   1. The premium report for the quiz (or every report, €19.99)
 *   2. The Pattern Pass: every report plus all seven programmes (€49)
 *
 * Coaching was retired in Dec 2026. The topic playbook and course rungs
 * below still carry legacy links and are not sold. Every offer lives here,
 * one file to update, every funnel picks it up.
 */

export interface Offer {
  id: string;
  /**
   * Stripe SKU. Offers WITH a sku are sold through Stripe Checkout.
   * Offers WITHOUT one are not yet deliverable and must not be sold, 
   * the UI hides their buy button rather than taking money for a
   * product that does not exist.
   */
  sku?: Sku;
  kind: "playbook" | "course" | "coaching" | "program";
  name: string;
  tagline: string;
  price: string; // display only: Gumroad charges the real price
  anchorPrice?: string; // honest comparison anchor (e.g. typical session cost)
  /** Legacy external link. Unset for Stripe-sold offers. */
  url?: string;
  bullets: string[];
  cta: string;
}

// ── TOPIC LADDERS (tripwire + core per quiz topic) ─────────────────────────

interface TopicLadder {
  playbook: Offer;
  course: Offer;
}

const ladders: Record<QuizTopic, TopicLadder> = {
  infidelity: {
    playbook: {
      id: "caught-or-paranoid",
      kind: "playbook",
      name: "Caught or Paranoid?",
      tagline: "The evidence protocol: verify before you confront.",
      price: "€14",
      url: "https://oopscupid.gumroad.com/l/caught-or-paranoid",
      bullets: [
        "The 7-day documentation protocol",
        "What counts as proof vs. paranoia fuel",
        "The one confrontation mistake that lets him rewrite the story",
      ],
      cta: "Get the Evidence Protocol",
    },
    course: {
      id: "cheating-truth-bundle",
      kind: "course",
      name: "The Cheating Truth Bundle",
      tagline: "Everything: verify, confront, decide, recover.",
      price: "€24",
      url: "https://oopscupid.gumroad.com/l/cheating-truth-bundle",
      bullets: [
        "Both playbooks: evidence protocol + clean break or comeback",
        "Word-for-word confrontation scripts",
        "The stay-or-go decision framework",
      ],
      cta: "Get the Full Bundle",
    },
  },
  manipulation: {
    playbook: {
      id: "manipulation-defense",
      kind: "playbook",
      name: "The Manipulation Defense Playbook",
      tagline: "Name the tactic, break the script, take back the frame.",
      price: "€14",
      url: "https://oopscupid.gumroad.com/l/manipulation-defense",
      bullets: [
        "The 12 tactics decoded: DARVO, guilt loops, silent treatment",
        "Counter-scripts for each tactic, word for word",
        "How to stop JADE-ing (justify, argue, defend, explain)",
      ],
      cta: "Get the Defense Playbook",
    },
    course: {
      id: "manipulation-bundle",
      kind: "course",
      name: "The Frame Control Course",
      tagline: "From target to untouchable in 21 days.",
      price: "€29",
      url: "https://oopscupid.gumroad.com/l/frame-control",
      bullets: [
        "21 daily lessons with one script to use that day",
        "Boundary escalation ladder: from hint to hard line",
        "Exit planning module if the tactics don't stop",
      ],
      cta: "Start the Course",
    },
  },
  gaslighting: {
    playbook: {
      id: "gaslighting-defense-playbook",
      kind: "playbook",
      name: "The Gaslighting Defense Playbook",
      tagline: "Trust your memory again. Document, deflect, decide.",
      price: "€14",
      url: "https://sinadehesh.gumroad.com/l/gaslighting-defense-playbook",
      bullets: [
        "The reality-log method that ends 'that never happened'",
        "Grey-rock and broken-record scripts that don't escalate",
        "The 3 signs it's changeable vs. the 3 signs it's not",
      ],
      cta: "Get the Playbook",
    },
    course: {
      id: "gaslighting-bundle",
      kind: "course",
      name: "The Gaslighting Recovery Bundle",
      tagline: "Defense playbook + the healthy-man comparison guide.",
      price: "€24",
      url: "https://sinadehesh.gumroad.com/l/gaslighting-bundle",
      bullets: [
        "Everything in the Defense Playbook",
        "The Healthy Man Playbook: what normal actually looks like",
        "Self-trust rebuilding exercises, week by week",
      ],
      cta: "Get the Bundle",
    },
  },
  attachment: {
    playbook: {
      id: "attachment-workbook",
      kind: "playbook",
      name: "The Attachment Workbook",
      tagline: "Rewire your style with 4 weeks of daily exercises.",
      price: "€19",
      url: "https://sinadehesh.gumroad.com/l/attachment-workbook",
      bullets: [
        "Daily 10-minute exercises matched to your style",
        "The protest-behavior tracker (anxious) / deactivation log (avoidant)",
        "Secure-communication scripts for triggering moments",
      ],
      cta: "Get the Workbook",
    },
    course: {
      id: "attachment-truth-bundle",
      kind: "course",
      name: "The Attachment Truth Bundle",
      tagline: "Decode his style + reach him with the right scripts.",
      price: "€29",
      url: "https://oopscupid.gumroad.com/l/attachment-truth-bundle",
      bullets: [
        "Decode His Attachment: why he pulls away and when he won't",
        "The Reach-Him Playbook: scripts that land with avoidants",
        "Compatibility map for your style pairing",
      ],
      cta: "Get the Bundle",
    },
  },
  "attraction-patterns": {
    playbook: {
      id: "pattern-breaker",
      kind: "playbook",
      name: "The Pattern Breaker Playbook",
      tagline: "Why 'your type' keeps hurting you, and the 30-day fix.",
      price: "€14",
      url: "https://oopscupid.gumroad.com/l/pattern-breaker",
      bullets: [
        "Your attraction template mapped to its origin",
        "The 'boring vs. secure' recalibration exercises",
        "First-date filters that screen out your pattern early",
      ],
      cta: "Get the Playbook",
    },
    course: {
      id: "trauma-playbook",
      kind: "course",
      name: "The Deep Pattern Course",
      tagline: "Trauma-informed rewiring for repeat relationship cycles.",
      price: "€29",
      url: "https://sinadehesh.gumroad.com/l/trauma-playbook",
      bullets: [
        "The childhood-loop deconstruction module",
        "Nervous-system work: why chaos feels like chemistry",
        "The 60-day new-pattern protocol",
      ],
      cta: "Start the Course",
    },
  },
  "self-sabotage": {
    playbook: {
      id: "sabotage-stop",
      kind: "playbook",
      name: "The Self-Sabotage Stop Kit",
      tagline: "Catch the pattern mid-act and interrupt it.",
      price: "€14",
      url: "https://sinadehesh.gumroad.com/l/sabotage-bundle",
      bullets: [
        "Your sabotage signature: testing, picking fights, or ghosting first",
        "The 90-second interrupt technique",
        "Repair scripts for after you've already done the thing",
      ],
      cta: "Get the Stop Kit",
    },
    course: {
      id: "sabotage-course",
      kind: "course",
      name: "The Secure Love Course",
      tagline: "From sabotage loops to a relationship that feels safe.",
      price: "€29",
      url: "https://sinadehesh.gumroad.com/l/sabotage-bundle",
      bullets: [
        "Week-by-week sabotage deconditioning",
        "Partner communication scripts for vulnerable moments",
        "The 'earned secure' roadmap with milestones",
      ],
      cta: "Start the Course",
    },
  },
  "toxic-friends": {
    playbook: {
      id: "friend-audit",
      kind: "playbook",
      name: "The Friendship Audit Kit",
      tagline: "Decide who stays, who gets distance, who goes.",
      price: "€12",
      url: "https://oopscupid.gumroad.com/l/friendship-audit",
      bullets: [
        "The keep/distance/cut decision matrix",
        "Slow-fade vs. direct-talk scripts for each case",
        "How to survive the group fallout",
      ],
      cta: "Get the Audit Kit",
    },
    course: {
      id: "friend-boundaries",
      kind: "course",
      name: "The Boundaries Course",
      tagline: "Stop being the group's free therapist and doormat.",
      price: "€24",
      url: "https://oopscupid.gumroad.com/l/boundaries-course",
      bullets: [
        "Boundary scripts for the 8 hardest friend situations",
        "Guilt-management: hold the line without hating yourself",
        "Rebuild: how to find friends who don't drain you",
      ],
      cta: "Start the Course",
    },
  },
  "red-flags": {
    playbook: {
      id: "red-flag-decoder",
      kind: "playbook",
      name: "The Red Flag Decoder",
      tagline: "Rank his flags by actual danger, not vibes.",
      price: "€12",
      url: "https://oopscupid.gumroad.com/l/red-flag-decoder",
      bullets: [
        "All 47 flags ranked by escalation risk",
        "Deal-breaker vs. workable: the honest sorting rules",
        "The early-exit scripts that avoid the drawn-out ending",
      ],
      cta: "Get the Decoder",
    },
    course: {
      id: "smart-dating-course",
      kind: "course",
      name: "The Smart Screening Course",
      tagline: "Filter out the wrong men in 3 dates, not 3 years.",
      price: "€24",
      url: "https://oopscupid.gumroad.com/l/smart-screening",
      bullets: [
        "The 3-date screening framework",
        "Questions that reveal character without an interrogation",
        "Pace-setting: how to slow down a love-bomber",
      ],
      cta: "Start the Course",
    },
  },
};

export type Severity = "low" | "moderate" | "high";

export interface OfferStack {
  playbook: Offer;
  course: Offer;
  /** Which rung to visually feature, based on result severity. */
  featured: "playbook" | "course";
}

/**
 * The upsell brain: higher severity → push higher-touch (higher-margin)
 * offers. Low-severity users get the cheap playbook (easy yes), high-severity
 * users are the ones who most need, and most convert on, coaching.
 */
export function getOfferStack(topic: QuizTopic, severity: Severity): OfferStack {
  const ladder = ladders[topic];
  return {
    playbook: ladder.playbook,
    course: ladder.course,
    featured: severity === "low" ? "playbook" : "course",
  };
}

/** Map a 0-100 score to a severity band. */
export function scoreToSeverity(score: number): Severity {
  if (score >= 70) return "high";
  if (score >= 45) return "moderate";
  return "low";
}

// ── DECOY-PRICED 3-TIER LADDER ──────────────────────────────────────────────
//
// Two real tiers: the report on its own, or the Pattern Pass (every report
// plus all seven programmes). Coaching was removed in Dec 2026: it is not a
// service we provide.

export interface DecoyTier {
  offer: Offer;
  role: "base" | "decoy" | "best";
  badge?: string;
}

export function getDecoyTiers(topic: QuizTopic): DecoyTier[] {
  // Every tier here is a REAL, deliverable product backed by a Stripe
  // price. The topic playbooks/courses in `ladders` are intentionally
  // absent: those PDFs do not exist yet, and selling them would be
  // taking money for something we cannot ship.
  const tier1: Offer = {
    id: "premium-report",
    sku: "premium-report",
    kind: "playbook",
    name: "Your Premium Report",
    tagline: "The full analysis behind the free summary you just read.",
    price: STRIPE_PRODUCTS["premium-report"].displayPrice,
    bullets: [
      "Every subscale scored and explained in plain language",
      "What each score means for your specific situation",
      "Word-for-word scripts for the conversations ahead",
      "Your day-by-day action protocol",
    ],
    cta: "Unlock My Report",
  };

  const tier2: Offer = {
    id: "report-workbook-bundle",
    sku: "report-workbook-bundle",
    kind: "course",
    name: "The Pattern Pass",
    tagline: "The full report plus four-week guided programmes that work on the pattern itself.",
    price: "€49",
    bullets: [
      "Everything in the Premium Report",
      "Every guided programme on the site: 10 to 15 minutes a day, five days a week, for four weeks",
      "A written review of each week, based on what you actually wrote",
      "One payment, no subscription, work through it at your own pace",
    ],
    cta: "Get the Pattern Pass",
  };

  return [
    { offer: tier1, role: "base" },
    { offer: tier2, role: "best", badge: "Most complete" },
  ];
}

