"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  AlertTriangle, Flame, ShieldOff, Brain, HeartCrack,
  ArrowRight, CheckCircle2, Zap, Sparkles, TrendingUp,
  Lock, BookOpen, Star, Target, Clock, ChevronDown, Activity,
  ShieldAlert, Lightbulb, MessageCircle, Loader2
} from "lucide-react";
import Link from "next/link";
import CheckoutButton from "@/components/offers/CheckoutButton";
import CoachingUpsell from "@/components/offers/CoachingUpsell";
import ProgramOffer from "@/components/program/ProgramOffer";

/** Per-axis explanations at each band, every bar carries its own interpretation. */
const SUBSCALE_INSIGHTS: Record<string, { high: string; mid: string; low: string }> = {
  fear_of_closeness: {
    high: "Intimacy itself is your trigger: your answers show the alarm going off precisely when things get good. You likely engineer distance right after your closest moments, the classic sabotage timestamp. Expect the urge to pull away roughly 24-72 hours after real vulnerability, and name it when it comes.",
    mid: "Closeness is manageable until it deepens past a certain point, then the exits start looking attractive. Notice your personal depth-limit; sabotage usually begins one step past it.",
    low: "Depth of connection doesn't appear to set off your alarms. Whatever sabotage you do runs through other channels, closeness itself is safe territory for you.",
  },
  rejection_alarm: {
    high: "Your rejection radar is running so hot it produces false positives: delayed texts read as goodbyes, a flat tone reads as the end. The sabotage sequence starts with a misread; you defend against abandonments that weren't happening until you defended against them.",
    mid: "You catch real signals but amplify them. The skill to build: hold the alarm for 24 hours before acting on it. Most of what it screams about resolves itself by morning.",
    low: "Your rejection alarm sits near baseline; you can tolerate ambiguity without treating it as evidence. That stability is rare and worth knowing you have.",
  },
  worthiness_wounds: {
    high: "The deepest driver in your profile: a running suspicion that being fully known means being eventually left. Sabotage becomes mercy-killing, ending it before they discover the flaw. Until this belief is challenged directly, every healthy relationship will feel like a countdown.",
    mid: "The worth question surfaces under stress: compliments get audited, love gets means-tested. You don't live in the wound, but you visit it, and your sabotage dates usually coincide with those visits.",
    low: "Your sense of deserving love appears fundamentally intact. Whatever patterns you run, they aren't powered by the belief that you're the defective one, which makes them much easier to unwind.",
  },
  protest_testing: {
    high: "You test instead of ask: picking fights to measure devotion, withdrawing to see who follows, manufacturing jealousy to check the temperature. Every test teaches your partner that peace is temporary, and the tests get harder to pass until failing them becomes the proof you feared.",
    mid: "Testing shows up when reassurance runs low. The upgrade path is direct: replace one test a week with the actual question underneath it. 'Do you still want this?' outperforms every trap ever set.",
    low: "You mostly ask rather than test. Protest behavior isn't a major feature of your pattern, conflicts in your relationships are more likely genuine than engineered.",
  },
  withdrawal_exit: {
    high: "Your signature move is the pre-emptive exit: emotionally packing your bags at the first sign of trouble, keeping one foot out the door so no one can close it on you. Partners feel this as a draft in the room, present, but provisional. Committing to stay through one uncomfortable conversation is the rep that rewires this.",
    mid: "You keep exit routes mapped even in good times, not fleeing, but always knowing where the door is. Watch whether 'independence' is doing quiet double-duty as insurance against being left.",
    low: "Staying is your default. When things get hard you tend to remain in the room, which means whatever else your pattern does, it isn't running the escape-hatch play.",
  },
};

// ── Types ────────────────────────────────────────────────────────────────────
interface Subscale { key: string; label: string; score: number; max: number; pct: number; }
interface Composites {
  anxiousPattern: number; avoidantPattern: number; selfWorthCore: number;
  vulnerabilityScore: number; defenseScore: number;
}
interface LevelData { title: string; subtitle: string; advice: string; }
export interface SabotageResult {
  totalScore: number; maxScore: number; level: number; levelData: LevelData;
  archetype: string; subscales: Subscale[]; composites: Composites;
  criticalFlags: number; topDrivers: Subscale[];
}
interface AIInsights {
  archetypeInsight: string;
  subscaleInsight: string;
  anxiousAvoidantInsight: string;
  topDriversInsight: string;
  coreWoundInsight: string;
  actionInsight: string;
}

