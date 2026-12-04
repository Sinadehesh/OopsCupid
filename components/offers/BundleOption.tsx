"use client";

import React from "react";
import { Check } from "lucide-react";
import CheckoutButton from "@/components/offers/CheckoutButton";
import { programMetaForQuiz, PROGRAM_META } from "@/lib/programs/meta";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";

const euro = (cents: number) => `€${(cents / 100).toFixed(2)}`;

/**
 * The programme that fits an attachment result: the anxious alarm drives both
 * the anxious and the fearful styles; pulling away is the avoidant one. A
 * secure result gets no programme pitch (null).
 */
export function attachmentProgramme(classification: unknown): string | null {
  const c = typeof classification === "string" ? classification : "";
  if (/anxious|fearful/i.test(c)) return "earned-security";
  if (/avoidant/i.test(c)) return "letting-people-in";
  return null;
}

/**
 * The second option on an in-depth report's paywall: the report plus the
 * 4-week programme that works on what it finds, for less than the two
 * bought separately. The saving is real arithmetic on the two list prices,
 * never an invented "was" price.
 *
 * Shows nothing when the quiz has no live programme behind it.
 */
export default function BundleOption({
  returnTo,
  programme,
  email,
  beforeCheckout,
  className = "",
  tone = "light",
}: {
  /** The paid report's page, e.g. "/is-he-cheating/premium". */
  returnTo: string;
  /** A specific live programme, when the result points to a better match than the quiz's default. */
  programme?: string;
  email?: string;
  beforeCheckout?: () => void | Promise<void>;
  className?: string;
  tone?: "light" | "plain";
}) {
  const p = programme
    ? PROGRAM_META.find((x) => x.slug === programme && x.status === "live")
    : programMetaForQuiz(returnTo.split(/[?#]/)[0]);
  if (!p) return null;

  const bundle = STRIPE_PRODUCTS["report-programme"];
  const separately = (STRIPE_PRODUCTS["premium-report"].amount ?? 0) + (STRIPE_PRODUCTS.programme.amount ?? 0);
  const saving = separately - (bundle.amount ?? 0);

  return (
    <div
      className={`rounded-2xl border-2 border-[#3A556C]/15 p-5 text-left ${tone === "light" ? "bg-[#F7F4ED]" : "bg-white"} ${className}`}
    >
      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E07850] mb-2">
        Or do something about it
      </p>
      <p className="font-extrabold text-[#3A556C] leading-snug mb-1">
        Full report + the 4-week programme &ldquo;{p.title}&rdquo;
      </p>
      <p className="text-sm font-medium text-[#5E7183] leading-snug mb-3">
        {p.subtitle}. Fifteen minutes a session, for four weeks.
      </p>
      <ul className="space-y-1.5 mb-4">
        {p.outcomes.slice(0, 3).map((o) => (
          <li key={o} className="flex gap-2 text-sm font-medium text-[#3A556C]/85 leading-snug">
            <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#E07850]" />
            {o}
          </li>
        ))}
      </ul>
      <CheckoutButton
        sku="report-programme"
        programme={p.slug}
        returnTo={returnTo}
        email={email}
        beforeCheckout={beforeCheckout}
        className="w-full inline-flex items-center justify-center gap-2 bg-[#3A556C] hover:bg-[#2c4356] text-white font-extrabold text-base py-3.5 rounded-xl transition-colors disabled:opacity-70"
      >
        Report + programme · {bundle.displayPrice}
      </CheckoutButton>
      <p className="text-xs font-bold text-[#8B93A1] mt-2 text-center">
        {euro(separately)} bought separately, so you save {euro(saving)}. Same 7-day refund.
      </p>
    </div>
  );
}
