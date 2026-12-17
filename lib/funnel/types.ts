import type { MonetizationBucket } from "@/lib/pricing";
// Shared types for every quiz on the site. A quiz is pure data; QuizEngine renders any of them.

export type OptionKey = "A" | "B" | "C";

export interface QuizOption {
  key: OptionKey;
  text: string;
  points: number;
}

export type Counts = Record<OptionKey, number>;

export interface QuizQuestion {
  id: number;
  /** Which behavioral dimension this question feeds (see QuizDefinition.dimensions). */
  dimension: string;
  prompt: string;
  options: QuizOption[];
}

export interface QuizResult {
  id: string;
  /** Inclusive score range (points scoring). */
  min?: number;
  max?: number;
  /** The answer letter this result belongs to (dominant scoring). */
  key?: OptionKey;
  title: string;
  /** Short label for the share card, e.g. "The Intimacy Allergy". */
  label: string;
  blurb: string;
  /** One sentence shown under the blurb, free. */
  summary: string;
  /** What the paid breakdown will tell her, teased on the paywall. */
  teaser: string;
  /** Big headline on the paywall for this result (pain → reveal). Falls back to `teaser`.
   *  Tokens {A} {B} {C} {total} are filled from her answers. */
  paywallHeadline?: string;
  /** Which answer letters count as her "receipt" for this result, e.g. ["A"]. Omit for no receipt line. */
  receiptLetters?: OptionKey[];
  /** Lead-in for the receipt line, default "Your biggest tell". */
  receiptIntro?: string;
  /** One self-roast line used in the share text and on the share image. */
  shareLine?: string;
  /** Script ids to preview at checkout for this result (first 3 shown). Defaults to the pack's first 3. */
  bumpPreview?: string[];
}

export interface QuizDimension {
  id: string;
  name: string;
  /** What an A-heavy, B-heavy and C-heavy answer pattern means on this dimension. */
  verdicts: Record<OptionKey, string>;
}

export interface Product {
  id: string;
  name: string;
  /** One line under the name in checkout. */
  subtitle?: string;
  price: number;
  /** "What's inside": concrete, countable contents. Shown numbered on the paywall. */
  bullets: string[];
  /** Order bump only: the one-sentence pitch next to the checkbox. Only name scripts that exist. */
  pitch?: string;
}

export interface FaqItem {
  q: string;
  a: string;
  /** Optional source link shown under the answer. */
  source?: { label: string; href: string };
}

/** Extra blocks inside a paid product: decoders, checklists, printable lists. */
export interface ExtraSection {
  title: string;
  intro?: string;
  items: { label?: string; text: string }[];
}

export interface QuizDefinition {
  /** What this quiz's result page sells (lib/pricing.ts). Required: a joke quiz must never end in a therapy pitch. */
  bucket: MonetizationBucket;
  id: string;
  title: string;
  subtitle: string;
  /** Psychological basis, shown in small print for credibility. */
  basis: string;
  /** "points": sum option points into bands (default). "dominant": the most-chosen letter wins. */
  scoring?: "points" | "dominant";
  /** Labels used for option letters in the per-dimension breakdown. */
  patternNames: Record<OptionKey, string>;
  dimensions: QuizDimension[];
  questions: QuizQuestion[];
  results: QuizResult[];
  unlock: Product;
  orderBump: Product;
  /** Personal part of the unlock, keyed by result id. */
  playbooks?: Record<string, Playbook>;
  /** The order-bump product's content. */
  scriptPack?: ScriptPack;
  related?: { title: string; href: string; cta?: string };
  /** Opening of the "copy for group chat" text; default "I took “<title>” and got:". Superseded by shareText. */
  shareIntro?: string;

  /* ---- funnel & copy (all optional, engine has sensible defaults) ---- */
  /** For the host page's <title> and meta description. The engine does not render <head>. */
  seo?: { titleTag: string; metaDescription: string };
  /** Short name for the share image header, e.g. "Is My Boyfriend Dumb?" */
  shortName?: string;
  /** Sticker above the H1, default "12 questions · about 2 min · free result". */
  introBadge?: string;
  /** Trust / fairness line under the subtitle. */
  introNote?: string;
  /** Start button text, default "Start the quiz →". */
  startLabel?: string;
  /** Encouragement shown above question N (1-based), e.g. { 5: "A pattern is already showing…" }. */
  milestones?: Record<number, string>;
  /** Honest score line. Tokens: {A} {B} {C} {total} {score} {max}. barLetter fills the bar with that letter's share. */
  scoreText?: { template: string; barLetter?: OptionKey };
  /** Custom result picker (overrides points/dominant). Return a result id. Must be unit-tested. */
  resolveResult?: (counts: Counts, answers: Record<number, OptionKey>) => string;
  /** Question ids in the order to search for her receipt line (most telling first). Defaults to quiz order. */
  tellPriority?: number[];
  /** Per-letter override of tellPriority, e.g. { B: [1, 4] } so a "can't" receipt quotes the funniest answer. */
  tellPriorityByLetter?: Partial<Record<OptionKey, number[]>>;
  /** "self": the quiz is about her or her partner. "about-friend": share image/text never include a score or quotes. */
  shareMode?: "self" | "about-friend";
  /** Share text template. Tokens: {title} {label} {shareLine} {score} {url}. */
  shareText?: string;
  /** Extra line shown in the checkout modal, e.g. "For adults 18+." */
  checkoutNote?: string;
  /** SEO questions & answers rendered under the quiz, with FAQPage JSON-LD. */
  faq?: FaqItem[];
}

export interface CheckoutItem {
  item_id: string;
  item_name: string;
  price: number;
}

/* ---- Phase 2: the products themselves ---- */

export interface LitmusDay {
  day: number;
  title: string;
  /** What she does today. */
  action: string;
  /** What to notice about his response. */
  watch: string;
}

/** The breakdown product's personal part, one per result. */
export interface Playbook {
  headline: string;
  whatsHappening: string[];
  litmusName: string;
  litmus: LitmusDay[];
  stay: string[];
  walk: string[];
  /** Headings for the two lists; default "Signs to stay" / "Signs to walk". */
  stayLabel?: string;
  walkLabel?: string;
  closing: string;
  /** Decoders, checklists, etc., shown after the scorecard. */
  extras?: ExtraSection[];
}

export interface Script {
  id: string;
  scenario: string;
  /** One line on why this reply works. */
  why: string;
  first: string;
  firmer: string;
}

/**
 * The public part of each result's 7-day plan, keyed by result id: its name,
 * Day 1 in full and the later days by title only. Safe to ship to every visitor.
 */
export type PlanPreviewData = Record<string, { name: string; first: { title: string; action: string }; later: string[] }>;

/** The public part of a script pack: scenario names and a few sample first lines, safe to ship to every visitor. */
export interface ScriptPreviewData {
  scenarios: { id: string; scenario: string }[];
  /** First replies by script id, only for the samples shown at checkout. */
  samples: Record<string, string>;
}

export interface ScriptPack {
  title: string;
  intro: string;
  rules: string[];
  scripts: Script[];
  /** Headings on each script card; default "Send this" / "If he deflects". */
  firstLabel?: string;
  firmerLabel?: string;
  /** Printable lists etc., shown after the scripts. */
  extras?: ExtraSection[];
}
