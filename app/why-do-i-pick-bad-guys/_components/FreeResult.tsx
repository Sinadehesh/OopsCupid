"use client";
import ReportLink from "@/components/report/ReportLink";
import React from "react";
import ServerDossier from "@/components/report/premium/ServerDossier";
import { usePremiumAccess } from "@/lib/usePremiumAccess";
import ReportOffer from "@/components/report/premium/ReportOffer";
import ResultShare from "@/components/share/ResultShare";
import ProgramOffer from "@/components/program/ProgramOffer";
import { ResultEmail } from "@/components/email/EmailPopup";

export default function FreeResult({ data }: { data: any }) {
  const { granted } = usePremiumAccess();


  // Already paid? Show the full dossier here rather than making them
  // navigate, same content as /why-do-i-pick-bad-guys/premium.
  if (granted) return <ServerDossier report="badGuys" raw={data} />;

  return (
    <div className="max-w-3xl mx-auto py-12 px-6 animate-in fade-in duration-700">
      
      <div className="bg-white rounded-[32px] p-8 md:p-12 shadow-2xl border-t-8 border-rose-500 text-center relative overflow-hidden mb-12">
        <div className="absolute top-0 right-0 w-40 h-40 bg-rose-50 rounded-bl-full -z-0"></div>
        <div className="relative z-10">
          <p className="text-sm font-extrabold uppercase tracking-widest text-slate-400 mb-2">Your result</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8">{data.tier}</h2>
          <ReportLink />
          <ResultEmail subject={{ kind: "test", quiz: "why-do-i-pick-bad-guys", title: data.tier }} className="-mt-4 mb-8 text-slate-900" />
          
          <div className="bg-rose-50 border border-rose-100 rounded-2xl p-6 mb-8 text-left">
            <p className="text-sm font-extrabold text-rose-600 uppercase mb-1">Your strongest pattern</p>
            <h3 className="text-2xl font-extrabold text-slate-800 mb-3">{data.top1}</h3>
            <p className="text-slate-600 font-medium leading-relaxed">
              Of the ten patterns this test measures, this one scored highest in your answers. It is a pull, not a flaw, and it is never your fault when someone takes advantage of it. Knowing its name is what lets you slow down when it starts.
            </p>
          </div>

        </div>
      </div>

      <ReportOffer report="badGuys" raw={data} quizPath="/why-do-i-pick-bad-guys" />

      {/* Share is the only free distribution this site has: the card at
          /api/og previews the archetype, so a posted link is an ad. */}
      <div className="flex justify-center mt-8 mb-6">
        <ResultShare
          quiz="Why Do I Pick Bad Guys?"
          quizPath="/why-do-i-pick-bad-guys"
          title={data.tier}
          score={Math.round(((data.totalScore - 50) / 200) * 100)}
          scoreLabel="Pattern Index"
        />
      </div>
      <ProgramOffer quizPath="/why-do-i-pick-bad-guys" className="!px-0" />
    </div>
  );
}
