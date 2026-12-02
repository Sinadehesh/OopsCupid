"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import PremiumDossier from "./PremiumDossier";
import { useDossier } from "@/lib/report/useDossier";
import type { ReportKey } from "@/lib/report/reportKeys";

/**
 * The full report, inline on a result page, for someone who has already
 * paid. The text comes from the server after it checks the access cookie
 * (/api/report/dossier), so it is not in the page for anyone else.
 */
export default function ServerDossier({ report, raw }: { report: ReportKey; raw: unknown }) {
  const state = useDossier(report, raw);

  if (state.status === "ready") return <PremiumDossier dossier={state.dossier} />;

  if (state.status === "loading") {
    return (
      <div className="min-h-[40vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-9 h-9 text-slate-400 animate-spin" />
        <p className="text-slate-500 font-bold">Loading your full report…</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto my-12 rounded-3xl bg-white border border-slate-200 p-8 text-center">
      <p className="font-black text-slate-900 mb-2">Your full report didn&apos;t load</p>
      <p className="text-slate-600 font-medium">
        {state.status === "unreadable"
          ? "Your saved answers are from an older version of this quiz. Retaking it fixes this; your access is not affected."
          : "Please refresh the page to try again. Your access is saved on this device."}
      </p>
    </div>
  );
}