// ── AI Insight Block ─────────────────────────────────────────────────────────
function AIBlock({ text, label, loading }: { text?: string; label: string; loading: boolean }) {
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

// ── Animated Counter ─────────────────────────────────────────────────────────
function AnimatedNumber({ target, duration = 1200 }: { target: number; duration?: number }) {
  const [val, setVal] = useState(0);
  const iv = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / (duration / 16)));
    iv.current = setInterval(() => {
      cur += step;
      if (cur >= target) { setVal(target); clearInterval(iv.current!); }
      else setVal(cur);
    }, 16);
    return () => clearInterval(iv.current!);
  }, [target, duration]);
  return <>{val}</>;
}

// ── Animated Bar ─────────────────────────────────────────────────────────────
function AnimatedBar({ value, color, delay = 0 }: { value: number; color: string; delay?: number }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(value), delay + 200);
    return () => clearTimeout(t);
  }, [value, delay]);
  return (
    <div className="w-full h-3 bg-[#e8e0cc] rounded-full overflow-hidden">
      <div className="h-full rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${w}%`, backgroundColor: color }} />
    </div>
  );
}

// ── Radar Chart ───────────────────────────────────────────────────────────────
function RadarChart({ subscales }: { subscales: Subscale[] }) {
  const cx = 150, cy = 155, r = 105;
  const n = subscales.length;
  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const pt = (i: number, scale: number) => ({
    x: cx + scale * r * Math.cos(angle(i)),
    y: cy + scale * r * Math.sin(angle(i)),
  });
  const dataPoints = subscales.map((s, i) => pt(i, s.pct / 100));
  const outerPoints = subscales.map((_, i) => pt(i, 1));
  const poly = dataPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") + "Z";
  return (
    <svg viewBox="0 0 300 310" className="w-full max-w-[280px] mx-auto">
      {[0.25, 0.5, 0.75, 1].map((s) => (
        <polygon key={s}
          points={subscales.map((_, i) => { const p = pt(i, s); return `${p.x},${p.y}`; }).join(" ")}
          fill="none" stroke="#d6cdb0" strokeWidth="1" />
      ))}
      {outerPoints.map((p, i) => (
        <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#d6cdb0" strokeWidth="1" />
      ))}
      <path d={poly} fill="#dd1c1a" fillOpacity="0.15" stroke="#dd1c1a" strokeWidth="2.5" strokeLinejoin="round">
        <animate attributeName="fillOpacity" values="0.1;0.25;0.1" dur="3s" repeatCount="indefinite" />
      </path>
      {dataPoints.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="5" fill="#dd1c1a">
          <animate attributeName="r" values="4;6;4" dur="2s" begin={`${i * 0.25}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {outerPoints.map((p, i) => {
        const lx = cx + (r + 24) * Math.cos(angle(i));
        const ly = cy + (r + 24) * Math.sin(angle(i));
        const words = subscales[i].label.split(" ");
        return (
          <text key={i} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle"
            fontSize="8" fontWeight="800" fill="#086788">
            {words.map((w, wi) => (
              <tspan key={wi} x={lx} dy={wi === 0 ? 0 : 10}>{w}</tspan>
            ))}
          </text>
        );
      })}
    </svg>
  );
}

// ── MAIN EXPORT ───────────────────────────────────────────────────────────────
export default function SabotagePremiumReport({ result }: { result: SabotageResult }) {
  const [aiInsights, setAiInsights] = useState<AIInsights | null>(null);
  const [aiLoading, setAiLoading] = useState(true);
  const [aiError, setAiError] = useState(false);

  // Fetch AI insights on mount
  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const res = await fetch("/api/sabotage-ai-report", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ result }),
        });
        const data = await res.json();
        if (data.success && data.insights) {
          setAiInsights(data.insights);
        } else {
          setAiError(true);
        }
      } catch {
        setAiError(true);
      } finally {
        setAiLoading(false);
      }
    };
    fetchInsights();
  }, [result]);

  const overallPct = Math.round((result.totalScore / result.maxScore) * 100);
  const severityLabel =
    overallPct >= 75 ? { text: "Extreme Sabotage Pattern", color: "#dd1c1a" } :
    overallPct >= 50 ? { text: "Moderate Sabotage Pattern", color: "#f0c808" } :
    { text: "Mild Sabotage Tendencies", color: "#06aed5" };

  // AI loading/error banner
  const AIStatusBanner = aiLoading ? (
    <div className="flex items-center gap-3 px-5 py-3 bg-[#086788]/10 rounded-2xl border border-[#086788]/20 text-[#086788] text-sm font-bold">
      <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      Your personalized AI analysis is being written…
    </div>
  ) : aiError ? (
    <div className="px-5 py-3 bg-[#dd1c1a]/10 rounded-2xl border border-[#dd1c1a]/20 text-[#dd1c1a] text-sm font-bold">
      AI analysis temporarily unavailable. All charts and data below are still fully accurate.
    </div>
  ) : null;

  return (
    <div className="min-h-screen bg-[#fff1d0] py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8 space-y-10">

        {/* AI STATUS */}
        {AIStatusBanner && <div>{AIStatusBanner}</div>}

        {/* ── HERO ── */}
        <div className="bg-[#086788] rounded-3xl p-8 md:p-14 text-center relative overflow-hidden shadow-2xl">
          <Sparkles className="absolute top-4 right-4 w-40 h-40 text-white/5 rotate-12 pointer-events-none" />
          <ShieldOff className="absolute -bottom-6 -left-6 w-32 h-32 text-white/5 pointer-events-none" />
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1 mb-6">
            <Brain className="w-4 h-4 text-[#06aed5]" />
            <span className="text-xs font-black text-white uppercase tracking-widest">Behavioral Audit Complete</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
            Your Sabotage<br /><span className="text-[#f0c808]">Blueprint</span>
          </h1>
          <p className="text-[#06aed5] text-xl font-medium max-w-lg mx-auto">
            We mapped every pattern. Here’s exactly why you self-destruct in relationships, and the precise steps to stop.
          </p>
        </div>

        {/* ── ARCHETYPE REVEAL ── */}
        <div className="bg-white rounded-3xl border-l-8 border-[#dd1c1a] p-8 md:p-12 shadow-sm">
          <p className="text-xs font-black uppercase tracking-widest text-[#dd1c1a] mb-2 flex items-center gap-2">
            <HeartCrack className="w-4 h-4" /> Your Sabotage Archetype
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-[#086788] mb-3">“{result.archetype}”</h2>
          <p className="text-lg font-black text-[#086788]/50 mb-6">Level {result.level}: {result.levelData.title}</p>
          <p className="text-lg font-medium text-[#086788]/85 leading-relaxed mb-6">{result.levelData.subtitle}</p>
          <div className="bg-[#fff1d0] border border-[#e8d8a0] rounded-2xl p-5 mb-6">
            <p className="text-base font-medium text-[#086788]/80 leading-relaxed">{result.levelData.advice}</p>
          </div>
          <div className="mt-2 inline-flex items-center gap-2 rounded-full px-5 py-2 font-black text-sm"
            style={{ backgroundColor: severityLabel.color + "18", color: severityLabel.color, border: `1.5px solid ${severityLabel.color}40` }}>
            <AlertTriangle className="w-4 h-4" /> {severityLabel.text}
          </div>
        </div>

        {/* AI, archetype insight */}
        <AIBlock
          label="What your archetype really means for you"
          text={aiInsights?.archetypeInsight}
          loading={aiLoading}
        />

        {/* ── SCORE DASHBOARD ── */}
        <div className="bg-white rounded-3xl border border-[#d6d2d2] p-8 md:p-12 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-7 h-7 text-[#06aed5]" />
            <h2 className="text-3xl font-black text-[#086788]">Your 5-Axis Sabotage Scan</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              {result.subscales.map((s, i) => {
                const barColor = s.pct >= 75 ? "#dd1c1a" : s.pct >= 50 ? "#f0c808" : "#06aed5";
                return (
                  <div key={s.key}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-black text-[#086788]">{s.label}</span>
                      <span className="text-sm font-black" style={{ color: barColor }}>
                        <AnimatedNumber target={Math.round(s.pct)} />%
                      </span>
                    </div>
                    <AnimatedBar value={s.pct} color={barColor} delay={i * 120} />
                    {SUBSCALE_INSIGHTS[s.key] && (
                      <p className="text-[#086788]/80 text-sm font-medium leading-relaxed mt-2.5 bg-white border border-[#086788]/10 rounded-xl px-4 py-3">
                        {SUBSCALE_INSIGHTS[s.key][s.pct >= 65 ? "high" : s.pct >= 40 ? "mid" : "low"]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <RadarChart subscales={result.subscales} />
          </div>
        </div>

        {/* AI, subscale insight */}
        <AIBlock
          label="What the shape of your radar reveals"
          text={aiInsights?.subscaleInsight}
          loading={aiLoading}
        />

        {/* ── COMPOSITES ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-black text-xl text-[#086788] flex items-center gap-2">
                <Activity className="text-[#dd1c1a] w-5 h-5" /> Anxious Pattern
              </h4>
              <span className="text-sm font-bold text-[#dd1c1a] bg-[#dd1c1a]/10 px-3 py-1 rounded-full">
                {result.composites.anxiousPattern} / 80
              </span>
            </div>
            <p className="text-[#086788]/60 text-sm mb-4">Hypervigilance, testing, fear of abandonment.</p>
            <AnimatedBar value={(result.composites.anxiousPattern / 80) * 100} color="#dd1c1a" delay={300} />
          </div>
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-black text-xl text-[#086788] flex items-center gap-2">
                <ShieldAlert className="text-[#086788]/60 w-5 h-5" /> Avoidant Pattern
              </h4>
              <span className="text-sm font-bold text-[#086788]/60 bg-[#086788]/10 px-3 py-1 rounded-full">
                {result.composites.avoidantPattern} / 80
              </span>
            </div>
            <p className="text-[#086788]/60 text-sm mb-4">Distancing, emotional shutdown, fear of engulfment.</p>
            <AnimatedBar value={(result.composites.avoidantPattern / 80) * 100} color="#086788" delay={400} />
          </div>
        </div>

        {/* AI, anxious/avoidant insight */}
        <AIBlock
          label="Your anxious vs avoidant balance, what it means daily"
          text={aiInsights?.anxiousAvoidantInsight}
          loading={aiLoading}
        />

        {/* ── YOUR NUMBERS ── */}
        <div className="bg-white rounded-3xl border border-[#d6d2d2] p-8 md:p-12 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-7 h-7 text-[#06aed5]" />
            <h2 className="text-3xl font-black text-[#086788]">Your Numbers</h2>
          </div>
          <p className="text-[#086788]/75 font-medium text-lg mb-8 leading-relaxed">
            <strong>You are not broken.</strong> These figures come from your own answers. They are not a
            comparison with other people: we do not have population norms for this quiz.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Overall Sabotage Score", value: overallPct, suffix: "%" },
              { label: "Critical Flag Count", value: result.criticalFlags, suffix: "" },
            ].map((s, i) => (
              <div key={i} className="bg-[#fff1d0] rounded-2xl p-4 text-center border border-[#e8d8a0]">
                <p className="text-3xl font-black text-[#086788]">
                  <AnimatedNumber target={s.value} />{s.suffix}
                </p>
                <p className="text-xs font-black uppercase tracking-widest text-[#086788]/50 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── TOP DRIVERS ── */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border-l-4 border-[#dd1c1a] p-7 shadow-sm">
            <Lock className="w-7 h-7 text-[#dd1c1a] mb-3" />
            <h3 className="text-xl font-black text-[#086788] mb-2">Primary Sabotage Driver</h3>
            <p className="text-2xl font-black text-[#dd1c1a] mb-2">{result.topDrivers[0]?.label}</p>
            <p className="font-medium text-[#086788]/75 text-sm leading-relaxed">
              This is the dominant mechanism causing you to push people away or create conflict before closeness develops.
            </p>
          </div>
          <div className="bg-white rounded-2xl border-l-4 border-[#f0c808] p-7 shadow-sm">
            <Flame className="w-7 h-7 text-[#f0c808] mb-3" />
            <h3 className="text-xl font-black text-[#086788] mb-2">Secondary Trigger</h3>
            <p className="text-2xl font-black text-[#f0c808] mb-2">{result.topDrivers[1]?.label}</p>
            <p className="font-medium text-[#086788]/75 text-sm leading-relaxed">
              This amplifies your primary driver, especially when both activate together under relationship stress.
            </p>
          </div>
        </div>

        {/* AI, top drivers compound insight */}
        <AIBlock
          label="How your two drivers amplify each other"
          text={aiInsights?.topDriversInsight}
          loading={aiLoading}
        />

        {/* ── CORE WOUND ── */}
        <div className="bg-[#0F172A] rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
          <Sparkles className="absolute top-4 right-4 w-32 h-32 text-white/5 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#dd1c1a]/20 flex items-center justify-center">
                <HeartCrack className="w-5 h-5 text-[#dd1c1a]" />
              </div>
              <h2 className="text-2xl font-black text-white">Your Core Wound</h2>
            </div>
            <p className="text-slate-300 font-medium text-base leading-relaxed mb-4">
              Based on the combination of your subscale scores and composite patterns, your sabotage behavior is most
              likely rooted in early experiences of inconsistent care, betrayal of trust, or environments where closeness
              felt dangerous. Your nervous system learned to protect you by keeping others at a calculated distance, 
              or by testing their commitment until they eventually left.
            </p>
            <p className="text-slate-400 text-sm font-medium leading-relaxed">
              This is not a character flaw. It is an adaptive survival strategy that once made complete sense. The problem
              is that your adult relationships are suffering from a program that was written in childhood.
            </p>
          </div>
        </div>

        {/* AI, core wound personalized */}
        <AIBlock
          label="The likely root of your specific pattern"
          text={aiInsights?.coreWoundInsight}
          loading={aiLoading}
        />

        {/* ── ACTION PLAN ── */}
        <div className="bg-gradient-to-br from-[#086788] to-[#06aed5] rounded-3xl p-8 md:p-12 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#f0c808]" />
            </div>
            <h2 className="text-2xl font-black text-white">Your Personal Action Plan</h2>
          </div>
          <p className="text-white/80 font-medium text-base leading-relaxed">
            The most effective first step for your archetype (“{result.archetype}”) is not to “think” your way out of this pattern.
            It is to <strong className="text-white">interrupt the automatic behavioral sequence</strong> before the sabotage act completes.
            Your critical intervention window is the moment before you respond to perceived threat of closeness or abandonment.
          </p>
        </div>

        {/* AI, action plan personalized */}
        <AIBlock
          label="Your exact action plan, written for you specifically"
          text={aiInsights?.actionInsight}
          loading={aiLoading}
        />

        {/* ── VALUE BRIDGE ── */}
        <div className="bg-[#086788] rounded-3xl p-8 md:p-12 text-center shadow-xl relative overflow-hidden">
          <Sparkles className="absolute bottom-4 left-4 w-28 h-28 text-white/5 pointer-events-none" />
          <span className="inline-block bg-[#f0c808] text-[#086788] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
            🎁 What Comes Next
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            You Now Have the Diagnosis.<br />
            <span className="text-[#f0c808]">Here’s the Treatment.</span>
          </h2>
          <p className="text-[#06aed5] font-medium text-xl max-w-2xl mx-auto">
            Most people read their result and do nothing. The ones who change, use a system.
          </p>
        </div>

        {/* Letting People In is written for exactly this pattern. It
            replaced a card that sold Earned Security, an anxiety programme,
            to readers whose result is mostly about pulling away. */}
        <ProgramOffer quizPath="/why-do-i-sabotage-relationships" className="!px-0" />
        {/* COACHING UPSELL, highest rung of the ladder */}
        <CoachingUpsell severity="moderate" topicLabel="your sabotage pattern" />

        {/* ── CROSS-SELL ── */}
        <div className="bg-white rounded-3xl border-2 border-[#086788] p-8 md:p-12 text-center shadow-md">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#086788]/10 text-[#086788] font-black text-xs tracking-widest uppercase mb-6">
            Your Next Diagnosis
          </span>
          <h3 className="text-3xl md:text-4xl font-black text-[#086788] mb-4">What’s Your Attachment Style?</h3>
          <p className="text-xl font-medium text-[#086788]/70 mb-8 max-w-lg mx-auto">
            Your sabotage score links directly to your attachment wiring. Take the 12-minute attachment quiz to complete your full picture.
          </p>
          <Link href="/attachment-style-quiz"
            className="inline-flex items-center justify-center gap-3 py-5 px-10 bg-[#086788] hover:bg-[#06aed5] text-white rounded-xl font-black text-xl transition-all shadow-md hover:-translate-y-1">
            Take The Attachment Quiz <ArrowRight className="w-6 h-6" />
          </Link>
        </div>

        {/* FOOTER */}
        <div className="flex items-center gap-3 justify-center pb-4 opacity-40">
          <p className="text-xs font-black uppercase tracking-widest text-[#086788]">
            Secure checkout by Stripe · 7-day money-back guarantee
          </p>
        </div>

      </div>
    </div>
  );
}
