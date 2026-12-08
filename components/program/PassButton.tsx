"use client";

import React, { useEffect, useState } from "react";
import CheckoutButton from "@/components/offers/CheckoutButton";
import { STRIPE_PRODUCTS, priceLabel, passUpgradeAmount } from "@/lib/stripe/products";

/**
 * The Pattern Pass button. Someone who already bought a single $19
 * programme or an in-depth report sees the upgrade ($19 to $30, see
 * passUpgradeAmount) instead of the full $49; someone who already has the Pass sees nothing. The server
 * enforces the same rule (/api/checkout only sells the upgrade to them).
 */
export default function PassButton({
  returnTo,
  className,
  compact,
  label,
  upgradeLabel,
}: {
  returnTo: string;
  className?: string;
  compact?: boolean;
  /** Button text; "{price}" is replaced. Plain strings, so server pages can pass them. */
  label: string;
  /** Text for someone who owns a single programme and sees the upgrade price. */
  upgradeLabel: string;
}) {
  const [state, setState] = useState<"full" | "upgrade" | "owned">("full");
  const [upgradeCents, setUpgradeCents] = useState<number | null>(null);
  useEffect(() => {
    fetch("/api/access", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return;
        if (d.workbook) setState("owned");
        else {
          const cents = passUpgradeAmount({
            premiumReport: Boolean(d.premiumReport),
            programme: Array.isArray(d.reads) && d.reads.some((x: string) => x.startsWith("programmes/")),
          });
          if (cents !== null) {
            setUpgradeCents(cents);
            setState("upgrade");
          }
        }
      })
      .catch(() => {});
  }, []);
  if (state === "owned") return null;
  const upgrade = state === "upgrade";
  const sku = upgrade ? "pass-upgrade" : "report-workbook-bundle";
  return (
    <CheckoutButton sku={sku} returnTo={returnTo} className={className} compact={compact}>
      {upgrade
        ? upgradeLabel.replace("{price}", priceLabel(upgradeCents ?? STRIPE_PRODUCTS["pass-upgrade"].amount!))
        : label.replace("{price}", STRIPE_PRODUCTS[sku].displayPrice)}
    </CheckoutButton>
  );
}
