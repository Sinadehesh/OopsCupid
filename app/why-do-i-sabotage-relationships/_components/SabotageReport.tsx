"use client";
import ReportLink from "@/components/report/ReportLink";
import React from "react";
import { Bomb, ShieldAlert, Activity, HeartCrack } from "lucide-react";
import Link from "next/link";
import PaidReportShell from "@/components/report/paid/PaidReportShell";
import { usePremiumAccess } from "@/lib/usePremiumAccess";
import { OfferCard } from "@/components/report/premium/ReportOffer";
import { SABOTAGE_INSIDE } from "@/lib/report/contents";
import ProgramOffer from "@/components/program/ProgramOffer";
import { ResultEmail } from "@/components/email/EmailPopup";

export default function SabotageReport({ result, answers }: { result: any; answers: number[] }) {
  const { granted: isPremiumUnlocked } = usePremiumAccess();

  return (
    <div className="max-w-4xl mx-auto w-full animate-in fade-in slide-in-from-bottom-8 duration-700">

      {/* ── FREE HERO CARD ── */}
      <div className="bg-[#0F172A] text-white rounded-[32px] p-8 md:p-12 mb-8 text-center shadow-2xl relative overflow-hidden border border-[#334155]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#E11D48]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#086788]/15 rounded-full blur-3xl" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-widest mb-6 bg-white/10 backdrop-blur-sm border border-white/20 uppercase text-rose-200">
            <Bomb className="w-4 h-4" /> Level {result.level}: {result.levelData.title}
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Your Archetype: <span className="text-rose-400">{result.archetype}</span>
          </h2>
          {!isPremiumUnlocked && <ReportLink />}
          <p className="text-xl md:text-2xl text-slate-300 font-medium mb-8">&quot;{result.levelData.subtitle}&quot;</p>
          <p className="text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed bg-white/5 p-6 rounded-2xl border border-white/10">
            {result.levelData.advice}
          </p>
          <ResultEmail subject={{ kind: "test", quiz: "why-do-i-sabotage-relationships", title: result.archetype }} className="mt-6 text-white" />
        </div>
      </div>

      {/* ── FREE COMPOSITES ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-extrabold text-xl text-slate-800 flex items-center gap-2">
              <Activity className="text-rose-500" /> Anxious Pattern
            </h4>
            <span className="text-sm font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
              {result.composites.anxiousPattern} / 80
            </span>
          </div>
          <p className="text-slate-500 text-sm mb-4">Driven by hypervigilance, testing, and fear of abandonment.</p>
          <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
            <div className="bg-rose-500 h-full rounded-full transition-all duration-1000"
              style={{ width: `${(result.composites.anxiousPattern / 80) * 100}%` }} />
          </div>
        </div>
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-extrabold text-xl text-slate-800 flex items-center gap-2">
              <ShieldAlert className="text-slate-500" /> Avoidant Pattern
            </h4>
            <span className="text-sm font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
              {result.composites.avoidantPattern} / 80
            </span>
          </div>
          <p className="text-slate-500 text-sm mb-4">Driven by distancing, emotional shutdown, and fear of engulfment.</p>
          <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
            <div className="bg-slate-500 h-full rounded-full transition-all duration-1000"
              style={{ width: `${(result.composites.avoidantPattern / 80) * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h4 className="font-extrabold text-2xl text-slate-800 mb-6">Your five areas</h4>
          <div className="space-y-5">
            {result.subscales.map((s: any) => (
              <div key={s.key}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-bold text-slate-700">{s.label}</span>
                  <span className="text-slate-500 font-medium">{Math.round(s.pct)}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3">
                  <div className="bg-rose-500 h-full rounded-full transition-all duration-1000 delay-300"
                    style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-center">
          <h4 className="font-extrabold text-xl text-slate-800 mb-6">Internal vs External</h4>
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-bold text-slate-600">Vulnerability (Internal)</span>
              <span className="text-slate-500">{Math.round((result.composites.vulnerabilityScore / 80) * 100)}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
              <div className="bg-pink-400 h-full rounded-full"
                style={{ width: `${(result.composites.vulnerabilityScore / 80) * 100}%` }} />
            </div>
            <p className="text-xs text-slate-400 mt-2">Your sensitivity to rejection and unworthiness.</p>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="font-bold text-slate-600">Defense (External Actions)</span>
              <span className="text-slate-500">{Math.round((result.composites.defenseScore / 120) * 100)}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
              <div className="bg-slate-700 h-full rounded-full"
                style={{ width: `${(result.composites.defenseScore / 120) * 100}%` }} />
            </div>
            <p className="text-xs text-slate-400 mt-2">How much you act out, test, or withdraw.</p>
          </div>
        </div>
      </div>

      <div className="bg-rose-50 rounded-3xl p-8 border border-rose-100 shadow-sm text-center mb-8">
        <HeartCrack className="w-10 h-10 text-rose-500 mx-auto mb-4" />
        <h4 className="font-bold text-slate-800 mb-4 text-xl">The Bottom Line</h4>
        <p className="text-slate-600 text-lg leading-relaxed">
          The strongest signal in your results is not that you simply &quot;don&apos;t care.&quot; Your primary triggers are{" "}
          <strong>{result.topDrivers[0].label.toLowerCase()}</strong> and{" "}
          <strong>{result.topDrivers[1].label.toLowerCase()}</strong>. You sabotage when closeness or uncertainty starts to feel fundamentally unsafe.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/attachment-style-quiz"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-rose-600 text-white font-bold hover:bg-rose-700 transition-colors">
            Find Your Attachment Style
          </Link>
          <Link href="/articles"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-slate-700 font-bold border border-slate-200 hover:bg-slate-50 transition-colors">
            Read Sabotage Resources
          </Link>
        </div>
      </div>

      {/* ── PREMIUM SECTION ── */}
      {isPremiumUnlocked ? (
        // Built on the server for buyers (app/actions/paidReport.tsx).
        <PaidReportShell kind="sabotage" saved={{ oc_sabotage_result: result, oc_sabotage_answers: answers }} />
      ) : (
        <OfferCard
          accent="#086788"
          inside={SABOTAGE_INSIDE}
          quizPath="/why-do-i-sabotage-relationships"
          band={result.levelData.title}
        />
      )}

      {/* The paid report carries its own offer; the free result gets the
          free first session. */}
      {!isPremiumUnlocked && <ProgramOffer quizPath="/why-do-i-sabotage-relationships" className="!px-0" />}

    </div>
  );
}
