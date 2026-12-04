"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Loader2 } from "lucide-react";
import PremiumGate from "@/components/report/PremiumGate";
import PaidTaste from "./PaidTaste";
import { attachmentProgramme } from "@/components/offers/BundleOption";
import { renderPaidReport } from "@/app/actions/paidReport";
import { PAID_REPORTS, PAID_REPORT_INSIDE, type PaidReportKind } from "@/lib/report/paidKinds";

type State =
  | { status: "loading" }
  | { status: "ready"; node: React.ReactNode }
  | { status: "locked" | "missing" | "unreadable" | "error" };

/**
 * Where a hand-built paid report appears. It reads what the quiz saved on
 * this device and asks the server for the report; the server checks the
 * access cookie and sends the rendered report back only to a buyer. The
 * report's writing is never part of this page's code.
 *
 * `saved` skips the device read, for a result page that already has it.
 */
export default function PaidReportShell({ kind, saved, slow = false }: { kind: PaidReportKind; saved?: Record<string, unknown>; slow?: boolean }) {
  const { keys, quiz } = PAID_REPORTS[kind];
  const [state, setState] = useState<State>({ status: "loading" });
  // The attachment paywall offers the programme for her own style.
  const [bundle, setBundle] = useState<string | null | undefined>(undefined);
  const savedKey = saved ? JSON.stringify(saved) : "";

  useEffect(() => {
    let cancelled = false;
    (async () => {
      let data: Record<string, unknown> | null = savedKey ? JSON.parse(savedKey) : null;
      if (!data) {
        const found: Record<string, unknown> = {};
        for (const k of keys) {
          try {
            const v = localStorage.getItem(k);
            if (v) found[k] = JSON.parse(v);
          } catch {
            // Unreadable entry: treated as missing.
          }
        }
        data = Object.keys(found).length ? found : null;
      }
      if (!data) {
        await Promise.resolve();
        if (!cancelled) setState({ status: "missing" });
        return;
      }
      if (kind === "attachment") {
        const saved = data.oc_saved_profile as { profile?: { attachment?: { general?: { classification?: unknown } } } } | undefined;
        if (!cancelled) setBundle(attachmentProgramme(saved?.profile?.attachment?.general?.classification));
      }
      try {
        const res = await renderPaidReport(kind, data);
        if (!cancelled) setState(res as State);
      } catch {
        if (!cancelled) setState({ status: "error" });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [kind, keys, savedKey]);

  if (state.status === "ready") return <>{state.node}</>;

  if (state.status === "loading") {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 bg-[#FAFAF7] px-6 text-center">
        <Loader2 className="w-10 h-10 text-slate-400 animate-spin" />
        <p className="text-slate-500 font-bold">Loading your report…</p>
        {slow ? <p className="text-slate-400 text-sm font-medium">The written analysis can take up to 15 seconds.</p> : null}
      </div>
    );
  }

  if (state.status === "locked") {
    return (
      <>
        <div className="bg-[#FAFAF7] px-4 pt-10">
          <PaidTaste kind={kind} saved={savedKey ? JSON.parse(savedKey) : undefined} />
        </div>
        <PremiumGate returnTo={`${quiz}/premium`} access="denied" inclusions={PAID_REPORT_INSIDE[kind]} bundleProgramme={bundle}>
          {null}
        </PremiumGate>
      </>
    );
  }

  const missing = state.status === "missing";
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 bg-[#FAFAF7]">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-sm p-8 md:p-10 text-center">
        <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto mb-5" />
        <h1 className="text-2xl font-black text-slate-900 mb-3">
          {missing ? "No results on this device yet" : state.status === "unreadable" ? "We couldn't read your saved results" : "Your report didn't load"}
        </h1>
        <p className="text-slate-600 font-medium leading-relaxed mb-7">
          {missing
            ? "The full report is built from your own answers, so there is nothing to show until you take the quiz on this device."
            : state.status === "unreadable"
              ? "They were probably saved by an older version of the quiz. Retaking it fixes this; your access is not affected."
              : "Please refresh the page to try again. Your access is saved on this device."}
        </p>
        {state.status !== "error" ? (
          <Link href={quiz} className="inline-flex w-full items-center justify-center bg-slate-900 text-white font-extrabold py-4 rounded-2xl">
            {missing ? "Take the quiz" : "Retake the quiz"}
          </Link>
        ) : null}
        {missing ? (
          <p className="text-xs font-medium text-slate-400 mt-4 leading-relaxed">
            Already paid on this device? Finish the quiz and the report opens. Paid on another phone or browser?{" "}
            <Link href="/restore" className="underline underline-offset-2 hover:text-slate-600">Restore your purchase</Link> first.
          </p>
        ) : null}
      </div>
    </div>
  );
}
