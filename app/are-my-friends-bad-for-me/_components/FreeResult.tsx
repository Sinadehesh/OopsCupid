"use client";
import ReportLink from "@/components/report/ReportLink";
import React from "react";
import ServerDossier from "@/components/report/premium/ServerDossier";
import { Download, ShieldCheck } from "lucide-react";
import { usePremiumAccess } from "@/lib/usePremiumAccess";
import ReportOffer from "@/components/report/premium/ReportOffer";
import ResultShare from "@/components/share/ResultShare";
import ProgramOffer from "@/components/program/ProgramOffer";
import { ResultEmail } from "@/components/email/EmailPopup";

export default function FreeResult({ data }: { data: any }) {
  const { granted } = usePremiumAccess();

  // Already paid? Show the full audit here, same content as /premium.
  if (granted) return <ServerDossier report="friendsBad" raw={data} />;

  return (
    <div className="max-w-3xl mx-auto py-12 px-6 animate-in fade-in duration-700">
      <div className="bg-white rounded-[32px] p-8 md:p-12 shadow-2xl border-t-8 border-[#10b981] text-center relative overflow-hidden mb-12">
        <div className="absolute top-0 right-0 w-40 h-40 bg-[#10b981]/10 rounded-bl-full -z-0"></div>
        <div className="relative z-10">
          <p className="text-sm font-extrabold uppercase tracking-widest text-slate-400 mb-2">Your result</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8">{data.tier}</h2>
          <ReportLink />
          <ResultEmail subject={{ kind: "test", quiz: "are-my-friends-bad-for-me", title: data.tier }} className="-mt-4 mb-8 text-slate-900" />
          
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 mb-8 text-left">
            <p className="text-sm font-extrabold text-[#10b981] uppercase mb-2 flex items-center gap-2">
               <ShieldCheck className="w-4 h-4"/> What stands out
            </p>
            <h3 className="text-2xl font-extrabold text-slate-800 mb-3">Your highest area: {data.top1}</h3>
            <p className="text-slate-600 font-medium leading-relaxed">
              Of the ten areas this test measures, your answers point here most. It does not mean every friend is a bad one. It is the place where one small change will tell you the most.
            </p>
          </div>

        </div>
      </div>

      <ReportOffer report="friendsBad" raw={data} quizPath="/are-my-friends-bad-for-me" />


    {/* Free distribution: the /api/og card previews the verdict,
        so a posted link advertises the quiz by itself. */}
    <div className="flex justify-center mt-8 mb-6">
      <ResultShare
        quiz="Are My Friends Bad For Me?"
        quizPath="/are-my-friends-bad-for-me"
        title={data.tier}
        score={Math.round(((data.totalScore - 55) / 220) * 100)}
        scoreLabel="Circle Cost Index"
      />
    </div>


      <div className="flex justify-end gap-3 mb-6">
        <button onClick={() => window.print()} className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-200 transition-colors">
          <Download className="w-4 h-4" /> Save PDF
        </button>
      </div>
      <ProgramOffer quizPath="/are-my-friends-bad-for-me" className="!px-0" />
    </div>
  );
}
