"use client";
import ReportLink from "@/components/report/ReportLink";
import React from "react";
import { CloudFog, ShieldAlert, Activity, BrainCircuit } from "lucide-react";
import ServerDossier from "@/components/report/premium/ServerDossier";
import { usePremiumAccess } from "@/lib/usePremiumAccess";
import ReportOffer from "@/components/report/premium/ReportOffer";
import SafetyNote from "@/components/report/SafetyNote";
import { ResultEmail } from "@/components/email/EmailPopup";

export default function GaslightingReport({ result }: { result: any }) {
  const { granted: isPremiumUnlocked } = usePremiumAccess();
  // Control, not just arguments: see SafetyNote below.
  const serious = result.level >= 4 || result.criticalFlags >= 3;

  return (
    <div className="max-w-4xl mx-auto w-full animate-in fade-in slide-in-from-bottom-8 duration-700">

      {/* ── FREE HERO ── */}
      <div className="bg-[#312E81] text-white rounded-[32px] p-8 md:p-12 mb-8 text-center shadow-2xl relative overflow-hidden border border-[#4F46E5]/30">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#4F46E5]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-extrabold tracking-widest mb-6 bg-rose-500/20 border border-rose-500/30 uppercase text-rose-300">
            <CloudFog className="w-4 h-4" /> Your result · Level {result.level} of 5
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-5 tracking-tight">{result.levelData.title}</h2>
          {!isPremiumUnlocked && !serious && <ReportLink />}
          <ResultEmail subject={{ kind: "test", quiz: "is-he-gaslighting-me", title: result.levelData.title }} className="-mt-2 mb-6 text-white" />
          <p className="text-xl md:text-2xl italic text-indigo-200 font-medium mb-8 leading-snug">
            {result.levelData.subtitle.split("|")[1]?.trim() || result.levelData.subtitle}
          </p>
          <div className="text-lg text-indigo-100 max-w-2xl mx-auto leading-relaxed bg-white/5 p-6 rounded-2xl border border-white/10 text-left">
            <p className="font-extrabold text-white mb-2 uppercase tracking-wide text-sm">What this means</p>
            {result.levelData.advice}
          </div>
        </div>
      </div>

      {/* Free, whatever she buys: on these results help comes before the scores and before any price. */}
      {serious && (
        <SafetyNote className="mb-8" intro="Your answers describe behaviour that is about control, not just arguments. You don't have to decide anything today, and you don't have to prove it to anyone. If you ever feel afraid of him, talk to someone trained for this. It's free and private." />
      )}

      {/* ── FREE BARS ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-extrabold text-xl text-slate-800 flex items-center gap-2"><BrainCircuit className="text-indigo-600" /> The Mind Games</h4>
            <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{result.tacticsScore} / 160</span>
          </div>
          <p className="text-slate-500 text-sm mb-6 flex-grow">How often he denies facts, brushes off your feelings, or turns the story round so it ends up being your fault.</p>
          <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden mt-auto">
            <div className="bg-indigo-600 h-full rounded-full transition-all duration-1000" style={{ width: `${(result.tacticsScore / 160) * 100}%` }} />
          </div>
        </div>
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-extrabold text-xl text-slate-800 flex items-center gap-2"><Activity className="text-violet-600" /> What it does to you</h4>
            <span className="text-sm font-bold text-violet-600 bg-violet-50 px-3 py-1 rounded-full">{result.impactScore} / 40</span>
          </div>
          <p className="text-slate-500 text-sm mb-6 flex-grow">How much it has worn down your confidence. A high score means you often walk on eggshells and doubt your own memory.</p>
          <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden mt-auto">
            <div className="bg-violet-600 h-full rounded-full transition-all duration-1000" style={{ width: `${(result.impactScore / 40) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* ── FREE SUBSCALES ── */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-8">
        <h4 className="font-extrabold text-2xl text-slate-800 mb-2">Area by area</h4>
        <p className="text-slate-500 text-sm mb-8">How often you said each one happens. The higher the bar, the more often.</p>
        <div className="space-y-6">
          {result.subscales.map((s: any) => (
            <div key={s.key}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-bold text-slate-700">{s.label}</span>
                <span className="text-slate-500 font-extrabold">{Math.round(s.pct)}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3">
                <div className="bg-indigo-500 h-full rounded-full transition-all duration-1000 delay-300" style={{ width: `${s.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── FREE RED FLAGS ── */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-10 text-center">
        <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center mb-4 mx-auto">
          <ShieldAlert className="w-8 h-8 text-rose-600" />
        </div>
        <h4 className="font-extrabold text-xl text-slate-800 mb-2">The most serious signs</h4>
        <p className="text-slate-500 text-sm mb-6">Ten of the questions describe the most serious behaviour. Each red block is one you say happens often.</p>
        <div className="flex flex-wrap justify-center gap-1.5 mb-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className={`w-5 h-12 rounded-[4px] ${i < result.criticalFlags ? "bg-rose-500 shadow-sm" : "bg-slate-100"}`} />
          ))}
        </div>
        <p className="text-sm font-extrabold text-rose-600 bg-rose-50 px-4 py-2 rounded-full inline-block">
          {result.criticalFlags} of 10
        </p>
      </div>

      {/* ── PREMIUM SECTION ── */}
      {isPremiumUnlocked ? (
        <ServerDossier report="gaslighting" raw={result} />
      ) : (
        <ReportOffer report="gaslighting" raw={result} quizPath="/is-he-gaslighting-me" />
      )}
    </div>
  );
}
