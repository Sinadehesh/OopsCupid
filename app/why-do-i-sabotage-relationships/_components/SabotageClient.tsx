"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { Lightbulb, Loader2, MessageCircle } from "lucide-react";
import type { SabotageResult } from "./SabotagePremiumReport";

/**
 * The moving parts of the sabotage report. The report itself is rendered
 * on the server for buyers (app/actions/paidReport.tsx); these run in the
 * browser: the counters and bars, and the written analysis, which is
 * fetched once from /api/sabotage-ai-report and dropped into each block.
 */

interface AIInsights {
  archetypeInsight: string;
  subscaleInsight: string;
  anxiousAvoidantInsight: string;
  topDriversInsight: string;
  coreWoundInsight: string;
  actionInsight: string;
}

type AIState = { insights: AIInsights | null; loading: boolean; error: boolean };
const AIContext = createContext<AIState>({ insights: null, loading: true, error: false });

export function SabotageAIProvider({ result, children }: { result: SabotageResult; children: React.ReactNode }) {
  const [state, setState] = useState<AIState>({ insights: null, loading: true, error: false });
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/sabotage-ai-report", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ result }),
        });
        const data = await res.json();
        if (!cancelled) setState(data.success && data.insights ? { insights: data.insights, loading: false, error: false } : { insights: null, loading: false, error: true });
      } catch {
        if (!cancelled) setState({ insights: null, loading: false, error: true });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [result]);
  return <AIContext.Provider value={state}>{children}</AIContext.Provider>;
}

export function AIStatusBanner() {
  const { loading, error } = useContext(AIContext);
  if (loading) {
    return (
      <div className="flex items-center gap-3 px-5 py-3 bg-[#086788]/10 rounded-2xl border border-[#086788]/20 text-[#086788] text-sm font-bold">
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
        Your personalized AI analysis is being written…
      </div>
    );
  }
  if (error) {
    return (
      <div className="px-5 py-3 bg-[#dd1c1a]/10 rounded-2xl border border-[#dd1c1a]/20 text-[#dd1c1a] text-sm font-bold">
        AI analysis temporarily unavailable. All charts and data below are still fully accurate.
      </div>
    );
  }
  return null;
}

export function AIBlock({ field, label }: { field: keyof AIInsights; label: string }) {
  const { insights, loading } = useContext(AIContext);
  if (loading) {
    return (
      <div className="rounded-2xl bg-[#e8f4f8] border border-[#06aed5]/20 p-6 flex items-start gap-4 animate-pulse">
        <div className="w-9 h-9 rounded-xl bg-[#06aed5]/20 shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-3 bg-[#086788]/15 rounded-full w-1/3" />
          <div className="h-3 bg-[#086788]/10 rounded-full w-full" />
          <div className="h-3 bg-[#086788]/10 rounded-full w-5/6" />
          <div className="h-3 bg-[#086788]/10 rounded-full w-4/5" />
        </div>
      </div>
    );
  }
  const text = insights?.[field];
  if (!text) return null;
  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#e8f4f8] to-[#fff1d0]/60 border border-[#06aed5]/25 p-6 flex items-start gap-4 shadow-sm">
      <div className="w-9 h-9 rounded-xl bg-[#086788] flex items-center justify-center shrink-0 shadow">
        <Lightbulb className="w-5 h-5 text-[#f0c808]" />
      </div>
      <div>
        <p className="text-xs font-black uppercase tracking-widest text-[#06aed5] mb-2 flex items-center gap-1.5">
          <MessageCircle className="w-3.5 h-3.5" /> {label}
        </p>
        <p className="text-[#086788]/90 font-medium text-base leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

export function AnimatedNumber({ target, duration = 1200 }: { target: number; duration?: number }) {
  const [val, setVal] = useState(0);
  const iv = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / (duration / 16)));
    iv.current = setInterval(() => {
      cur += step;
      if (cur >= target) {
        setVal(target);
        clearInterval(iv.current!);
      } else setVal(cur);
    }, 16);
    return () => clearInterval(iv.current!);
  }, [target, duration]);
  return <>{val}</>;
}

export function AnimatedBar({ value, color, delay = 0 }: { value: number; color: string; delay?: number }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(value), delay + 200);
    return () => clearTimeout(t);
  }, [value, delay]);
  return (
    <div className="w-full h-3 bg-[#e8e0cc] rounded-full overflow-hidden">
      <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${w}%`, backgroundColor: color }} />
    </div>
  );
}
