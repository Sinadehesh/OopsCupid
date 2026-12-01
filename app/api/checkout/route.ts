import { NextRequest, NextResponse } from "next/server";
import { getStripe, siteUrl } from "@/lib/stripe/server";
import { STRIPE_PRODUCTS, isSku } from "@/lib/stripe/products";
import { cleanVia } from "@/lib/creators";
import { isFunnelSlug } from "@/lib/funnel/slugs";
import { programBySlug } from "@/lib/programs/registry";
import { ACCESS_COOKIE, readAccessToken } from "@/lib/stripe/access";

export const dynamic = "force-dynamic";

/**
 * Creates a Stripe Checkout Session and returns its hosted URL.
 *
 * The client sends only { sku, email?, returnTo?, via? }. The price is looked
 * up server-side from STRIPE_PRODUCTS, a tampered request can change
 * WHICH product is bought, never what it costs.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { sku, email, returnTo } = body ?? {};
    // A creator's code (lib/creators.ts), stored on the payment for commission.
    const via = cleanVia(body?.via);

    if (!isSku(sku)) {
      return NextResponse.json({ error: "Unknown product." }, { status: 400 });
    }

    const product = STRIPE_PRODUCTS[sku];
    const origin = siteUrl();

    // Only allow same-site return paths, an open redirect here would let
    // someone send a "you paid" link that bounces to their own domain.
    const safeReturn =
      typeof returnTo === "string" && returnTo.startsWith("/") && !returnTo.startsWith("//")
        ? returnTo
        : "/";

    // A funnel-quiz product only means something on its own quiz page: refuse
    // the pair before taking money for an entitlement that would be dropped.
    if (product.grants.breakdown || product.grants.scripts) {
      const slug = safeReturn.split(/[?#]/)[0].replace(/^\//, "");
      if (!isFunnelSlug(slug)) {
        return NextResponse.json({ error: "This product isn't sold on that page." }, { status: 400 });
      }
    }

    // The €30 upgrade is only for someone who owns a single programme and not the Pass.
    if (sku === "pass-upgrade") {
      const claims = readAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
      const ownsOne = Boolean(claims?.reads?.some((r) => r.startsWith("programmes/")));
      if (!ownsOne || claims?.workbook) {
        return NextResponse.json({ error: "The upgrade price is for people who already own a programme." }, { status: 400 });
      }
    }

    if (product.grants.programme) {
      const slug = safeReturn.match(/^\/workbook\/([a-z0-9-]+)/)?.[1];
      if (!slug || programBySlug(slug)?.status !== "live") {
        return NextResponse.json({ error: "Choose a programme first." }, { status: 400 });
      }
    }

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        product.priceId
          ? { price: product.priceId, quantity: 1 }
          : {
              quantity: 1,
              price_data: {
                currency: "eur",
                unit_amount: product.amount!,
                product_data: { name: product.name },
              },
            },
      ],
      // Buyer identity: prefill when the quiz already collected an email.
      ...(typeof email === "string" && email.includes("@") ? { customer_email: email } : {}),
      success_url: `${origin}/unlocked?session_id={CHECKOUT_SESSION_ID}&next=${encodeURIComponent(safeReturn)}`,
      cancel_url: `${origin}${safeReturn}`,
      allow_promotion_codes: true,
      billing_address_collection: "auto",
      metadata: { sku, returnTo: safeReturn, ...(via ? { via } : {}) },
      payment_intent_data: {
        metadata: { sku, ...(via ? { via } : {}) },
        description: product.name,
      },
    });

    if (!session.url) {
      return NextResponse.json({ error: "Checkout could not be started." }, { status: 502 });
    }

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    // Never echo the raw Stripe error to the browser; it can contain
    // account and key details.
    console.error("[checkout]", err?.message ?? err);
    const configured = Boolean(process.env.STRIPE_SECRET_KEY);
    return NextResponse.json(
      {
        error: configured
          ? "Checkout is temporarily unavailable. Please try again."
          : "Payments are not configured yet.",
      },
      { status: 500 }
    );
  }
}
