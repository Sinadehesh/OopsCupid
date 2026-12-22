"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, AlertTriangle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { trackPurchase } from "@/lib/track";

/**
 * Where Stripe sends the buyer after a successful payment.
 *
 * The session_id in the URL proves nothing by itself, so this page asks
 * the server to verify it with Stripe before anything is unlocked.
 */
function UnlockedInner() {
  const router = useRouter();
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const next = params.get("next") || "/";

  const [state, setState] = useState<"verifying" | "ok" | "refunded" | "failed">("verifying");
  // Report + programme: both links are shown and nothing auto-redirects, so
  // the buyer can't lose the way to the programme they just paid for.
  const [bundle, setBundle] = useState<{ report: string; programme: string } | null>(null);
  // Where "Continue now" goes: what was bought, whichever link brought her here.
  const [dest, setDest] = useState(next);

  useEffect(() => {
    if (!sessionId) {
      setState("failed");
      return;
    }
    (async () => {
      try {
        const res = await fetch("/api/checkout/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data?.paid) {
          // The only event that represents money. Fired here rather than
          // on the button so it counts verified payments, not intents.
          // Once per payment: reopening the receipt link is not a sale.
          let seen = false;
          try {
            seen = localStorage.getItem(`oc_tracked_${sessionId}`) === "1";
            localStorage.setItem(`oc_tracked_${sessionId}`, "1");
          } catch {}
          if (!seen) trackPurchase(data.sku ?? "unknown", typeof data.amount === "number" ? data.amount : undefined);
          setState("ok");
          // Local hint for instant UI; the httpOnly cookie is what the
          // server actually trusts.
          try {
            localStorage.setItem("oc_unlocked", "1");
          } catch {}
          if (typeof data.programme === "string" && /^[a-z0-9-]+$/.test(data.programme)) {
            setBundle({ report: data.returnTo || next, programme: `/workbook/${data.programme}` });
          } else {
            // An Owner's Manual's private link has her quiz answers after the #: pass them on.
            const answers = /^#a=[a-z]{1,40}$/.test(window.location.hash) ? window.location.hash : "";
            const to = `${data.returnTo || next}${answers}`;
            setDest(to);
            // Give the confirmation a beat to register, then continue.
            setTimeout(() => router.replace(to), 2200);
          }
        } else {
          setState(data?.refunded ? "refunded" : "failed");
        }
      } catch {
        setState("failed");
      }
    })();
  }, [sessionId, next, router]);


  return (
    <main className="min-h-[70vh] flex items-center justify-center px-6 py-20 bg-[#F7F4ED]">
      <div className="max-w-lg w-full text-center">
        {state === "verifying" && (
          <>
            <Loader2 className="w-14 h-14 text-[#5A7492] animate-spin mx-auto mb-8" />
            <h1 className="text-3xl font-bold text-[#3A556C] mb-3">Confirming your payment…</h1>
            <p className="text-[#5E7183] font-medium">This takes a second. Please don&apos;t close this page.</p>
          </>
        )}

        {state === "ok" && (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-11 h-11 text-emerald-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#3A556C] mb-4">You&apos;re unlocked.</h1>
            {bundle ? (
              <>
                <p className="text-[#5E7183] font-medium text-lg mb-8">
                  Your receipt is on its way by email. Your full report and your 4-week programme are both
                  open now. Start with the report, then come back for week 1.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    href={bundle.report}
                    className="inline-flex items-center justify-center gap-2 bg-[#EC8A66] hover:bg-[#E07850] text-white font-bold px-6 py-4 rounded-2xl"
                  >
                    Read my report <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={bundle.programme}
                    className="inline-flex items-center justify-center gap-2 bg-white border-2 border-[#3A556C] text-[#3A556C] font-bold px-6 py-4 rounded-2xl"
                  >
                    Start the programme <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </>
            ) : (
              <>
                <p className="text-[#5E7183] font-medium text-lg mb-8">
                  Your receipt is on its way by email. Keep it: if you ever switch phone, oopscupid.com/restore
                gets your purchase back with that email. Opening what you bought now…
                </p>
                <Link
                  href={dest}
                  className="inline-flex items-center gap-2 font-bold text-[#E07850] hover:text-[#EC8A66]"
                >
                  Continue now <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}
          </div>
        )}

        {state === "refunded" && (
          <>
            <h1 className="text-3xl font-bold text-[#3A556C] mb-4">This payment was refunded</h1>
            <p className="text-[#5E7183] font-medium mb-8">
              Because the money went back to you, this link no longer opens what it paid for. If that&apos;s a
              mistake, reply to your Stripe receipt and we&apos;ll sort it out.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-[#EC8A66] hover:bg-[#E07850] text-white font-bold px-8 py-4 rounded-2xl"
            >
              Back to OopsCupid
            </Link>
          </>
        )}

        {state === "failed" && (
          <>
            <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-8">
              <AlertTriangle className="w-10 h-10 text-amber-600" />
            </div>
            <h1 className="text-3xl font-bold text-[#3A556C] mb-4">We couldn&apos;t confirm that payment</h1>
            <p className="text-[#5E7183] font-medium mb-8">
              If you were charged, your payment is safe and Stripe has the record. You can get it back
              yourself with the email you paid with, or reply to your Stripe receipt and we&apos;ll unlock it
              by hand. You have not been charged twice.
            </p>
            <Link
              href="/restore"
              className="inline-flex items-center gap-2 bg-[#EC8A66] hover:bg-[#E07850] text-white font-bold px-8 py-4 rounded-2xl mb-4"
            >
              Restore my purchase
            </Link>
            <br />
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-[#5E7183] hover:text-[#3A556C]">
              Back to OopsCupid
            </Link>
          </>
        )}
      </div>
    </main>
  );
}

export default function UnlockedPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-[70vh] flex items-center justify-center bg-[#F7F4ED]">
          <Loader2 className="w-12 h-12 text-[#5A7492] animate-spin" />
        </main>
      }
    >
      <UnlockedInner />
    </Suspense>
  );
}
