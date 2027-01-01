import { NextRequest, NextResponse } from "next/server";
import { getStripe, siteUrl } from "@/lib/stripe/server";
import { CURRENCY, STRIPE_PRODUCTS, isSku, passUpgradeAmount } from "@/lib/stripe/products";
import { cleanVia } from "@/lib/creators";
import { isFunnelSlug } from "@/lib/funnel/slugs";
import { bucketOf, compareKindOf } from "@/lib/monetization";
import { programBySlug } from "@/lib/programs/registry";
import { programMetaForQuiz } from "@/lib/programs/meta";
import { ACCESS_COOKIE, readAccessToken } from "@/lib/stripe/access";
import { privateReturnOk } from "@/lib/private/catalogue";
import { deck } from "@/lib/replies/deck";
import { DECK_READ, isDeckPath } from "@/lib/replies/catalogue";
import { manualReturn } from "@/lib/manual/catalogue";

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
      // The comedy quizzes sell Compare & Roast, never the tactical breakdown.
      if (!isFunnelSlug(slug) || bucketOf(slug) === "pure_comedy") {
        return NextResponse.json({ error: "This product isn't sold on that page." }, { status: 400 });
      }
    }
    // Nor does a joke page sell the personal read (lib/pricing.ts buckets).
    if (sku === "quick-read" && bucketOf(safeReturn) === "pure_comedy") {
      return NextResponse.json({ error: "This product isn't sold on that page." }, { status: 400 });
    }
    if (product.grants.replyDeck) {
      if (!isDeckPath(safeReturn)) {
        return NextResponse.json({ error: "Choose a Reply Deck topic first." }, { status: 400 });
      }
      const access = readAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
      if (access?.reads?.includes(DECK_READ)) {
        return NextResponse.json({ error: "You already have the deck. Open it from Products." }, { status: 409 });
      }
      if (!deck) {
        return NextResponse.json({ error: "The deck is temporarily unavailable. Please try again later." }, { status: 503 });
      }
    }
    // The Prompt Pack is only sold on the prompt writer (and its example pages).
    if (product.grants.promptPack && !/^\/hinge-prompts(\/|$|[?#])/.test(safeReturn)) {
      return NextResponse.json({ error: "This product isn't sold on that page." }, { status: 400 });
    }
    // A $249 Private kit is sold only on its own page, so the buyer lands on it.
    if (product.grants.privateKit && !privateReturnOk(product.grants.privateKit, safeReturn)) {
      return NextResponse.json({ error: "This product isn't sold on that page." }, { status: 400 });
    }
    // The Owner's Manual opens on its own page, /owners-manual/<quiz>?type=<result>.
    if (product.grants.manual && !manualReturn(safeReturn.split("#")[0])?.type) {
      return NextResponse.json({ error: "This product isn't sold on that page." }, { status: 400 });
    }
    if (product.grants.compare) {
      const slug = safeReturn.split(/[?#]/)[0].replace(/^\//, "");
      if (!compareKindOf(slug)) {
        return NextResponse.json({ error: "This product isn't sold on that page." }, { status: 400 });
      }
    }

    // The $30 upgrade is for someone who already bought a programme or an
    // in-depth report, and does not have the Pass yet.
    // What they own sets the price (passUpgradeAmount), so no route to the
    // Pass ever costs more than the Pass itself.
    let unitAmount = product.amount;
    if (sku === "pass-upgrade") {
      const claims = readAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
      const amount = passUpgradeAmount({
        premiumReport: claims?.premiumReport,
        programme: Boolean(claims?.reads?.some((r) => r.startsWith("programmes/"))),
      });
      if (amount === null || claims?.workbook) {
        return NextResponse.json({ error: "The upgrade price is for people who already own a report or a programme." }, { status: 400 });
      }
      unitAmount = amount;
    }

    // Report + programme: the programme is the one matched to the quiz the
    // report was bought on, decided here and carried in the metadata.
    let bundledProgramme: string | undefined;
    if (sku === "report-programme") {
      // The page may name a better-matched programme (the attachment report
      // offers the one for the reader's own style); any live one is allowed.
      const asked = typeof body?.programme === "string" ? body.programme : "";
      bundledProgramme = /^[a-z0-9-]{1,60}$/.test(asked)
        ? asked
        : programMetaForQuiz(safeReturn.split(/[?#]/)[0])?.slug;
      if (!bundledProgramme || programBySlug(bundledProgramme)?.status !== "live") {
        return NextResponse.json({ error: "There's no programme for this test yet." }, { status: 400 });
      }
    } else if (product.grants.programme) {
      const slug = safeReturn.match(/^\/workbook\/([a-z0-9-]+)/)?.[1];
      if (!slug || programBySlug(slug)?.status !== "live") {
        return NextResponse.json({ error: "Choose a programme first." }, { status: 400 });
      }
    }

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      // Always inline, in CURRENCY (US dollars since Dec 8, 2026): what the
      // page shows is what she is charged.
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: CURRENCY,
            unit_amount: unitAmount!,
            product_data: { name: product.name },
          },
        },
      ],
      // Buyer identity: prefill when the quiz already collected an email.
      ...(typeof email === "string" && email.includes("@") ? { customer_email: email } : {}),
      success_url: `${origin}/unlocked?session_id={CHECKOUT_SESSION_ID}&next=${encodeURIComponent(safeReturn)}`,
      // Back where they started, with a note that nothing was charged (CheckoutNotice).
      // (A Compare & Roast link keeps the sender's name after #, so the flag goes before it.)
      cancel_url: (() => {
        const [base, hash] = safeReturn.split("#");
        return `${origin}${base}${base.includes("?") ? "&" : "?"}checkout=cancelled${hash ? `#${hash}` : ""}`;
      })(),
      allow_promotion_codes: true,
      billing_address_collection: "auto",
      metadata: { sku, returnTo: safeReturn, ...(bundledProgramme ? { programme: bundledProgramme } : {}), ...(via ? { via } : {}) },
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
