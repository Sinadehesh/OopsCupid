import { CURRENCY, PRICE, money, priceOf } from "@/lib/pricing";
import type { PrivateKitSlug } from "@/lib/private/types";

/**
 * STRIPE PRODUCT CATALOG, the server-side source of truth.
 *
 * SECURITY: the browser only ever sends a SKU string. Amounts and price
 * IDs are resolved here, on the server, from this table. Never accept a
 * price, amount, or currency from the client, that is how checkout
 * tampering happens.
 *
 * These Price IDs are LIVE-mode objects in the "Oopscupid" Stripe
 * account (acct_1Tuq5BLxuKpAU8j4). Regenerate with
 * `stripe prices list --live` if products are ever recreated.
 */

export type Sku =
  | "reply-deck"
  | "compare"
  | "premium-report"
  | "report-workbook-bundle"
  | "quick-read"
  | "guide"
  | "breakdown"
  | "breakdown-scripts"
  | "scripts"
  | "programme"
  | "first-date-kit"
  | "report-first-date"
  | "pass-upgrade"
  | "report-programme"
  | "prompt-pack"
  | "owners-manual"
  | "private-offsite"
  | "private-dating"
  | "private-dossier"
  | "private-separation"
  | "private-rich-one";

export interface StripeProduct {
  sku: Sku;
  /** Cents, sent as inline price_data in CURRENCY. Server-side only. */
  amount: number;
  /** Display only: must match `amount` (tests/funnel checks this). */
  displayPrice: string;
  name: string;
  /** What the buyer gets, and how it reaches them. */
  grants: {
    /** Unlocks the premium report for this quiz topic (or all of them). */
    premiumReport: boolean;
    /** Unlocks every live guided programme under /workbook. */
    workbook: boolean;
    /** Requires a human to send a scheduling link after purchase. */
    coaching: boolean;
    /** Unlocks the written read for the one quick test it was bought on. */
    read?: boolean;
    /** Unlocks the breakdown of the one funnel quiz it was bought on (lib/funnel/slugs.ts). */
    breakdown?: boolean;
    /** Unlocks the script pack of the one funnel quiz it was bought on. */
    scripts?: boolean;
    /** Unlocks the one guided programme it was bought on (/workbook/<slug>). */
    programme?: boolean;
    /** Unlocks Compare & Roast on the one comedy quiz page it was bought on. */
    compare?: boolean;
    /** All 72 messages, including later visits and restored purchases. */
    replyDeck?: boolean;
    /** Unlocks the First Date Kit (/kits/first-date-kit). */
    kit?: boolean;
    /** Unlocks the Hinge Prompt Pack (/hinge-prompts), recorded as "prompts:pack". */
    promptPack?: boolean;
    /** Unlocks The Owner's Manual for the one quiz it was bought for (/owners-manual/<quiz>), recorded as "<quiz>:manual". */
    manual?: boolean;
    /** Unlocks one OopsCupid Private kit (/private/kits/<slug>), recorded as "private/<slug>". */
    privateKit?: PrivateKitSlug;
  };
}

