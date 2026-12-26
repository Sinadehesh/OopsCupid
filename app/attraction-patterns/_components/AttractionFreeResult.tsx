"use client";

import ReportLink from "@/components/report/ReportLink";
import React, { useState } from "react";
import { Lock, FileText, ShieldCheck, AlertTriangle, Heart, Brain, Zap, CheckCircle2, Eye, ChevronRight } from "lucide-react";
import Link from "next/link";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";
import { FIRST_DATE_KIT_META } from "@/lib/kits/meta";
import CheckoutButton from "@/components/offers/CheckoutButton";

// onUnlock is kept for the caller's signature; payment now goes through CheckoutButton.
export default function AttractionFreeResult({ profile, isGenerating = false }: { profile: any, onUnlock?: () => void, isGenerating?: boolean }) {
  // The add-on is opt-in: never pre-ticked (EU/UK consumer law).
  const [bumpAccepted, setBumpAccepted] = useState(false);

  // Fallback for demo purposes
  const topTrait = profile?.archetype || "The Empathic Rescuer";
  
  return (
    <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden font-sans bg-[#020617] selection:bg-rose-500/30">
      
      {/* ========================================= */}
      {/* PART 1: THE REVEAL & THE PAIN (DARK)      */}
      {/* ========================================= */}
      <div className="relative pt-12 pb-16 md:pt-20 md:pb-24 px-4 md:px-8 max-w-5xl mx-auto z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[400px] bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none -z-10"></div>

        {/* The Hook */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 text-indigo-300 rounded-full text-[10px] md:text-xs font-black uppercase tracking-[0.15em] mb-6 border border-indigo-500/20 backdrop-blur-md">
            <Brain className="w-3.5 h-3.5" /> Your Mind Has Been Mapped
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 leading-[1.1] tracking-tight text-white drop-shadow-lg">
            Who You Secretly Attract: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-purple-400 to-indigo-400 drop-shadow-[0_0_20px_rgba(244,63,94,0.2)]">
              "{topTrait}"
            </span>
          </h2>
          <ReportLink withKit={bumpAccepted} />
          <p className="text-lg md:text-xl font-medium leading-relaxed text-slate-300 max-w-2xl mx-auto px-2">
            You don't pick toxic men by accident. Your brain is playing a trick on you. It makes you feel like <span className="text-white font-bold">nice guys are boring</span>, and <span className="text-rose-400 font-bold">bad guys are true love</span>.
          </p>
        </div>

        {/* The Problem (Validating her pain) */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 md:p-10 shadow-2xl relative overflow-hidden animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-150">
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-600/15 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6 relative z-10">
            <div className="p-3.5 bg-rose-500/10 rounded-xl border border-rose-500/20 shadow-inner shrink-0">
              <AlertTriangle className="w-8 h-8 text-rose-400 animate-pulse" />
            </div>
            <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-tight text-white">
              Right now, your big heart is <span className="text-rose-400">a magnet for liars.</span>
            </h3>
          </div>
          
          <div className="space-y-4 text-slate-300 font-medium text-base md:text-lg leading-relaxed relative z-10">
            <p>
              Normal dating advice tells you to <em className="text-slate-100">"just look for red flags."</em> <strong className="text-rose-400">But you can't.</strong> 
            </p>
            <p>
              Our test shows you have a hidden blind spot. You give too much, and you forgive too easily. Toxic men look for this exact blind spot. To them, your kindness looks like a glowing neon sign.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* PART 2: THE SOLUTION & OFFER (LIGHT)      */}
      {/* ========================================= */}
      <div className="bg-slate-50 w-full rounded-t-[2.5rem] md:rounded-t-[4rem] px-4 md:px-8 pt-12 md:pt-20 pb-24 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] relative">
        <div className="max-w-5xl mx-auto">
          
          {/* The Pitch */}
          <div className="text-center mb-10 md:mb-14">
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
              Unlock Your <span className="text-indigo-600">"Safe Love"</span> Master-File
            </h3>
            <p className="text-base md:text-lg text-slate-600 font-medium max-w-2xl mx-auto px-4">
              Stop guessing. Get the exact tools to make toxic men run away, and make safe men feel exciting.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* WHAT'S INCLUDED */}
            <div className="lg:col-span-7 space-y-3 md:space-y-4 order-2 lg:order-1">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 ml-2">What you get right now:</h4>
              
              {[
                { icon: FileText, title: "The \"Why Me?\" Report", desc: "See exactly why your past relationships failed. No more guessing what went wrong." },
                { icon: Eye, title: "The Toxic Target Profile", desc: "Learn exactly which types of bad guys are hunting you on dating apps right now." },
                { icon: Heart, title: "The Brain Rewire Guide", desc: "Learn how to fix your brain so you stop feeling 'bored' by good, safe men." },
                { icon: Zap, title: "The 5 \"Trap\" Text Messages", desc: "Send these exact text messages to force bad guys to show their true colors before Date 1." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 md:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300">
                  <div className="shrink-0 w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h5 className="font-black text-slate-900 text-base md:text-lg leading-tight mb-1">{item.title}</h5>
                    <p className="text-slate-500 font-medium text-sm leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CHECKOUT CARD */}
            <div className="lg:col-span-5 order-1 lg:order-2 lg:sticky lg:top-8">
              <div className="bg-white rounded-[2rem] border-2 border-indigo-600 p-6 md:p-8 shadow-2xl shadow-indigo-600/10 relative">
                
                <div className="text-center mb-6 mt-2">
                  <div className="flex items-baseline justify-center gap-1.5">
                    <span className="text-6xl font-black text-indigo-600 tracking-tighter">{STRIPE_PRODUCTS["premium-report"].displayPrice}</span>
                  </div>
                </div>

                {/* The Order Bump (High Conversion Focus) */}
                <button 
                  type="button"
                  onClick={() => setBumpAccepted(!bumpAccepted)}
                  className={`w-full text-left flex gap-3.5 items-start p-4 rounded-xl border-2 transition-all duration-200 mb-6 focus:outline-none focus:ring-4 focus:ring-amber-500/20 active:scale-[0.98] ${
                    bumpAccepted ? 'bg-amber-50 border-amber-400 shadow-sm' : 'bg-slate-50 border-slate-200 hover:border-amber-300'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-md flex items-center justify-center border-2 shrink-0 mt-0.5 transition-colors ${
                    bumpAccepted ? 'bg-amber-500 border-amber-500 text-white' : 'bg-white border-slate-300'
                  }`}>
                    {bumpAccepted && <CheckCircle2 className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900 mb-0.5">
                      <span className="text-amber-600">Yes, add</span> {FIRST_DATE_KIT_META.title} (+{STRIPE_PRODUCTS["first-date-kit"].displayPrice})
                    </p>
                    <p className="text-xs font-medium text-slate-600 leading-snug">
                      {FIRST_DATE_KIT_META.pitch}
                    </p>
                  </div>
                </button>

                {/* Main CTA */}
                <CheckoutButton reportAction
                  sku={bumpAccepted ? "report-first-date" : "premium-report"}
                  returnTo="/attraction-patterns/premium"
                  className="w-full h-16 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-xl font-black text-xl transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed"
                >
                  Unlock My Master-File · {STRIPE_PRODUCTS[bumpAccepted ? "report-first-date" : "premium-report"].displayPrice}
                </CheckoutButton>

                {/* Refund policy */}
                <div className="mt-6 flex items-start gap-3 bg-emerald-50 p-3.5 rounded-xl border border-emerald-100">
                  <ShieldCheck className="w-8 h-8 text-emerald-500 shrink-0" />
                  <p className="text-xs font-bold text-slate-600 leading-snug">
                    <span className="text-emerald-800 font-black">7-day money-back guarantee.</span> Email us within 7 days of purchase for a full refund. No questions asked.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Value Ladder Continuity / Downsell */}
          <div className="mt-16 text-center border-t border-slate-200 pt-10">
            <p className="text-sm font-bold text-slate-500 mb-3">Want to test a guy you are currently talking to instead?</p>
            <Link href="/is-he-manipulative" className="inline-flex items-center justify-center gap-2 text-slate-700 font-bold bg-white border border-slate-200 shadow-sm px-6 py-3 rounded-full hover:bg-slate-50 hover:text-indigo-600 transition-colors active:scale-95 text-sm">
              Take the "Is He Manipulative" Quiz <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
