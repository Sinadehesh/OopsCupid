"use client";
import ReportLink from "@/components/report/ReportLink";
import React, { useState } from "react";
import ServerDossier from "@/components/report/premium/ServerDossier";
import { Lock, Download, Share2, ArrowRight, ShieldCheck } from "lucide-react";
import { usePremiumAccess } from "@/lib/usePremiumAccess";
import CheckoutButton from "@/components/offers/CheckoutButton";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";
import ResultShare from "@/components/share/ResultShare";
import ProgramOffer from "@/components/program/ProgramOffer";
import { ResultEmail } from "@/components/email/EmailPopup";

export default function FreeResult({ data }: { data: any }) {
  const { granted } = usePremiumAccess();

  const handleShare = async () => {
    const text = `I just took the 'Are My Friends Bad For Me?' diagnostic. My friendship circle was rated: ${data.tier}. Take the test here:`;
    const url = "https://www.oopscupid.com/are-my-friends-bad-for-me";
    if (navigator.share) {
      try { await navigator.share({ title: "My Friendship Diagnosis", text, url }); } 
      catch (err) { console.log(err); }
    } else {
      navigator.clipboard.writeText(`${text} ${url}`);
      alert("Link copied to clipboard!");
    }
  };

  // Already paid? Show the full audit here, same content as /premium.
  if (granted) return <ServerDossier report="friendsBad" raw={data} />;

  return (
    <div className="max-w-3xl mx-auto py-12 px-6 animate-in fade-in duration-700">
      <div className="bg-white rounded-[32px] p-8 md:p-12 shadow-2xl border-t-8 border-[#10b981] text-center relative overflow-hidden mb-12">
        <div className="absolute top-0 right-0 w-40 h-40 bg-[#10b981]/10 rounded-bl-full -z-0"></div>
        <div className="relative z-10">
          <p className="text-sm font-extrabold uppercase tracking-widest text-slate-400 mb-2">Your Diagnostic Tier</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8">{data.tier}</h2>
          <ReportLink />
          <ResultEmail subject={{ kind: "test", quiz: "are-my-friends-bad-for-me", title: data.tier }} className="-mt-4 mb-8 text-slate-900" />
          
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 mb-8 text-left">
            <p className="text-sm font-extrabold text-[#10b981] uppercase mb-2 flex items-center gap-2">
               <ShieldCheck className="w-4 h-4"/> The Brutal Truth
            </p>
            <h3 className="text-2xl font-extrabold text-slate-800 mb-3">Your Highest Pain Point: {data.top1}</h3>
            <p className="text-slate-600 font-medium leading-relaxed">
              You are not imagining it. Some of your friendships survive purely on your effort, your guilt, and your emotional availability. 
            </p>
          </div>

          <div className="bg-slate-800 text-white rounded-2xl p-6 flex items-center justify-between gap-4 text-left shadow-lg border border-slate-700">
            <div>
              <Lock className="w-6 h-6 text-[#10b981] mb-2" />
              <p className="font-bold text-sm text-slate-300">Your full report shows exactly which type of fake-friend pattern you attract and the safest way to pull back without starting drama.</p>
            </div>
          </div>
        </div>
      </div>

      {/* HORMOZI GRAND SLAM OFFER */}
      <div className="bg-[#0f172a] rounded-[32px] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden border border-[#10b981]/30">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#10b981]/20 rounded-full blur-3xl -z-0 pointer-events-none"></div>
        <div className="relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-widest mb-6 bg-[#10b981]/20 text-[#10b981] uppercase border border-[#10b981]/30">
            <Lock className="w-4 h-4" /> Premium Action Plan
          </div>
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4 text-white">Stop Being Used. Get The Full Report.</h3>
          <p className="text-slate-300 text-lg mb-8 font-medium max-w-lg mx-auto">
            Unlock your full 10-point toxic friendship breakdown. We will give you the exact copy-paste text scripts to set boundaries and take your power back today.
          </p>
          
          <CheckoutButton reportAction sku="premium-report" returnTo="/are-my-friends-bad-for-me/premium" className="w-full bg-[#10b981] text-white font-extrabold text-xl py-5 rounded-2xl shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:bg-[#059669] hover:scale-105 transition-all inline-flex items-center justify-center gap-2 disabled:opacity-70">Unlock the full report · {STRIPE_PRODUCTS["premium-report"].displayPrice}</CheckoutButton>
        </div>
      </div>

    {/* Free distribution: the /api/og card previews the verdict,
        so a posted link advertises the quiz by itself. */}
    <div className="flex justify-center mb-6">
      <ResultShare
        quiz="Are My Friends Bad For Me?"
        quizPath="/are-my-friends-bad-for-me"
        title={data.tier}
        score={Math.round(((data.totalScore - 55) / 220) * 100)}
        scoreLabel="Circle Cost Index"
      />
    </div>


      <div className="flex justify-end gap-3 mb-6">
        <button onClick={handleShare} className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-200 transition-colors">
          <Share2 className="w-4 h-4" /> Share
        </button>
        <button onClick={() => window.print()} className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-200 transition-colors">
          <Download className="w-4 h-4" /> Save PDF
        </button>
      </div>
      <ProgramOffer quizPath="/are-my-friends-bad-for-me" className="!px-0" />
    </div>
  );
}
