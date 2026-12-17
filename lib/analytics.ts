"use client";

import { track as vercelTrack } from "@vercel/analytics";
import { BUCKET_BY_SLUG } from "./bucketMap";
import { CURRENCY_CODE, bucketPrice, type MonetizationBucket } from "./pricing";
import { countStep } from "./funnelCount";

/**
 * THE CRO FUNNEL EVENTS (Dec 17, 2026), one name per step, every one tagged
 *   { quiz_slug, monetization_bucket, price_shown, currency }
 * so GA4 can split conversion by bucket (is the $2.99 roast outselling the
 * $6.99 breakdown?) and by quiz.
 *
 *   quiz_started → quiz_completed → share_card_downloaded / challenge_link_shared
 *   → challenge_opened_by_player2 → paywall_viewed → checkout_clicked → purchase_completed
 *
 * Each goes to GA4 (gtag, which only sends once the visitor's consent allows
 * it, see app/layout.tsx), the GTM data layer and Vercel Analytics. The three
 * viral steps are also counted by the site's own counter (lib/funnelCount.ts),
 * which already counts the others under their older names.
 *
 * price_shown is in dollars (2.99), the way GA4 reads a value.
 */

export const CRO_EVENTS = [
  "quiz_started",
  "quiz_completed",
  "share_card_downloaded",
  "challenge_link_shared",
  "challenge_opened_by_player2",
  "paywall_viewed",
  "checkout_clicked",
  "purchase_completed",
] as const;
export type CroEvent = (typeof CRO_EVENTS)[number];

/** The counter's name for the steps it didn't count before. */
const COUNTER: Partial<Record<CroEvent, string>> = {
  share_card_downloaded: "share_card",
  challenge_link_shared: "challenge_shared",
  challenge_opened_by_player2: "challenge_opened",
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const strip = (s: string) => s.replace(/^\/+/, "").split(/[?#]/)[0];

/** A page's bucket, from the generated map (lib/bucketMap.ts). */
export function bucketFor(slug: string): MonetizationBucket | undefined {
  return BUCKET_BY_SLUG[strip(slug)];
}

export interface CroParams {
  quiz_slug: string;
  monetization_bucket: MonetizationBucket | "none";
  price_shown: number;
  currency: string;
  [k: string]: string | number | boolean;
}

/** The params every event carries. price is in cents; it defaults to what the bucket sells first. */
export function croParams(slug: string, opts: { price?: number; bucket?: MonetizationBucket; extra?: Record<string, string | number | boolean> } = {}): CroParams {
  const quiz_slug = strip(slug);
  const bucket = opts.bucket ?? bucketFor(quiz_slug);
  const cents = opts.price ?? (bucket ? bucketPrice(bucket) : 0);
  return { quiz_slug, monetization_bucket: bucket ?? "none", price_shown: Math.round(cents) / 100, currency: CURRENCY_CODE, ...(opts.extra ?? {}) };
}

/** Send one funnel event. Never throws: analytics must not break a page, least of all a paid one. */
export function croEvent(name: CroEvent, slug: string, opts?: Parameters<typeof croParams>[1]) {
  if (typeof window === "undefined") return;
  const params = croParams(slug, opts);
  try {
    window.gtag?.("event", name, params);
  } catch {
    /* ignore */
  }
  try {
    (window.dataLayer = window.dataLayer || []).push({ event: `oc_${name}`, ...params });
  } catch {
    /* ignore */
  }
  try {
    vercelTrack(name, params);
  } catch {
    /* ignore */
  }
  const step = COUNTER[name];
  if (step) countStep(step, params.quiz_slug);
}

/** Fire once per browser tab session for a key (a reload or the trip back from Stripe must not count twice). */
export function croOnce(key: string, fire: () => void) {
  try {
    const k = `cro:${key}`;
    if (sessionStorage.getItem(k)) return;
    sessionStorage.setItem(k, "1");
  } catch {
    /* private mode: count it */
  }
  fire();
}

/* Checkout → purchase: /unlocked doesn't know which quiz sent her, so the checkout click leaves a note. */
const LAST = "cro:last-checkout";

export function rememberCheckout(slug: string, sku: string, cents: number, bucket?: MonetizationBucket) {
  try {
    sessionStorage.setItem(LAST, JSON.stringify({ slug: strip(slug), sku, cents, bucket: bucket ?? bucketFor(slug) ?? null }));
  } catch {
    /* ignore */
  }
}

export function lastCheckout(): { slug: string; sku: string; cents: number; bucket: MonetizationBucket | null } | null {
  try {
    const raw = sessionStorage.getItem(LAST);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
