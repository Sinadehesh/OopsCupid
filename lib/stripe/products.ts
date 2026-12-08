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
  | "report-programme";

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
    /** Unlocks the First Date Kit (/kits/first-date-kit). */
    kit?: boolean;
  };
}

export const STRIPE_PRODUCTS: Record<Sku, StripeProduct> = {
  "premium-report": {
    sku: "premium-report",
    // 19.99 since Dec 2026, sent as inline price_data. The old €9.99 dashboard
    // Price was price_1UI5sNLxuKpAU8j4ZpfR1jRz.
    amount: 1999,
    displayPrice: "$19.99",
    name: "All Reports Unlock",
    grants: { premiumReport: true, workbook: false, coaching: false },
  },
  "report-workbook-bundle": {
    sku: "report-workbook-bundle",
    // Was the EUR dashboard Price price_1UI5soLxuKpAU8j45s8h90pd until Dec 8,
    // 2026; now inline like everything else, so it is charged in dollars.
    amount: 4900,
    displayPrice: "$49",
    name: "The Pattern Pass",
    grants: { premiumReport: true, workbook: true, coaching: false },
  },
  "quick-read": {
    sku: "quick-read",
    // No dashboard Price: the amount goes to Checkout as inline price_data,
    // decided here on the server like every other price.
    amount: 899,
    displayPrice: "$8.99",
    name: "Quick Read",
    grants: { premiumReport: false, workbook: false, coaching: false, read: true },
  },
  // One guided programme on its own, bought on that programme's page. The
  // $49 Pattern Pass (report-workbook-bundle) opens all seven.
  programme: {
    sku: "programme",
    amount: 1900,
    displayPrice: "$19",
    name: "OopsCupid Guided Programme",
    grants: { premiumReport: false, workbook: false, coaching: false, programme: true },
  },
  // The First Date Kit: $7 on its own, or as the add-on with the attraction report.
  // The Pattern Pass for someone who already bought a programme or a report.
  // `amount` is the programme owner's price; /api/checkout charges what
  // passUpgradeAmount says for what the buyer owns, and refuses everyone else.
  "pass-upgrade": {
    sku: "pass-upgrade",
    amount: 3000,
    displayPrice: "$30",
    name: "The Pattern Pass (upgrade)",
    grants: { premiumReport: true, workbook: true, coaching: false },
  },
  "first-date-kit": {
    sku: "first-date-kit",
    amount: 700,
    displayPrice: "$7",
    name: "The First Date Field Kit",
    grants: { premiumReport: false, workbook: false, coaching: false, kit: true },
  },
  "report-first-date": {
    sku: "report-first-date",
    amount: 2699,
    displayPrice: "$26.99",
    name: "All Reports Unlock + The First Date Field Kit",
    grants: { premiumReport: true, workbook: false, coaching: false, kit: true },
  },
  guide: {
    sku: "guide",
    amount: 199,
    displayPrice: "$1.99",
    name: "OopsCupid Guide",
    grants: { premiumReport: false, workbook: false, coaching: false, read: true },
  },
  // The 12-question quizzes (components/funnel): a $9.99 breakdown (€4.99
  // until Dec 4, 2026: too little to ever pay for an ad click), with an
  // opt-in $8.99 script pack as an order bump or as an upsell afterwards.
  // Bought together they are one Checkout line, so the bump never needs a
  // second payment. Each unlocks only the quiz page it was bought on.
  breakdown: {
    sku: "breakdown",
    amount: 999,
    displayPrice: "$9.99",
    name: "OopsCupid Quiz Breakdown",
    grants: { premiumReport: false, workbook: false, coaching: false, breakdown: true },
  },
  "breakdown-scripts": {
    sku: "breakdown-scripts",
    amount: 1898,
    displayPrice: "$18.98",
    name: "OopsCupid Quiz Breakdown + Script Pack",
    grants: { premiumReport: false, workbook: false, coaching: false, breakdown: true, scripts: true },
  },
  // The in-depth reports' second option at checkout (Dec 4): the report plus
  // the 4-week programme matched to that quiz, $29.99 instead of $38.99
  // bought separately. The programme comes from programMetaForQuiz and is
  // recorded in the session metadata (app/api/checkout, /checkout/verify).
  "report-programme": {
    sku: "report-programme",
    amount: 2999,
    displayPrice: "$29.99",
    name: "OopsCupid Full Report + Guided Programme",
    grants: { premiumReport: true, workbook: false, coaching: false, programme: true },
  },
  scripts: {
    sku: "scripts",
    amount: 899,
    displayPrice: "$8.99",
    name: "OopsCupid Script Pack",
    grants: { premiumReport: false, workbook: false, coaching: false, scripts: true },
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
  if (owns.premiumReport && owns.programme) return 1900;
  if (owns.programme) return 3000;
  if (owns.premiumReport) return 2900;
  return null;
}

/**
 * Every price on the site is in US dollars since Dec 8, 2026 (the main market
 * is the USA). Before that the same numbers were euros. Checkout charges
 * CURRENCY; the account pays out in euros, so Stripe converts each sale.
 */
export const CURRENCY = "usd" as const;

export function priceLabel(cents: number): string {
  return cents % 100 === 0 ? `$${cents / 100}` : `$${(cents / 100).toFixed(2)}`;
}

export function isSku(value: unknown): value is Sku {
  return typeof value === "string" && value in STRIPE_PRODUCTS;
}
