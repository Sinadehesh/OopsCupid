"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Lock, Loader2, Check } from "lucide-react";
import CheckoutButton from "@/components/offers/CheckoutButton";
import PassButton from "@/components/program/PassButton";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";
import { FREE_WEEKS } from "@/lib/programs/free";

/**
 * WORKBOOK GATE
 *
 * The $49 "Premium Report + 6-Week Workbook" bundle advertised the
 * workbook as the thing you were paying for, while all 42 days of it sat
 * publicly readable. Someone buying that tier was paying for free content,
 * which is the most expensive kind of promise to break.
 *
 * Week 1 stays free. It is a genuine sample (seven full days, not a
 * teaser), it is what the workbook index already promises, and it is the
 * lead magnet. Weeks 2-6 are what the bundle actually buys.
 *
 * FREE_WEEKS (lib/programs/free.ts) is the whole control. Set it to 6 to
 * make everything free again, nothing else needs changing.
 */

export default function WorkbookGate({
  week,
  children,
  returnTo,
  programTitle = "the workbook",
  lockedWeeks = "Weeks 2 to 6",
  lockedCount = "35 more daily exercises",
  programSlug,
  access,
}: {
  week: number;
  children: React.ReactNode;
  /** Where checkout sends her back to. Defaults to the original workbook. */
  returnTo?: string;
  programTitle?: string;
  lockedWeeks?: string;
  lockedCount?: string;
  /** The programme being read: a single-programme purchase opens just this one. */
  programSlug?: string;
  /**
   * The server's decision, from the signed cookie. Programme sessions pass
   * it, so their paid content is only ever sent to someone who owns it;
   * without it the gate asks /api/access from the browser.
   */
  access?: "granted" | "denied";
}) {
  const [status, setStatus] = useState<"checking" | "granted" | "denied">(
    access ?? (week <= FREE_WEEKS ? "granted" : "checking")
  );

  useEffect(() => {
    if (access || week <= FREE_WEEKS) return;
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch("/api/access", { cache: "no-store" });
        if (res.status === 404) {
          // Static export / packaged app, no API layer.
          let local = false;
          try {
            local = localStorage.getItem("oc_unlocked") === "1";
          } catch {}
          if (!cancelled) setStatus(local ? "granted" : "denied");
          return;
        }
        const data = await res.json().catch(() => ({}));
        const reads: string[] = Array.isArray(data?.reads) ? data.reads : [];
        const owns = data?.workbook || (programSlug ? reads.includes(`programmes/${programSlug}`) : false);
        if (!cancelled) setStatus(owns ? "granted" : "denied");
      } catch {
        if (!cancelled) setStatus("denied");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [week, programSlug, access]);

  if (status === "checking") {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-9 h-9 text-slate-400 animate-spin" />
        <p className="text-slate-500 font-bold">Loading…</p>
      </div>
    );
  }

  if (status === "denied") {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-6 py-16">
        <div className="max-w-lg w-full bg-white rounded-3xl border border-slate-200 shadow-[0_10px_40px_rgba(15,23,42,0.08)] p-8 md:p-10">
          <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6">
            <Lock className="w-6 h-6 text-[#E07850]" />
          </div>

          <p className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 mb-2">
            Week {week}
          </p>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
            The rest of {programTitle}
          </h1>
          <p className="text-slate-600 font-medium leading-relaxed mb-7">
            Week 1 is free and yours to keep. Open {lockedWeeks.toLowerCase()} of
            this programme on its own, or get the Pattern Pass: all seven
            programmes and every report.
          </p>

          <ul className="space-y-2.5 mb-8">
            {[
              `${lockedWeeks}, ${lockedCount}`,
              "A written review of each week, quoting what you wrote",
              "A year of access on this device, one payment, no subscription",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-slate-700">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>

          {programSlug && (
            <CheckoutButton
              sku="programme"
              returnTo={returnTo ?? `/workbook/${programSlug}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#EC8A66] hover:bg-[#E07850] text-white font-extrabold text-lg py-4 rounded-2xl transition-all shadow-md hover:-translate-y-0.5 disabled:opacity-70"
            >
              Unlock this programme · {STRIPE_PRODUCTS.programme.displayPrice}
            </CheckoutButton>
          )}
          <PassButton
            returnTo={returnTo ?? "/workbook"}
            className={programSlug
              ? "mt-3 w-full inline-flex items-center justify-center gap-2 bg-white border-2 border-[#EC8A66] text-[#E07850] font-extrabold text-base py-3.5 rounded-2xl disabled:opacity-70"
              : "w-full inline-flex items-center justify-center gap-2 bg-[#EC8A66] hover:bg-[#E07850] text-white font-extrabold text-lg py-4 rounded-2xl transition-all shadow-md hover:-translate-y-0.5 disabled:opacity-70"}
            label="The Pattern Pass: all 7 programmes + every report · {price}"
            upgradeLabel="Upgrade to the Pattern Pass: all 7 programmes · {price}"
          />

          <p className="text-xs font-bold text-slate-400 mt-4 text-center">
            Secure checkout by Stripe · 7-day refund
          </p>

          <Link
            href={(returnTo ?? "/workbook").replace(/\/week-\d+(\/day-\d+)?$/, "/week-1/day-1")}
            className="block text-center text-sm font-bold text-slate-500 hover:text-slate-700 mt-5"
          >
            ← Back to week 1
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
