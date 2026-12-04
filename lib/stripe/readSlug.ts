import type Stripe from "stripe";

/**
 * What a paid Checkout Session unlocks beyond its SKU's grants, as the
 * `readSlug` mintAccessToken expects: the page it was bought on, or for
 * report + programme, the programme the checkout recorded. Shared by
 * /api/checkout/verify (just paid) and /api/checkout/restore (new device).
 */
export function readSlugFor(session: Pick<Stripe.Checkout.Session, "metadata">): string | undefined {
  const sku = session.metadata?.sku;
  const bundled = session.metadata?.programme;
  if (sku === "report-programme" && bundled && /^[a-z0-9-]+$/.test(bundled)) return `workbook/${bundled}`;
  return (session.metadata?.returnTo ?? "").split("?")[0].replace(/^\//, "") || undefined;
}

/** True when the session's payment was refunded or disputed (it then unlocks nothing). */
export function wasReversed(session: Stripe.Checkout.Session): boolean {
  const pi = session.payment_intent;
  const charge = pi && typeof pi === "object" ? (pi as Stripe.PaymentIntent).latest_charge : null;
  return Boolean(charge && typeof charge === "object" && (charge.refunded || charge.disputed));
}

function chargeOf(session: Stripe.Checkout.Session): Stripe.Charge | null {
  const pi = session.payment_intent;
  const charge = pi && typeof pi === "object" ? (pi as Stripe.PaymentIntent).latest_charge : null;
  return charge && typeof charge === "object" ? charge : null;
}

/**
 * Does `proof` show the person holds this purchase? Either the card's last
 * 4 digits (card payments), or the receipt number from the Stripe receipt
 * email (every payment method, once a receipt was sent), compared on digits.
 */
export function provesPurchase(session: Stripe.Checkout.Session, proof: string): boolean {
  const charge = chargeOf(session);
  if (!charge) return false;
  const digits = proof.replace(/\D/g, "");
  if (/^\d{4}$/.test(proof.trim())) return charge.payment_method_details?.card?.last4 === proof.trim();
  const receipt = (charge.receipt_number ?? "").replace(/\D/g, "");
  return digits.length >= 6 && receipt.length >= 6 && digits === receipt;
}

/**
 * Makes Stripe email the buyer a receipt. The account's "successful payment"
 * emails are off (no receipt reached the Dec 3 test buyer), and the receipt
 * is what a buyer needs to restore a purchase later. Setting receipt_email on
 * the charge sends one at once, whatever the dashboard setting. Skipped when
 * one was already sent, so the webhook and /unlocked don't send two.
 */
export async function ensureReceipt(stripe: Stripe, session: Stripe.Checkout.Session): Promise<void> {
  try {
    const email = session.customer_details?.email ?? session.customer_email;
    if (!email || session.payment_status !== "paid") return;
    let charge = chargeOf(session);
    if (!charge) {
      const piId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
      if (!piId) return;
      const pi = await stripe.paymentIntents.retrieve(piId, { expand: ["latest_charge"] });
      charge = pi.latest_charge && typeof pi.latest_charge === "object" ? pi.latest_charge : null;
    }
    if (!charge || charge.receipt_email) return;
    await stripe.charges.update(charge.id, { receipt_email: email });
  } catch (e) {
    console.error("[stripe] receipt not sent", e instanceof Error ? e.message : e);
  }
}
