"use client";

import { useEffect } from "react";
import CheckoutButton from "@/components/offers/CheckoutButton";
import { countStep } from "@/lib/funnelCount";
import type { Sku } from "@/lib/stripe/products";
import { btnPrimary } from "./style";

/** "Get my kit, $249" on a kit's own page, counted in the funnel like the result's offer. */
export default function BuyButton({ sku, href, price, quiz }: { sku: Sku; href: string; price: string; quiz: string }) {
  useEffect(() => {
    countStep("paywall_view", quiz);
  }, [quiz]);
  return (
    <CheckoutButton sku={sku} returnTo={href} beforeCheckout={() => countStep("checkout_click", quiz)} className={btnPrimary}>
      Get my kit, {price}
    </CheckoutButton>
  );
}
