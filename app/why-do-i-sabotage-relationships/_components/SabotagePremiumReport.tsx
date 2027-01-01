import "server-only";
import React from "react";
import { SabotageAIProvider, AIStatusBanner, AIBlock, AnimatedNumber, AnimatedBar } from "./SabotageClient";
import { AlertTriangle, Flame, ShieldOff, Brain, HeartCrack, ArrowRight, Sparkles, TrendingUp, Lock, Target, Activity, ShieldAlert } from "lucide-react";
import Link from "next/link";
import ProgramOffer from "@/components/program/ProgramOffer";
import SafetyNote from "@/components/report/SafetyNote";
import { driverPlan } from "@/lib/report/sabotage/plan";

/** Per-axis explanations at each band, every bar carries its own interpretation. */
const SUBSCALE_INSIGHTS: Record<string, { high: string; mid: string; low: string }> = {
  fear_of_closeness: {
    high: "Closeness itself sets you off: in your answers the alarm rings when things get good. You may find yourself making distance right after your closest moments. Watch for the urge to pull away in the days after you have really opened up, and name it when it comes.",
    mid: "Closeness is manageable until it deepens past a certain point, then the exits start looking attractive. Notice your personal depth-limit; sabotage usually begins one step past it.",
    low: "Depth of connection doesn't appear to set off your alarms. Whatever sabotage you do runs through other channels, closeness itself is safe territory for you.",
  },
  rejection_alarm: {
    high: "Your rejection radar runs hot enough to give false alarms: a late text reads as a goodbye, a flat tone reads as the end. It often starts with a misread, and then you defend yourself against someone who wasn't leaving.",
    mid: "You catch real signals but amplify them. The skill to build: hold the alarm for 24 hours before acting on it. A lot of it looks different by morning.",
    low: "Your rejection alarm sits near baseline; you can tolerate ambiguity without treating it as evidence. That steadiness is worth knowing you have.",
  },
  worthiness_wounds: {
    high: "Under a lot of your answers sits one worry: that being fully known means being left. So part of you would rather end it first, before they find the flaw. While that worry goes unspoken, even a good relationship can feel like a countdown.",
    mid: "The worth question surfaces under stress: compliments get audited, love gets means-tested. You don't live in the wound, but you visit it, and your sabotage dates usually coincide with those visits.",
    low: "Your sense of deserving love appears fundamentally intact. Whatever patterns you run, they aren't powered by the belief that you're the defective one, which makes them much easier to unwind.",
  },
  protest_testing: {
    high: "You test instead of ask: picking fights to measure devotion, withdrawing to see who follows, manufacturing jealousy to check the temperature. Every test teaches your partner that peace is temporary, and the tests get harder to pass until failing them becomes the proof you feared.",
    mid: "Testing shows up when reassurance runs low. The upgrade path is direct: replace one test a week with the actual question underneath it. 'Do you still want this?' outperforms every trap ever set.",
    low: "You mostly ask rather than test. Protest isn't a major feature of your pattern, conflicts in your relationships are more likely genuine than engineered.",
  },
  withdrawal_exit: {
    high: "Your signature move is the pre-emptive exit: emotionally packing your bags at the first sign of trouble, keeping one foot out the door so no one can close it on you. Partners feel this as a draft in the room, present, but provisional. Committing to stay through one uncomfortable conversation is the practice that changes this.",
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
  const overallPct = Math.round((result.totalScore / result.maxScore) * 100);
  const plan = driverPlan(result.topDrivers[0]?.key);
  const severityLabel =
    overallPct >= 75 ? { text: "A strong pattern", color: "#dd1c1a" } :
    overallPct >= 50 ? { text: "A clear pattern", color: "#f0c808" } :
    { text: "A mild pattern", color: "#06aed5" };

  return (
    <SabotageAIProvider result={result}>
    <div className="min-h-screen bg-[#fff1d0] py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8 space-y-10">

        {/* AI STATUS */}
        <AIStatusBanner />

        {/* ── HERO ── */}
        <div className="bg-[#086788] rounded-3xl p-8 md:p-14 text-center relative overflow-hidden shadow-2xl">
          <Sparkles className="absolute top-4 right-4 w-40 h-40 text-white/5 rotate-12 pointer-events-none" />
          <ShieldOff className="absolute -bottom-6 -left-6 w-32 h-32 text-white/5 pointer-events-none" />
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1 mb-6">
            <Brain className="w-4 h-4 text-[#06aed5]" />
            <span className="text-xs font-black text-white uppercase tracking-widest">Your full report</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
            Your Sabotage<br /><span className="text-[#f0c808]">Blueprint</span>
          </h1>
          <p className="text-[#06aed5] text-xl font-medium max-w-lg mx-auto">
            What your answers say about how you protect yourself in love, area by area, and a plan to try something else.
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
        <AIBlock field="archetypeInsight" label="What your pattern looks like in your scores" />

        {/* ── SCORE DASHBOARD ── */}
        <div className="bg-white rounded-3xl border border-[#d6d2d2] p-8 md:p-12 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="w-7 h-7 text-[#06aed5]" />
            <h2 className="text-3xl font-black text-[#086788]">Your five areas</h2>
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
        <AIBlock field="subscaleInsight" label="Your five scores, read together" />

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
        <AIBlock field="anxiousAvoidantInsight" label="Chasing or pulling away: your balance" />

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
              { label: "Overall score", value: overallPct, suffix: "%" },
              { label: "Key statements that fit you (of 8)", value: result.criticalFlags, suffix: "" },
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
            <h3 className="text-xl font-black text-[#086788] mb-2">Your strongest driver</h3>
            <p className="text-2xl font-black text-[#dd1c1a] mb-2">{result.topDrivers[0]?.label}</p>
            <p className="font-medium text-[#086788]/75 text-sm leading-relaxed">
              This area scored highest. When something goes wrong between you and someone you like, look here first.
            </p>
          </div>
          <div className="bg-white rounded-2xl border-l-4 border-[#f0c808] p-7 shadow-sm">
            <Flame className="w-7 h-7 text-[#f0c808] mb-3" />
            <h3 className="text-xl font-black text-[#086788] mb-2">Your second driver</h3>
            <p className="text-2xl font-black text-[#f0c808] mb-2">{result.topDrivers[1]?.label}</p>
            <p className="font-medium text-[#086788]/75 text-sm leading-relaxed">
              This one came next. On a stressful day the two can set each other off.
            </p>
          </div>
        </div>

        {/* AI, top drivers compound insight */}
        <AIBlock field="topDriversInsight" label="How your two strongest areas work together" />

        {/* ── WHERE IT CAN COME FROM ── */}
        <div className="bg-[#0F172A] rounded-3xl p-8 md:p-12 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[#dd1c1a]/20 flex items-center justify-center">
              <HeartCrack className="w-5 h-5 text-[#dd1c1a]" />
            </div>
            <h2 className="text-2xl font-black text-white">Where this can come from</h2>
          </div>
          <p className="text-slate-300 font-medium text-base leading-relaxed mb-4">
            No quiz can tell you why you do this, and this one doesn&apos;t try. What attachment researchers often describe
            is people who learned, at home or in an earlier relationship, that closeness wasn&apos;t reliable. Later they protect
            themselves: by testing people, or by keeping them at a distance.
          </p>
          <p className="text-slate-300 font-medium text-base leading-relaxed">
            If that rings true for you, it was a sensible way to cope then. If it doesn&apos;t, leave it: the plan below works
            either way.
          </p>
        </div>

        {/* AI, where it may come from */}
        <AIBlock field="rootInsight" label="Questions worth asking yourself" />

        {/* ── ACTION PLAN: written here, never left to the AI ── */}
        <div className="bg-white rounded-3xl border-2 border-[#086788] p-8 md:p-12 shadow-sm">
          <p className="text-xs font-black uppercase tracking-widest text-[#06aed5] mb-2">For your strongest driver: {result.topDrivers[0]?.label}</p>
          <h2 className="text-3xl font-black text-[#086788] mb-3">Your plan for the next two weeks</h2>
          <p className="font-medium text-[#086788]/80 leading-relaxed mb-8">
            Not seeing anyone right now? Use a close friend, or the next person you like. The same habit usually shows up there too.
          </p>
          <ol className="space-y-5">
            {plan.steps.map((s) => (
              <li key={s.title} className="bg-[#fff1d0]/60 border border-[#e8d8a0] rounded-2xl p-5">
                <p className="text-xs font-black uppercase tracking-widest text-[#086788]/60 mb-1">{s.when}</p>
                <p className="text-lg font-black text-[#086788] mb-1">{s.title}</p>
                <p className="font-medium text-[#086788]/85 leading-relaxed">{s.detail}</p>
              </li>
            ))}
          </ol>
          <h3 className="text-2xl font-black text-[#086788] mt-10 mb-5">What to say instead</h3>
          <div className="space-y-4">
            {plan.say.map((s) => (
              <div key={s.moment} className="border-l-4 border-[#06aed5] pl-5">
                <p className="text-sm font-black text-[#086788]/70 mb-1">{s.moment}</p>
                <p className="text-lg font-bold text-[#086788]">&ldquo;{s.line}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI, the first step for her scores */}
        <AIBlock field="actionInsight" label="Where to start, going by your scores" />

        <SafetyNote intro="This plan is for relationships where you are safe. If you go quiet, hold back or want to leave because someone frightens you, controls you or hurts you, that is not self-sabotage, and the plan above is not for that. Please talk to someone trained for it." />

        {/* Letting People In is written for exactly this pattern. It
            replaced a card that sold Earned Security, an anxiety programme,
            to readers whose result is mostly about pulling away. */}
        <ProgramOffer quizPath="/why-do-i-sabotage-relationships" className="!px-0" />

        {/* ── CROSS-SELL ── */}
        <div className="bg-white rounded-3xl border-2 border-[#086788] p-8 md:p-12 text-center shadow-md">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#086788]/10 text-[#086788] font-black text-xs tracking-widest uppercase mb-6">
            A good next quiz
          </span>
          <h3 className="text-3xl md:text-4xl font-black text-[#086788] mb-4">What’s Your Attachment Style?</h3>
          <p className="text-xl font-medium text-[#086788]/70 mb-8 max-w-lg mx-auto">
            How you handle closeness has a lot to do with your attachment style. Your full report covers this one too: nothing more to pay.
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
    </SabotageAIProvider>
  );
}
