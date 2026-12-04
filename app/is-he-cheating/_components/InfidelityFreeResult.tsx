"use client";
import React, { useRef, useEffect } from "react";
import CheckoutButton from "@/components/offers/CheckoutButton";
import BundleOption from "@/components/offers/BundleOption";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";
import PaidTaste from "@/components/report/paid/PaidTaste";
import { ShieldAlert, Eye, Clock, Heart, Lock, MessageCircle, Smartphone } from "lucide-react";

interface Props {
  data: {
    score: number;
    riskLevel: "SEVERE" | "ELEVATED" | "MODERATE";
    archetype?: string;
    flaggedCount?: number;
    answeredCount?: number;
    vectors: {
      digital: number;
      chronological: number;
      intimacy: number;
      micro: number;
      /** Saved since Dec 3. */
      physical?: number;
    };
  };
  onUnlock: () => void;
  isGenerating: boolean;
}

/**
 * Bands by score. The quiz adds up what she has seen; it can't see him, so
 * no band says he is or isn't cheating.
 */
type Band = "few" | "some" | "several" | "many";
const bandOf = (score: number): Band => (score >= 75 ? "many" : score >= 50 ? "several" : score >= 25 ? "some" : "few");

const BAND_CONFIG: Record<Band, { label: string; subtitle: string; advice: string; heroBg: string; heroBorder: string; badgeColor: string; barColor: string; ring: string; block: string; pill: string }> = {
  many: {
    label: "Many Warning Signs",
    subtitle: "Your answers describe these behaviours in most areas.",
    advice: "That is a lot to be living with, and it's worth acting on. It still isn't proof: every sign here can also come from stress, low mood or a relationship drifting apart. What it does tell you is that a direct conversation is fair, and where to start.",
    heroBg: "bg-[#1a0a0a]",
    heroBorder: "border-rose-500/30",
    badgeColor: "bg-rose-500/20 border-rose-500/40 text-rose-300",
    barColor: "bg-rose-500",
    ring: "#f43f5e",
    block: "bg-rose-500 shadow-sm shadow-rose-200",
    pill: "text-rose-600 bg-rose-50",
  },
  several: {
    label: "Several Warning Signs",
    subtitle: "Your answers describe these behaviours in more than one area.",
    advice: "No single sign means much on its own; several together are worth taking seriously. The question that matters most is whether this is a change from how he used to be, and when it started.",
    heroBg: "bg-[#0f1520]",
    heroBorder: "border-amber-500/30",
    badgeColor: "bg-amber-500/20 border-amber-500/40 text-amber-300",
    barColor: "bg-amber-500",
    ring: "#f59e0b",
    block: "bg-amber-500 shadow-sm shadow-amber-200",
    pill: "text-amber-600 bg-amber-50",
  },
  some: {
    label: "Some Warning Signs",
    subtitle: "Some of these behaviours, but not a strong pattern.",
    advice: "This is the most common result and the hardest to read. It fits a relationship under strain as well as early secrecy. A sudden change from his normal matters far more than the score.",
    heroBg: "bg-[#0a1020]",
    heroBorder: "border-indigo-500/30",
    badgeColor: "bg-indigo-500/20 border-indigo-500/40 text-indigo-300",
    barColor: "bg-indigo-500",
    ring: "#6366f1",
    block: "bg-indigo-500 shadow-sm shadow-indigo-200",
    pill: "text-indigo-600 bg-indigo-50",
  },
  few: {
    label: "Few Warning Signs",
    subtitle: "Your answers describe few of these behaviours.",
    advice: "That doesn't make your worry less real. It means that, as far as these questions go, it isn't coming from what he's doing. A strong worry with few signs often has another source, like a past betrayal or an anxious attachment pattern.",
    heroBg: "bg-[#08141a]",
    heroBorder: "border-teal-500/30",
    badgeColor: "bg-teal-500/20 border-teal-500/40 text-teal-300",
    barColor: "bg-teal-500",
    ring: "#14b8a6",
    block: "bg-teal-500 shadow-sm shadow-teal-200",
    pill: "text-teal-600 bg-teal-50",
  },
};