export const STRIPE_PRODUCTS: Record<Sku, StripeProduct> = {
  "reply-deck": {
    sku: "reply-deck",
    amount: PRICE.replyDeck,
    displayPrice: priceOf("replyDeck"),
    name: "OopsCupid Reply Deck (72 replies)",
    grants: { premiumReport: false, workbook: false, coaching: false, replyDeck: true },
  },
  // pure_comedy quizzes (Dec 17): the 2-player Compare & Roast. Recorded as
  // "<slug>:compare" for the one comedy quiz page it was bought on.
  compare: {
    sku: "compare",
    amount: PRICE.compare,
    displayPrice: priceOf("compare"),
    name: "OopsCupid Compare & Roast",
    grants: { premiumReport: false, workbook: false, coaching: false, compare: true },
  },
  "premium-report": {
    sku: "premium-report",
    // 19.99 since Dec 2026, sent as inline price_data. The old €9.99 dashboard
    // Price was price_1UI5sNLxuKpAU8j4ZpfR1jRz.
    amount: PRICE.fullReport,
    displayPrice: priceOf("fullReport"),
    name: "All Reports Unlock",
    grants: { premiumReport: true, workbook: false, coaching: false },
  },
  "report-workbook-bundle": {
    sku: "report-workbook-bundle",
    // Was the EUR dashboard Price price_1UI5soLxuKpAU8j45s8h90pd until Dec 8,
    // 2026; now inline like everything else, so it is charged in dollars.
    amount: PRICE.patternPass,
    displayPrice: priceOf("patternPass"),
    name: "The Pattern Pass",
    grants: { premiumReport: true, workbook: true, coaching: false },
  },
  "quick-read": {
    sku: "quick-read",
    // No dashboard Price: the amount goes to Checkout as inline price_data,
    // decided here on the server like every other price.
    amount: PRICE.quickRead,
    displayPrice: priceOf("quickRead"),
    name: "Quick Read",
    grants: { premiumReport: false, workbook: false, coaching: false, read: true },
  },
  // One guided programme on its own, bought on that programme's page. The
  // $49 Pattern Pass (report-workbook-bundle) opens all seven.
  programme: {
    sku: "programme",
    amount: PRICE.programme,
    displayPrice: priceOf("programme"),
    name: "OopsCupid Guided Programme",
    grants: { premiumReport: false, workbook: false, coaching: false, programme: true },
  },
  // The First Date Kit: $7 on its own, or as the add-on with the attraction report.
  // The Pattern Pass for someone who already bought a programme or a report.
  // `amount` is the programme owner's price; /api/checkout charges what
  // passUpgradeAmount says for what the buyer owns, and refuses everyone else.
  "pass-upgrade": {
    sku: "pass-upgrade",
    amount: PRICE.patternPass - PRICE.programme,
    displayPrice: money(PRICE.patternPass - PRICE.programme),
    name: "The Pattern Pass (upgrade)",
    grants: { premiumReport: true, workbook: true, coaching: false },
  },
  "first-date-kit": {
    sku: "first-date-kit",
    amount: PRICE.firstDateKit,
    displayPrice: priceOf("firstDateKit"),
    name: "The First Date Field Kit",
    grants: { premiumReport: false, workbook: false, coaching: false, kit: true },
  },
  "report-first-date": {
    sku: "report-first-date",
    amount: PRICE.reportFirstDate,
    displayPrice: priceOf("reportFirstDate"),
    name: "All Reports Unlock + The First Date Field Kit",
    grants: { premiumReport: true, workbook: false, coaching: false, kit: true },
  },
  guide: {
    sku: "guide",
    amount: PRICE.guide,
    displayPrice: priceOf("guide"),
    name: "OopsCupid Guide",
    grants: { premiumReport: false, workbook: false, coaching: false, read: true },
  },
  // The relatable_pain 12-question quizzes (components/funnel): the tactical
  // breakdown, with an opt-in script pack as an order bump or as an upsell
  // afterwards. Prices in lib/pricing.ts. The comedy ones sell Compare & Roast.
  // Bought together they are one Checkout line, so the bump never needs a
  // second payment. Each unlocks only the quiz page it was bought on.
  breakdown: {
    sku: "breakdown",
    amount: PRICE.tactical,
    displayPrice: priceOf("tactical"),
    name: "OopsCupid Quiz Breakdown",
    grants: { premiumReport: false, workbook: false, coaching: false, breakdown: true },
  },
  "breakdown-scripts": {
    sku: "breakdown-scripts",
    amount: PRICE.tactical + PRICE.tacticalScripts,
    displayPrice: money(PRICE.tactical + PRICE.tacticalScripts),
    name: "OopsCupid Quiz Breakdown + Script Pack",
    grants: { premiumReport: false, workbook: false, coaching: false, breakdown: true, scripts: true },
  },
  // The in-depth reports' second option at checkout (Dec 4): the report plus
  // the 4-week programme matched to that quiz, $29.99 instead of $38.99
  // bought separately. The programme comes from programMetaForQuiz and is
  // recorded in the session metadata (app/api/checkout, /checkout/verify).
  "report-programme": {
    sku: "report-programme",
    amount: PRICE.reportProgramme,
    displayPrice: priceOf("reportProgramme"),
    name: "OopsCupid Full Report + Guided Programme",
    grants: { premiumReport: true, workbook: false, coaching: false, programme: true },
  },
  scripts: {
    sku: "scripts",
    amount: PRICE.tacticalScripts,
    displayPrice: priceOf("tacticalScripts"),
    name: "OopsCupid Script Pack",
    grants: { premiumReport: false, workbook: false, coaching: false, scripts: true },
  },
  // The Hinge Prompt Pack (Dec 18, 2026): every prompt answer, opener and bio
  // the writer builds from her answers. Sold only on /hinge-prompts.
  "prompt-pack": {
    sku: "prompt-pack",
    amount: PRICE.promptPack,
    displayPrice: priceOf("promptPack"),
    name: "OopsCupid Hinge Prompt Pack",
    grants: { premiumReport: false, workbook: false, coaching: false, promptPack: true },
  },
  // The Owner's Manual (Dec 22, 2026): an eight-page printable joke manual for
  // the person a comedy quiz was about. Sold from that quiz's result and opened
  // at /owners-manual/<quiz>. Its text is server only (lib/manual/content).
  "owners-manual": {
    sku: "owners-manual",
    amount: PRICE.ownersManual,
    displayPrice: priceOf("ownersManual"),
    name: "OopsCupid: The Owner's Manual (printable)",
    grants: { premiumReport: false, workbook: false, coaching: false, manual: true },
  },
  // OopsCupid Private (Dec 19, 2026): $249 kits for buyers with more at stake,
  // each sold only on its own page (/private/kits/<slug>, checked in
  // app/api/checkout). Their text is server only (lib/private/kits).
  "private-offsite": {
    sku: "private-offsite",
    amount: PRICE.privateKit,
    displayPrice: priceOf("privateKit"),
    name: "OopsCupid Private: The 48-Hour Couples Offsite",
    grants: { premiumReport: false, workbook: false, coaching: false, privateKit: "couples-offsite" },
  },
  "private-dating": {
    sku: "private-dating",
    amount: PRICE.privateKit,
    displayPrice: priceOf("privateKit"),
    name: "OopsCupid Private: The Private Dating Protocol",
    grants: { premiumReport: false, workbook: false, coaching: false, privateKit: "private-dating" },
  },
  "private-dossier": {
    sku: "private-dossier",
    amount: PRICE.privateKit,
    displayPrice: priceOf("privateKit"),
    name: "OopsCupid Private: The Before-the-Lawyer Dossier",
    grants: { premiumReport: false, workbook: false, coaching: false, privateKit: "second-marriage" },
  },
  // The receipt and checkout name stay neutral on purpose: buyers of the
  // separation playbook may share an inbox or a card statement.
  "private-separation": {
    sku: "private-separation",
    amount: PRICE.privateKit,
    displayPrice: priceOf("privateKit"),
    name: "OopsCupid Private: The Readiness File",
    grants: { premiumReport: false, workbook: false, coaching: false, privateKit: "quiet-separation" },
  },
  "private-rich-one": {
    sku: "private-rich-one",
    amount: PRICE.privateKit,
    displayPrice: priceOf("privateKit"),
    name: "OopsCupid Private: When You're the Rich One",
    grants: { premiumReport: false, workbook: false, coaching: false, privateKit: "rich-one" },
  },
};

