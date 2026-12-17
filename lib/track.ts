"use client";

import { track as vercelTrack } from "@vercel/analytics";
import { markDone } from "./progress";
import { STRIPE_PRODUCTS, isSku } from "./stripe/products";
import { countStep } from "./funnelCount";
import { croEvent, croOnce, lastCheckout, rememberCheckout } from "./analytics";

/**
 * FUNNEL EVENTS
 *
 * The site had no measurement at all, so nobody could say whether the
 * problem was traffic, the quiz being too long, the paywall, or checkout.
 * These six events answer that question:
 *
 *   quiz_start     → quiz_question_50pct → quiz_complete
 *   → email_submit → paywall_view → checkout_click → purchase
 *
 * Every step is a place people leave. Naming them is what turns "nobody
 * buys" into "73% drop at question 30, the quiz is too long".
 *
 * Keep the property values low-cardinality (a slug, a band name): Vercel
 * groups by value, so free-text kills the report.
 */

type Props = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function send(event: string, props?: Props) {
  // Our own counter (lib/funnelCount.ts): the one that is actually stored.
  const quiz = props?.quiz ?? props?.sku ?? props?.target ?? "";
  countStep(event, typeof quiz === "string" ? quiz : String(quiz));
  try {
    vercelTrack(event, props);
  } catch {
    // Analytics must never break a page. Especially not a paid one.
  }
  try {
    // The same funnel into Google Tag Manager's data layer, so each step
    // can become a Google Analytics event with one trigger in GTM.
    (window.dataLayer = window.dataLayer || []).push({ event, ...props });
  } catch {
    // Same rule.
  }
}

/** Someone landed on a quiz and started answering. */
export const trackQuizStart = (quiz: string) => {
  send("quiz_start", { quiz });
  croEvent("quiz_started", quiz);
};

/** Halfway. The single most useful drop-off marker for long quizzes. */
export const trackQuizHalfway = (quiz: string, questions: number) =>
  send("quiz_halfway", { quiz, questions });

/** Answers finished, before any email gate. */
export const trackQuizComplete = (quiz: string, questions: number) => {
  markDone(quiz);
  send("quiz_complete", { quiz, questions });
  croEvent("quiz_completed", quiz, { extra: { questions } });
};

/** Email captured. The gap between complete and this is the gate's cost. */
export const trackEmailSubmit = (quiz: string) => send("email_submit", { quiz });

/** The email pop-up appeared, and was closed without sending. Submit rate = email_submit / email_prompt. */
export const trackEmailPrompt = (quiz: string) => send("email_prompt", { quiz });
export const trackEmailSkip = (quiz: string) => send("email_skip", { quiz });

/** The free result rendered. */
export const trackResultView = (quiz: string, band: string) =>
  send("result_view", { quiz, band });

/** The paywall was actually seen (not just present in the DOM). */
export const trackPaywallView = (quiz: string, band: string, priceCents?: number) => {
  send("paywall_view", { quiz, band });
  croOnce(`paywall:${quiz}:${band}`, () => croEvent("paywall_viewed", quiz, { price: priceCents }));
};

/** They opened the last step before payment (the funnel quizzes' checkout sheet). */
export const trackCheckoutOpen = (quiz: string, sku: string) =>
  send("checkout_open", { quiz, sku });

/** They pressed the button. Everything after this is Stripe's problem. */
export const trackCheckoutClick = (quiz: string, sku: string) => {
  send("checkout_click", { quiz, sku });
  const cents = isSku(sku) ? STRIPE_PRODUCTS[sku].amount : undefined;
  croEvent("checkout_clicked", quiz, { price: cents, extra: { sku } });
  rememberCheckout(quiz, sku, cents ?? 0);
};

/**
 * Verified paid, fired once on /unlocked. Carries the value and currency so
 * GTM can pass them to GA4 and the Meta Pixel (Purchase event), which is what
 * lets an ad campaign optimise for revenue rather than for clicks.
 */
export const trackPurchase = (sku: string, paidCents?: number) => {
  const product = isSku(sku) ? STRIPE_PRODUCTS[sku] : undefined;
  // What Stripe actually charged (after a promo code, or the upgrade's
  // owner-based price) beats the list price, so ad return is measured on real money.
  const value =
    typeof paidCents === "number" && paidCents >= 0
      ? paidCents / 100
      : (product?.amount ?? 0) / 100;
  send("purchase", { sku, value, currency: "USD" });
  const last = lastCheckout();
  croEvent("purchase_completed", last?.sku === sku ? last.slug : "", {
    price: Math.round(value * 100),
    bucket: last?.sku === sku && last.bucket ? last.bucket : undefined,
    extra: { sku },
  });
};

/** A share sheet was opened or a result link copied, the viral loop. */
export const trackShare = (quiz: string, method: string) =>
  send("share", { quiz, method });

/** A tap on a homepage test tile, so the tiles can be ranked by use. */
export const trackHomeClick = (target: string) => send("home_click", { target });

/** A tap through to the merch shop, by where it was tapped. */
export const trackShopClick = (where: string) => send("shop_click", { where });