const VECTORS = [
  { key: "digital" as const, label: "Phone and online habits", icon: Smartphone, desc: "Phone secrecy, hidden screens, deleting, passcode changes" },
  { key: "chronological" as const, label: "Time and whereabouts", icon: Clock, desc: "Unexplained time, late returns, explanations that don't add up" },
  { key: "intimacy" as const, label: "Closeness and affection", icon: Heart, desc: "Withdrawal, coldness, less interest in you" },
  { key: "micro" as const, label: "How he reacts when you ask", icon: MessageCircle, desc: "Defensiveness, turning it back on you, saying your memory is wrong" },
  { key: "physical" as const, label: "Appearance and things you've found", icon: Eye, desc: "New focus on looks, scents, receipts, things that don't add up" },
];

export default function InfidelityFreeResult({ data, onUnlock, isGenerating }: Props) {
  const paywallRef = useRef<HTMLDivElement>(null);
  const cfg = BAND_CONFIG[bandOf(data.score)];
  const vectors = VECTORS.filter((v) => typeof data.vectors[v.key] === "number");

  useEffect(() => {
    setTimeout(() => {
      paywallRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 700);
  }, []);

  return (
    <div className="max-w-4xl mx-auto w-full animate-in fade-in slide-in-from-bottom-8 duration-700">

      {/* HERO */}
      <div className={`${cfg.heroBg} text-white rounded-[32px] p-8 md:p-12 mb-8 text-center shadow-2xl relative overflow-hidden border ${cfg.heroBorder}`}>
        <div className="absolute top-0 right-0 w-72 h-72 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-violet-600/8 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6 border ${cfg.badgeColor}`}>
            <ShieldAlert className="w-4 h-4" /> Your result
          </div>

          <div className="relative inline-flex items-center justify-center w-36 h-36 mb-6">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="44" fill="none"
                stroke={cfg.ring}
                strokeWidth="8" strokeLinecap="round"
                strokeDasharray={`${data.score * 2.76} 276`}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="text-center">
              <p className="text-5xl font-black text-white leading-none">{data.score}</p>
              <p className="text-white/40 text-xs font-black uppercase tracking-wider mt-1">/ 100</p>
            </div>
          </div>

          <h2 className="text-3xl md:text-5xl font-black mb-3 leading-tight">{cfg.label}</h2>
          <p className="text-white/60 text-lg font-medium mb-4">{cfg.subtitle}</p>

          <div className="text-base text-white/80 max-w-2xl mx-auto leading-relaxed bg-white/5 p-6 rounded-2xl border border-white/8 text-left">
            <p className="font-black text-white mb-2 uppercase tracking-wide text-xs">What this means</p>
            {cfg.advice}
          </div>
        </div>
      </div>

      {/* VECTOR BARS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {vectors.map(({ key, label, icon: Icon, desc }) => (
          <div key={key} className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                <Icon className="w-5 h-5 text-rose-500" /> {label}
              </h4>
              <span className="text-sm font-black text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                {data.vectors[key]}/100
              </span>
            </div>
            <p className="text-slate-400 text-xs font-medium mb-4 leading-snug">{desc}</p>
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
              <div className={`${cfg.barColor} h-full rounded-full transition-all duration-1000`} style={{ width: `${data.vectors[key] ?? 0}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* FLAG COUNT */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-10 text-center">
        <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center mb-5 mx-auto">
          <Eye className="w-8 h-8 text-rose-600" />
        </div>
        <h4 className="font-extrabold text-xl text-slate-800 mb-2">Your strongest answers</h4>
        <p className="text-slate-400 text-sm mb-7">Each block is one question you answered. Coloured blocks are the ones you put at the top of the scale: often, very often, agree strongly or a big change. The full breakdown quotes them back to you.</p>
        {(() => {
          const total = data.answeredCount ?? 20;
          const flagCount = Math.min(data.flaggedCount ?? 0, total);
          return (
            <>
              <div className="flex flex-wrap justify-center gap-1.5 mb-5 max-w-md mx-auto">
                {[...Array(total)].map((_, i) => (
                  <div key={i} className={`w-4 h-12 rounded-md transition-all duration-300 ${i < flagCount ? cfg.block : "bg-slate-100"}`} />
                ))}
              </div>
              <p className={`text-sm font-black px-5 py-2 rounded-full inline-block ${cfg.pill}`}>
                {flagCount} of your {total} answers at the top of the scale
              </p>
            </>
          );
        })()}
      </div>

      {/* A real section of her report, free, before the price. */}
      <PaidTaste kind="infidelity" className="mb-10" />

      {/* PAYWALL */}
      <div ref={paywallRef} className="scroll-mt-8">
        <div className="bg-gradient-to-r from-rose-600 via-rose-500 to-pink-600 rounded-3xl p-6 mb-6 text-center shadow-lg">
          <p className="text-white font-black text-lg md:text-xl">
            That&apos;s the summary. The full breakdown is below.
          </p>
        </div>

        <div className="bg-[#0d0a12] rounded-[32px] p-8 md:p-12 shadow-2xl border border-rose-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/12 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-pink-600/8 rounded-full blur-[60px] pointer-events-none" />

          <div className="relative z-10 max-w-lg mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-rose-600 to-pink-700 shadow-2xl shadow-rose-500/30 mb-8">
              <Lock className="w-9 h-9 text-white" />
            </div>

            <div className="inline-flex items-center gap-2 bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-black uppercase tracking-widest px-5 py-2 rounded-full mb-6">
              The full breakdown
            </div>

            <h3 className="text-3xl md:text-5xl font-black text-white mb-5 leading-tight">
              Stop Going In Circles.<br />
              <span className="bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                Know What To Do Next.
              </span>
            </h3>

            <p className="text-white/55 font-medium text-base md:text-lg mb-10 leading-relaxed">
              No quiz can tell you whether he is cheating. This one can show you exactly what you have seen, what else could explain it, and what to do this week.
            </p>

            <p className="text-white/30 text-xs font-black uppercase tracking-widest mb-4">Everything inside</p>
            <div className="space-y-2 mb-8 text-left">
              {[
                "Each of the five areas explained, with your own strongest answers quoted",
                "Other reasons to rule out in each area, and what would make it clearer",
                "A 7-day plan for your result",
                "A decoder for six things people say or do when asked",
                "Six word-for-word scripts, each with a firmer version",
                "Signs it can be worked through, and signs it may be time to go",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 py-2 border-b border-white/5 last:border-0">
                  <span className="text-rose-400 font-black">&#10003;</span>
                  <span className="text-white/75 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-8">
              <div className="flex items-center justify-center gap-5">
                <div className="text-6xl md:text-7xl font-black text-white leading-none">
                  {STRIPE_PRODUCTS["premium-report"].displayPrice}
                </div>
                <p className="text-[#ffbc42] text-xs font-black uppercase tracking-wider text-left">One payment</p>
              </div>
            </div>

            <CheckoutButton
              sku="premium-report"
              returnTo="/is-he-cheating/premium"
              beforeCheckout={onUnlock}
              className="group w-full py-6 rounded-2xl font-black text-xl md:text-2xl text-white bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 transition-all duration-200 shadow-xl shadow-rose-500/30 flex items-center justify-center gap-3 mb-6 disabled:opacity-70 active:scale-[0.98]"
            >
              Unlock the full breakdown · {STRIPE_PRODUCTS["premium-report"].displayPrice}
            </CheckoutButton>

            <BundleOption returnTo="/is-he-cheating/premium" beforeCheckout={onUnlock} tone="plain" className="mb-6" />


            <p className="text-white/20 text-xs font-bold uppercase tracking-widest">
              One payment &middot; 7-day money-back guarantee &middot; Secure checkout
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
