"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Fingerprint } from "lucide-react";

/**
 * The short "building your report" beat some paid reports open with,
 * then the report itself. The report arrives already rendered by the
 * server (as children); this only decides when to show it.
 */
export default function AssemblingGate({
  accent,
  title = "Building your report…",
  steps,
  ms = 1900,
  children,
}: {
  accent: string;
  title?: string;
  steps: string[];
  ms?: number;
  children: React.ReactNode;
}) {
  const [done, setDone] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const tick = setInterval(() => setStep((s) => Math.min(s + 1, steps.length - 1)), Math.max(200, ms / (steps.length + 1)));
    const end = setTimeout(() => setDone(true), ms);
    return () => {
      clearInterval(tick);
      clearTimeout(end);
    };
  }, [ms, steps.length]);

  if (done) return <>{children}</>;

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <div className="relative w-24 h-24 mb-10">
        <div className="absolute inset-0 rounded-full border-4 border-slate-200" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent animate-spin" style={{ borderTopColor: accent }} />
        <Fingerprint className="absolute inset-0 m-auto w-10 h-10 text-slate-400" />
      </div>
      <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-8">{title}</h2>
      <div className="space-y-3 text-left">
        {steps.map((s, i) => (
          <div key={s} className={`flex items-center gap-3 transition-opacity duration-300 ${i <= step ? "opacity-100" : "opacity-30"}`}>
            {i < step ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <div className="w-5 h-5 rounded-full border-2 border-slate-300 border-t-slate-500 animate-spin" />}
            <span className="text-slate-600 font-bold text-sm">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
