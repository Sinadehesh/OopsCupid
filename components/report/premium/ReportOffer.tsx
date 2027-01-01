"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Lock } from "lucide-react";
import CheckoutButton from "@/components/offers/CheckoutButton";
import { useTeaser } from "@/lib/report/useDossier";
import { reportInside } from "@/lib/report/contents";
import { trackPaywallView } from "@/lib/track";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";
import { FIRST_DATE_KIT_META } from "@/lib/kits/meta";
import type { ReportKey } from "@/lib/report/reportKeys";

/**
 * THE PAY CARD FOR A FULL REPORT
 *
 * One card for every report page, so one place says what is inside, the price
 * and the refund. `inside` must be true of the report she lands on: for the
 * built reports it is counted from the report itself (ReportOffer below).
 */
export function OfferCard({
  accent,
  inside,
  quizPath,
  band,
  returnTo = `${quizPath}/premium`,
  intro = "Your result above is yours to keep. The full report is the writing behind it:",
  firstDateKit = false,
}: {
  accent: string;
  /** null while it is being counted. */
  inside: string[] | null;
  quizPath: string;
  /** Her result, for the counter. The view is counted once this is known. */
  band?: string;
  returnTo?: string;
  intro?: string;
  /** Offers the First Date Kit with it. Never ticked for her. */
  firstDateKit?: boolean;
}) {
  const [kit, setKit] = useState(false);
  const sku = kit ? "report-first-date" : "premium-report";

  useEffect(() => {
    if (band) trackPaywallView(quizPath, band);
  }, [quizPath, band]);

  return (
    <section id="unlock-offer" className="scroll-mt-6 rounded-3xl border-2 bg-white p-6 md:p-8 text-left" style={{ borderColor: accent }}>
      <div className="flex items-center gap-2 mb-2">
        <Lock className="w-5 h-5" style={{ color: accent }} />
        <p className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: accent }}>The full report</p>
      </div>
      <h2 className="text-2xl font-black text-slate-900 mb-2">What your result means, and what to do</h2>
      <p className="text-slate-600 font-medium mb-5">{intro}</p>
      <ol className="space-y-2.5 mb-7">
        {(inside ?? ["", "", "", "", ""]).map((item, i) => (
          <li key={item || i} className="flex gap-3">
            <span className="w-6 h-6 rounded-full text-white text-xs font-black flex items-center justify-center shrink-0" style={{ backgroundColor: accent }}>{i + 1}</span>
            {item ? (
              <span className="text-slate-700 font-medium leading-snug">{item}</span>
            ) : (
              <span className="h-4 mt-1 w-4/5 rounded bg-slate-100" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
      {firstDateKit && (
        <label className="flex gap-3 items-start rounded-2xl border-2 border-slate-200 p-4 mb-4 cursor-pointer">
          <input type="checkbox" checked={kit} onChange={(e) => setKit(e.target.checked)} className="mt-1 w-5 h-5 shrink-0" />
          <span>
            <span className="block font-extrabold text-slate-900">
              Add {FIRST_DATE_KIT_META.title} (+{STRIPE_PRODUCTS["first-date-kit"].displayPrice})
            </span>
            <span className="block text-sm font-medium text-slate-600 leading-snug">{FIRST_DATE_KIT_META.pitch}</span>
          </span>
        </label>
      )}
      <CheckoutButton
        reportAction
        sku={sku}
        returnTo={returnTo}
        className="w-full inline-flex items-center justify-center gap-2 bg-[#EC8A66] hover:bg-[#E07850] text-white font-extrabold text-lg py-4 rounded-2xl shadow-md disabled:opacity-70"
      >
        Unlock the full report · {STRIPE_PRODUCTS[sku].displayPrice}
      </CheckoutButton>
      <p className="text-xs font-bold text-slate-500 mt-3 text-center flex items-center justify-center gap-1.5">
        <Check className="w-3.5 h-3.5 shrink-0" /> One payment, no subscription · 7-day money-back guarantee
      </p>
      <p className="text-xs font-medium text-slate-500 mt-2 text-center">
        Paid already on another phone?{" "}
        <Link href="/restore" className="underline underline-offset-2">Restore your purchase</Link>
      </p>
    </section>
  );
}

/** The card for a report built from her saved result, on a page with its own free part. */
export default function ReportOffer({ report, raw, quizPath }: { report: ReportKey; raw: unknown; quizPath: string }) {
  const state = useTeaser(report, raw);
  const teaser = state.status === "ready" ? state.teaser : null;

  // Never sell a report that can't be built from what she has saved.
  if (state.status === "unreadable" || state.status === "error") {
    return (
      <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center">
        <p className="font-black text-slate-900 mb-2">The full report didn&apos;t load</p>
        <p className="text-slate-600 font-medium">
          {state.status === "unreadable" ? "Your saved answers are from an older version of this quiz. Retaking it fixes this." : "Please refresh the page to try again."}
        </p>
      </div>
    );
  }

  return (
    <OfferCard
      accent={teaser?.band.accent ?? "#334155"}
      inside={teaser ? reportInside(teaser.contents) : null}
      quizPath={quizPath}
      band={teaser?.band.label}
    />
  );
}
