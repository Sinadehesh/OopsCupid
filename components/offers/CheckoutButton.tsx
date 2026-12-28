"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import type { Sku } from "@/lib/stripe/products";
import { trackCheckoutClick } from "@/lib/track";
import { countStep } from "@/lib/funnelCount";
import { currentVia } from "@/lib/creators";

/**
 * The single entry point to payment across the whole site.
 *
 * Posts only a SKU to /api/checkout and follows the hosted Stripe
 * Checkout URL it returns, no card data ever touches our pages, which
 * keeps the site in the lightest PCI scope (SAQ-A).
 */
export default function CheckoutButton({
  sku,
  reportAction = false,
  primaryOffer = false,
  children,
  className = "",
  email,
  returnTo,
  onUnavailable,
  beforeCheckout,
  compact = false,
  programme,
}: {
  sku: Sku;
  /** Target for the price shortcut in a long report. */
  reportAction?: boolean;
  /** Main offer on a quiz result, including a single matched guide. */
  primaryOffer?: boolean;
  children: React.ReactNode;
  className?: string;
  /** Prefills Stripe Checkout when the quiz already captured an email. */
  email?: string;
  /** Where to send the buyer back to after paying (same-site path). */
  returnTo?: string;
  onUnavailable?: (message: string) => void;
  /**
   * Runs before redirecting to Stripe. Use it to persist quiz state so
   * the report survives the round-trip through Checkout.
   */
  beforeCheckout?: () => void | Promise<void>;
  /** Small price chips: spinner only while loading, and no arrow. */
  compact?: boolean;
  /** Report + programme only: which live programme (the server checks it). */
  programme?: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Count actual primary buttons, never catalogue links, secondary bundles or free invites.
  // The funnel breakdown uses its own button and observer in QuizEngine.
  const button = useRef<HTMLButtonElement>(null);
  const primary = primaryOffer || reportAction || sku === "reply-deck" || sku === "owners-manual" || sku === "compare" || sku === "quick-read";
  useEffect(() => {
    const el = button.current;
    if (!primary || !el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.5) return;
      countStep("paywall_cta_seen", window.location.pathname);
      observer.disconnect();
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [primary]);

  const start = async () => {
    // Fired before the network call so an abandoned checkout still shows
    // intent in the funnel, the gap between this and `purchase` is the
    // Stripe drop-off rate.
    trackCheckoutClick(
      typeof window !== "undefined" ? window.location.pathname : "unknown",
      sku
    );
    setLoading(true);
    setError(null);
    try {
      await beforeCheckout?.();
      const path =
        returnTo ??
        (typeof window !== "undefined" ? window.location.pathname : "/");

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // The creator who sent her, if any, so the sale can be credited.
        body: JSON.stringify({ sku, email, returnTo: path, via: currentVia(), ...(programme ? { programme } : {}) }),
      });

      // The static export (GitHub Pages / the Android app) has no API
      // routes, send those visitors to the website to complete payment.
      if (res.status === 404) {
        window.location.href = `https://www.oopscupid.com${path}`;
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.url) {
        countStep("checkout_failed", window.location.pathname);
        const message = data?.error ?? "Checkout is unavailable right now.";
        setError(message);
        onUnavailable?.(message);
        return;
      }

      countStep("checkout_ready", window.location.pathname);
      window.location.href = data.url;
    } catch {
      countStep("checkout_failed", window.location.pathname);
      const message = "Could not reach checkout. Please try again.";
      setError(message);
      onUnavailable?.(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button ref={button} id={reportAction ? "report-action" : undefined} type="button" onClick={start} disabled={loading} className={reportAction ? `scroll-mt-[35svh] ${className}` : className} aria-busy={loading}>
        {loading && compact ? (
          <Loader2 className="w-5 h-5 animate-spin mx-auto" />
        ) : compact ? (
          children
        ) : loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" /> Opening secure checkout…
          </>
        ) : (
          <>
            {children} <ArrowRight className="w-5 h-5" />
          </>
        )}
      </button>
      {error && (
        <p role="alert" className="mt-2 text-sm font-bold text-rose-600 text-center">
          {error}
        </p>
      )}
    </>
  );
}
