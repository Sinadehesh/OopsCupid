/**
 * PRICING: the one place every price, the currency and each bucket's offer
 * copy live (Dec 17, 2026). The checkout catalogue (lib/stripe/products.ts),
 * the quiz unlock cards, the FAQs, the homepage and the footer all read from
 * here, so a price can never say one thing on a page and charge another.
 *
 * Safe for the browser: amounts only, no keys. Stripe is sent the amount as
 * inline price_data by the server, so there are no dashboard Price IDs.
 *
 * Every quiz carries a `bucket` that determines the offers on the result page.
 *   pure_comedy          a manual, short guide or Reply Deck for a solo player
 *                        and a two-player comparison on supported quizzes
 *   relatable_pain       a tactical deep-dive: the $6.99 breakdown or $4.99 read
 *   clinical_diagnostic  the $19.99 full report, programmes and the Pattern Pass
 */

export type MonetizationBucket = "pure_comedy" | "relatable_pain" | "clinical_diagnostic";
export const BUCKET_IDS: readonly MonetizationBucket[] = ["pure_comedy", "relatable_pain", "clinical_diagnostic"];

/** Stripe's currency code; every price below is in it. US dollars since Dec 8, 2026 (main market: USA). */
export const CURRENCY = "usd" as const;
/** ISO code for analytics (GA4 wants upper case). */
export const CURRENCY_CODE = "USD" as const;
export const CURRENCY_SYMBOL = "$";

/** Every price on the site, in cents. */
export const PRICE = {
  /** pure_comedy: the 2-player Compare & Roast unlock. */
  compare: 299,
  /** 24 situations and three tones each, usable without a second player. */
  replyDeck: 299,
  /** relatable_pain: a 12-question quiz's tactical breakdown (scorecard + 7-day plan). */
  tactical: 699,
  /** relatable_pain: that quiz's script pack ("what to text"), as add-on or upsell. */
  tacticalScripts: 399,
  /** relatable_pain and clinical checklists: a personal written read of what she ticked. */
  quickRead: 499,
  /** clinical_diagnostic: the full report (also unlocks every report, read and guide). */
  fullReport: 1999,
  /** The full report plus the matched 4-week programme. */
  reportProgramme: 2999,
  /** Every guided programme plus every report. */
  patternPass: 4900,
  /** One guided programme. */
  programme: 1900,
  /** The First Date Field Kit, alone or with the attraction report. */
  firstDateKit: 700,
  reportFirstDate: 2699,
  /** A short guide. */
  guide: 199,
  /** The Hinge Prompt Pack (/hinge-prompts): every answer, opener and bio built from hers. */
  promptPack: 699,
  /** pure_comedy: The Owner's Manual (Dec 22, 2026), an 8-page printable about him, her or you. */
  ownersManual: 499,
  /** OopsCupid Private (Dec 19, 2026): each $249 kit under /private/kits (one price for the line). */
  privateKit: 24900,
} as const;
export type PriceKey = keyof typeof PRICE;

/** "$2.99", "$49": the way every price is written on the site. */
export function money(cents: number): string {
  return cents % 100 === 0 ? `${CURRENCY_SYMBOL}${cents / 100}` : `${CURRENCY_SYMBOL}${(cents / 100).toFixed(2)}`;
}
/** money() for a named price. */
export const priceOf = (key: PriceKey) => money(PRICE[key]);
/** The price as a plain number of dollars (2.99), for components that take a number. */
export const dollars = (key: PriceKey) => PRICE[key] / 100;

/** What each bucket sells, in the words the site uses. Keep it playful where the quiz is. */
export const BUCKET_OFFER: Record<
  MonetizationBucket,
  { name: string; price: PriceKey; cta: string; line: string; faqQ: string; faqA: string }
