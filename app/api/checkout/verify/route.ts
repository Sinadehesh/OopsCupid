import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe/server";
import { isSku } from "@/lib/stripe/products";
import { ACCESS_COOKIE, ACCESS_COOKIE_OPTIONS, mintAccessToken, readAccessToken } from "@/lib/stripe/access";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

/**
 * Called by /unlocked after Stripe redirects the buyer back.
 *
 * Verifies with Stripe that the session was actually paid (the session_id
 * in the URL proves nothing on its own), then sets the signed entitlement
 * cookie. This is the only place access is granted from a redirect.
 */
export async function POST(req: NextRequest) {
  try {
    const { sessionId } = await req.json().catch(() => ({}));
    if (typeof sessionId !== "string" || !sessionId.startsWith("cs_")) {
      return NextResponse.json({ paid: false, error: "Invalid session." }, { status: 400 });
    }

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["payment_intent.latest_charge"] });

    if (session.payment_status !== "paid") {
      return NextResponse.json({ paid: false, error: "Payment not completed." }, { status: 402 });
    }

    // A refunded session still reads "paid", and its link lives on in the
    // Stripe receipt and the browser history. Without this, a refund kept
    // the report.
    const pi = session.payment_intent;
    const charge = pi && typeof pi === "object" ? (pi as Stripe.PaymentIntent).latest_charge : null;
    if (charge && typeof charge === "object" && (charge.refunded || charge.disputed)) {
      return NextResponse.json({ paid: false, refunded: true, error: "This payment was refunded." }, { status: 402 });
    }

    const sku = session.metadata?.sku;
    if (!isSku(sku)) {
      return NextResponse.json({ paid: false, error: "Unknown product." }, { status: 400 });
    }

    // Best-effort lead update. Never block the buyer's unlock on the
    // database being reachable, the webhook is the durable record.
    try {
      const email = session.customer_details?.email ?? session.customer_email;
      if (email) {
        await prisma.lead.upsert({
          where: { email },
          update: { premiumClicked: true },
          create: { email, quizType: sku, premiumClicked: true },
        });
      }
    } catch (e) {
      console.error("[checkout/verify] lead upsert failed", e);
    }

    // Report + programme: the report is unlocked everywhere, and the programme
    // the checkout matched to the quiz is recorded like a programme bought on
    // its own page.
    const bundled = session.metadata?.programme;
    const res = NextResponse.json({
      paid: true,
      sku,
      returnTo: session.metadata?.returnTo ?? "/",
      amount: session.amount_total ?? undefined,
      ...(sku === "report-programme" && bundled ? { programme: bundled } : {}),
    });
    // Keep what this buyer already owns, and for a quick read, record
    // which test it was bought on (the path it was bought from).
    const existing = readAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
    const readSlug =
      sku === "report-programme" && bundled && /^[a-z0-9-]+$/.test(bundled)
        ? `workbook/${bundled}`
        : (session.metadata?.returnTo ?? "").split("?")[0].replace(/^\//, "") || undefined;
    res.cookies.set(ACCESS_COOKIE, mintAccessToken(sessionId, sku, existing, readSlug), ACCESS_COOKIE_OPTIONS);
    return res;
  } catch (err: any) {
    console.error("[checkout/verify]", err?.message ?? err);
    return NextResponse.json({ paid: false, error: "Could not verify payment." }, { status: 500 });
  }
}