/**
 * What the Pattern Pass upgrade costs this buyer, in cents, or null when
 * they own nothing it builds on. Priced so that no route to the Pass costs
 * more than the $49 Pass bought outright:
 *   a programme ($19) + $30 = $49
 *   a report ($19.99) + $29 = $48.99
 *   report + programme ($29.99), or both bought apart, + $19 = $48.98 or less
 * The checkout route charges this, PassButton shows it.
 */
export function passUpgradeAmount(owns: { premiumReport?: boolean; programme?: boolean }): number | null {
  // What they already paid comes off the Pass, rounded down to whole dollars.
  const remaining = (paid: number) => Math.floor((PRICE.patternPass - paid) / 100) * 100;
  if (owns.premiumReport && owns.programme) return remaining(PRICE.reportProgramme);
  if (owns.programme) return remaining(PRICE.programme);
  if (owns.premiumReport) return remaining(PRICE.fullReport);
  return null;
}

/**
 * Every price on the site is in US dollars since Dec 8, 2026 (the main market
 * is the USA). Before that the same numbers were euros. Checkout charges
 * CURRENCY; the account pays out in euros, so Stripe converts each sale.
 */
export { CURRENCY };

/** Kept for existing callers: the same as money() in lib/pricing.ts. */
export const priceLabel = money;

export function isSku(value: unknown): value is Sku {
  return typeof value === "string" && value in STRIPE_PRODUCTS;
}