> = {
  pure_comedy: {
    name: "Compare & Roast",
    price: "compare",
    cta: `Unlock the roast · ${priceOf("compare")}`,
    line: "Send it to them. When they've played, see every answer you two disagreed on, side by side, roasted.",
    faqQ: "Is it free?",
    faqA: `Yes. Your result and your receipt card are free. The only paid extra is the 2-player Compare & Roast: send the quiz to them, and once they've played, ${priceOf("compare")} shows every answer you disagreed on, roasted, as a story card. One payment, no subscription.`,
  },
  relatable_pain: {
    name: "The tactical breakdown",
    price: "tactical",
    cta: `See what to do next · ${priceOf("tactical")}`,
    line: "Your answers quoted back, what they mean, and exactly what to say next.",
    faqQ: "Is it free, and what's paid?",
    faqA: `Your result is free. If you want the next step, a personal breakdown of your answers with what to say next is ${priceOf("quickRead")} on the 40-second tests and ${priceOf("tactical")} on the 12-question quizzes. One payment, no subscription, 7-day refund.`,
  },
  clinical_diagnostic: {
    name: "The full report",
    price: "fullReport",
    cta: `Unlock the full report · ${priceOf("fullReport")}`,
    line: "The full written report behind your result, built from your answers.",
    faqQ: "Is it free, and what's paid?",
    faqA: `Your result is free. The full report is ${priceOf("fullReport")}, one payment, and it also unlocks every report, read and guide on the site. Guided programmes are ${priceOf("programme")} each or ${priceOf("patternPass")} for all of them. 7-day refund.`,
  },
};

/** What a comedy quiz's page sells, in plain words. A page may sell both, one or neither. */
export interface ComedySells {
  compare?: boolean;
  manual?: boolean;
  replyDeck?: boolean;
  guide?: string;
}
const MANUAL_FAQ = `the Owner's Manual, eight funny printable pages built from your answers, for ${priceOf("ownersManual")}`;
const COMPARE_FAQ = `the 2-player Compare & Roast: send the quiz to them, and once they've played, ${priceOf("compare")} shows every answer you disagreed on, roasted, as a story card`;

/**
 * The pricing question for a quiz's FAQ, always matching what its page sells.
 * Comedy pages differ, so they say what they sell (lib/monetization.ts
 * comedySells): until Dec 22, 2026 every one of them promised a 2-player
 * roast, including the which-type quizzes that never sold it.
 */
export function pricingFaq(bucket: MonetizationBucket, sells: ComedySells = { compare: true }): { q: string; a: string } {
  const o = BUCKET_OFFER[bucket];
  if (bucket !== "pure_comedy") return { q: o.faqQ, a: o.faqA };
  if (sells.replyDeck || sells.guide) {
    const second = sells.compare ? ` You can also send a free challenge and, after both play, buy ${COMPARE_FAQ}.` : "";
    const offer = sells.replyDeck
      ? `The optional Reply Deck gives you 72 messages for ${priceOf("replyDeck")}.`
      : `You can preview the guide “${sells.guide}” and get it for ${priceOf("guide")}.`;
    return { q: o.faqQ, a: `Yes. The result is free. ${offer}${second} Each purchase is a one-time payment with a 7-day refund.` };
  }
  if (sells.compare && sells.manual) {
    return { q: o.faqQ, a: `Yes. Your result and your receipt card are free. There are two paid extras, and you need neither: ${MANUAL_FAQ}, and ${COMPARE_FAQ}. One payment each, no subscription, 7-day refund.` };
  }
  if (sells.manual) {
    return { q: o.faqQ, a: `Yes. Your result is free, all of it. The only paid extra is ${MANUAL_FAQ}. One payment, no subscription, 7-day refund.` };
  }
  if (sells.compare) return { q: o.faqQ, a: o.faqA };
  return { q: o.faqQ, a: "Yes, all of it. There's nothing to pay for on this quiz." };
}

/** The price a bucket's result page shows first (for analytics' price_shown). */
export const bucketPrice = (bucket: MonetizationBucket) => PRICE[BUCKET_OFFER[bucket].price];
