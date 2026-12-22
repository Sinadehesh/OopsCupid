import { NextRequest, NextResponse } from "next/server";
import { getStripe, siteUrl } from "@/lib/stripe/server";
import { CURRENCY, STRIPE_PRODUCTS, type Sku } from "@/lib/stripe/products";
import { isFunnelSlug } from "@/lib/funnel/slugs";
import { bucketOf } from "@/lib/monetization";
import { isManualSlug, manualPath, manualReturn } from "@/lib/manual/catalogue";
import { longTest } from "@/lib/email/content";
import { readEmailToken } from "@/lib/email/token";

export const dynamic = "force-dynamic";

/**
 * The buy button in a result email: one tap from the inbox to Stripe Checkout.
 *
 *   /api/email/buy?k=funnel&q=is-he-a-mamas-boy  → that quiz's tactical breakdown (not on a comedy quiz)
 *   /api/email/buy?k=report&q=is-he-cheating     → the full report
 *   /api/email/buy?k=manual&q=<quiz>&r=<result>  → that result's page of The Owner's Manual, to
 *                                                  type the name first (no Stripe session here)
 *
 * Only these products, only on pages that sell them (the same pairing
 * rules as /api/checkout), and the price comes from STRIPE_PRODUCTS. A Stripe
 * session expires, so it is made when she taps, not when the email is sent.
 * `t` is a signed token for her address (lib/email/token.ts), used only to
 * fill in the email on the Stripe page. Anything wrong sends her to the quiz
 * page instead of an error.
 *
 * The session's metadata matches /api/checkout's (sku, returnTo), so
 * /unlocked and the webhook treat it exactly like a purchase made on the page.
 */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const kind = q.get("k");
  const slug = (q.get("q") ?? "").replace(/^\/+/, "");
  const origin = siteUrl();

  if (kind === "manual" && isManualSlug(slug)) {
    const to = manualPath(slug, q.get("r") ?? "");
    // An unknown result goes to the quiz itself.
    const path = manualReturn(to)?.type ? `${to}&` : `/${slug}?`;
    return NextResponse.redirect(new URL(`${path}utm_source=email&utm_medium=result_buy`, origin), 303);
  }

  // A joke quiz no longer sells the breakdown (lib/pricing.ts): a buy link in an
  // email sent before Dec 17 takes her back to the quiz, where Compare & Roast is.
  if (kind === "funnel" && isFunnelSlug(slug) && bucketOf(slug) === "pure_comedy") {
    return NextResponse.redirect(new URL(`/${slug}?utm_source=email&utm_medium=result_buy`, origin), 303);
  }

  let sku: Sku | null = null;
  if (kind === "funnel" && isFunnelSlug(slug)) sku = "breakdown";
  else if (kind === "report" && longTest(slug)) sku = "premium-report";
  if (!sku) return NextResponse.redirect(new URL("/quizzes", origin), 303);

  const returnTo = `/${slug}`;
  const fallback = NextResponse.redirect(new URL(`${returnTo}?utm_source=email&utm_medium=result_buy`, origin), 303);
  const email = readEmailToken("buy", q.get("t"));
  const product = STRIPE_PRODUCTS[sku];

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: [
        { quantity: 1, price_data: { currency: CURRENCY, unit_amount: product.amount, product_data: { name: product.name } } },
      ],
      ...(email ? { customer_email: email } : {}),
      success_url: `${origin}/unlocked?session_id={CHECKOUT_SESSION_ID}&next=${encodeURIComponent(returnTo)}`,
      cancel_url: `${origin}${returnTo}?checkout=cancelled`,
      allow_promotion_codes: true,
      billing_address_collection: "auto",
      metadata: { sku, returnTo, source: "email" },
      payment_intent_data: { metadata: { sku, source: "email" }, description: product.name },
    });
    return session.url ? NextResponse.redirect(session.url, 303) : fallback;
  } catch (err) {
    console.error("[email/buy]", err instanceof Error ? err.message : err);
    return fallback;
  }
}
