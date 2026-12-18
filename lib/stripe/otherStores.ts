import type Stripe from "stripe";

/**
 * This Stripe account is shared with the Gilded Alibi store
 * (murder-mystery.sinadehesh.com). Its checkouts carry `metadata.product`;
 * OopsCupid's carry `metadata.sku`. These are that store's products.
 */
const OTHER_STORE_PRODUCTS = new Set(["twelfth-chime"]);

/** True for a checkout that belongs to another store on this Stripe account. */
export function isOtherStoreCheckout(session: Pick<Stripe.Checkout.Session, "metadata">): boolean {
  const product = session.metadata?.product;
  return typeof product === "string" && OTHER_STORE_PRODUCTS.has(product);
}
