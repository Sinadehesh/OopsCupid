"use client";

import React, { useEffect, useState } from "react";
import { renderTaste } from "@/app/actions/paidReport";
import { PAID_REPORTS, type PaidReportKind } from "@/lib/report/paidKinds";

/**
 * One real section of her paid report, free, shown above the price. Built
 * on the server from what her quiz saved; reads the device's saved result
 * unless the page passes it in.
 */
export default function PaidTaste({ kind, saved, className = "" }: { kind: PaidReportKind; saved?: Record<string, unknown>; className?: string }) {
  const [taste, setTaste] = useState<{ node: React.ReactNode; label: string } | null>(null);
  const savedKey = saved ? JSON.stringify(saved) : "";

  useEffect(() => {
    let cancelled = false;
    (async () => {
      let data: Record<string, unknown> | null = savedKey ? JSON.parse(savedKey) : null;
      if (!data) {
        const found: Record<string, unknown> = {};
        for (const k of PAID_REPORTS[kind].keys) {
          try {
            const v = localStorage.getItem(k);
            if (v) found[k] = JSON.parse(v);
          } catch {
            // Unreadable entry: no taste.
          }
        }
        data = Object.keys(found).length ? found : null;
      }
      if (!data) return;
      try {
        const res = await renderTaste(kind, data);
        if (!cancelled && res) setTaste(res);
      } catch {
        // No taste is fine; the offer still shows.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [kind, savedKey]);

  if (!taste) return null;
  return (
    <section className={`max-w-3xl mx-auto text-left ${className}`}>
      <p className="text-[12px] font-black uppercase tracking-widest text-[#FF4FA3] mb-1">Free preview</p>
      <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">One section of your full breakdown</h2>
      <p className="text-slate-600 font-medium mb-5">{taste.label} Written from your own answers.</p>
      <div className="bg-white rounded-3xl">{taste.node}</div>
    </section>
  );
}
