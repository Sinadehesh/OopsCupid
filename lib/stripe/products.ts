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
  | "ultimate-bundle"
  | "clarity-call"
  | "reset-program"
  | "quick-read"
  | "guide"
  | "breakdown"
  | "breakdown-scripts"
  | "scripts";

export interface StripeProduct {
  sku: Sku;
  /** A live Stripe Price. Or, when absent, `amount` is sent inline. */
  priceId?: string;
  /** Cents, sent as inline price_data, still server-side only. */
  amount?: number;
  /** Display only: Stripe charges the amount attached to priceId. */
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
  };
}

export const STRIPE_PRODUCTS: Record<Sku, StripeProduct> = {
  "premium-report": {
    sku: "premium-report",
    // €19.99 since Dec 2026, sent as inline price_data. The old €9.99 dashboard
    // Price was price_1UI5sNLxuKpAU8j4ZpfR1jRz.
    amount: 1999,
    displayPrice: "€19.99",
    name: "All Reports Unlock",
    grants: { premiumReport: true, workbook: false, coaching: false },
  },
  "report-workbook-bundle": {
    sku: "report-workbook-bundle",
    priceId: "price_1UI5soLxuKpAU8j45s8h90pd",
    displayPrice: "€49",
    name: "The Pattern Pass",
    grants: { premiumReport: true, workbook: true, coaching: false },
  },
  "ultimate-bundle": {
    sku: "ultimate-bundle",
    priceId: "price_1UI5srLxuKpAU8j4bqRDtd4F",
    displayPrice: "€59",
    name: "The Ultimate Bundle",
    grants: { premiumReport: true, workbook: true, coaching: true },
  },
  "clarity-call": {
    sku: "clarity-call",
    priceId: "price_1UI5scLxuKpAU8j4Kgz2ZjPL",
    displayPrice: "€49",
    name: "60-Minute Clarity Session",
    grants: { premiumReport: false, workbook: false, coaching: true },
  },
  "quick-read": {
    sku: "quick-read",
    // No dashboard Price: the amount goes to Checkout as inline price_data,
    // decided here on the server like every other price.
    amount: 899,
    displayPrice: "€8.99",
    name: "Quick Read",
    grants: { premiumReport: false, workbook: false, coaching: false, read: true },
  },
  guide: {
    sku: "guide",
    amount: 199,
    displayPrice: "€1.99",
    name: "OopsCupid Guide",
    grants: { premiumReport: false, workbook: false, coaching: false, read: true },
  },
  // The 12-question quizzes (components/funnel): a €4.99 breakdown, with an
  // opt-in €8.99 script pack as an order bump or as an upsell afterwards.
  // Bought together they are one Checkout line, so the bump never needs a
  // second payment. Each unlocks only the quiz page it was bought on.
  breakdown: {
    sku: "breakdown",
    amount: 499,
    displayPrice: "€4.99",
    name: "OopsCupid Quiz Breakdown",
    grants: { premiumReport: false, workbook: false, coaching: false, breakdown: true },
  },
  "breakdown-scripts": {
    sku: "breakdown-scripts",
    amount: 1398,
    displayPrice: "€13.98",
    name: "OopsCupid Quiz Breakdown + Script Pack",
    grants: { premiumReport: false, workbook: false, coaching: false, breakdown: true, scripts: true },
  },
  scripts: {
    sku: "scripts",
    amount: 899,
    displayPrice: "€8.99",
    name: "OopsCupid Script Pack",
    grants: { premiumReport: false, workbook: false, coaching: false, scripts: true },
  },
  "reset-program": {
    sku: "reset-program",
    priceId: "price_1UI5sfLxuKpAU8j4dIM5BeNe",
    displayPrice: "€179",
    name: "The 4-Week Pattern Reset",
    grants: { premiumReport: false, workbook: false, coaching: true },
  },
};

export function isSku(value: unknown): value is Sku {
  return typeof value === "string" && value in STRIPE_PRODUCTS;
}
