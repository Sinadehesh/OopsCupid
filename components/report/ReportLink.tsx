"use client";

import { priceOf } from "@/lib/pricing";
import { usePremiumAccess } from "@/lib/usePremiumAccess";

/** Bring the price up to the verdict without bypassing the report's save, bundle or ownership checks. */
export default function ReportLink({ href = "#report-action", withKit = false }: { href?: string; withKit?: boolean }) {
  const { state } = usePremiumAccess();
  if (state === "checking") return null;
  return (
    <div className="mb-6 print:hidden">
      <a href={href} className="inline-flex min-h-12 flex-wrap items-center justify-center gap-x-2 rounded-2xl border-2 border-[#1A1033] bg-[#FFE68A] px-4 py-2 text-base font-black leading-snug text-[#1A1033] shadow-[3px_3px_0_#1A1033] hover:bg-[#FFD84D]">
        {state === "granted" ? "My full report" : (
          <>
            {withKit ? "Full report + date kit" : "See full report options"}
            <span className="whitespace-nowrap">{priceOf(withKit ? "reportFirstDate" : "fullReport")}</span>
          </>
        )}
        <span aria-hidden>{href.startsWith("#") ? "↓" : "→"}</span>
      </a>
    </div>
  );
}
