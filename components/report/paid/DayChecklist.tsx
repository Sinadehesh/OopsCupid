"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

/** A plan she ticks off as she goes. Progress lives in the page only. */
export default function DayChecklist({ accent, steps }: { accent: string; steps: { day: string; action: string; why: string }[] }) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const doneCount = Object.values(checked).filter(Boolean).length;
  return (
    <>
      <div className="flex items-center gap-3 mb-6 -mt-1">
        <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(doneCount / steps.length) * 100}%`, background: accent }} />
        </div>
        <span className="text-xs font-black text-slate-500 whitespace-nowrap">
          {doneCount} of {steps.length} done
        </span>
      </div>
      <div className="space-y-4">
        {steps.map((step, i) => {
          const done = !!checked[i];
          return (
            <button
              key={step.day + step.action}
              type="button"
              onClick={() => setChecked((c) => ({ ...c, [i]: !c[i] }))}
              className={`w-full text-left flex gap-4 items-start rounded-2xl transition-all ${done ? "opacity-60" : ""}`}
            >
              <div className="shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center font-black text-sm text-white shadow-sm transition-colors" style={{ background: done ? "#10b981" : accent }}>
                {done ? <CheckCircle2 className="w-6 h-6" /> : step.day.replace("Day ", "D")}
              </div>
              <div className={`bg-slate-50 rounded-2xl p-5 flex-1 border transition-colors ${done ? "border-emerald-200 bg-emerald-50/50" : "border-slate-100"}`}>
                <p className={`font-extrabold mb-1 ${done ? "text-slate-500 line-through" : "text-slate-800"}`}>{step.action}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{step.why}</p>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}
