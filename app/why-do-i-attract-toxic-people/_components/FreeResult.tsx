"use client";
import ReportLink from "@/components/report/ReportLink";
import React from "react";
import { Lock, Database, EyeOff, UserX, FlaskConical, ShieldCheck, ArrowRight, AlertOctagon } from "lucide-react";
import PremiumCheckout from "@/components/report/PremiumCheckout";
import ResultShare from "@/components/share/ResultShare";
import ProgramOffer from "@/components/program/ProgramOffer";
import { ResultEmail } from "@/components/email/EmailPopup";

export default function FreeResult({ data, onUnlock, isGenerating }: { data: any, onUnlock: any, isGenerating: boolean }) {
  const topTrait = data?.top1 || "The Hyper-Empathetic Rescuer";

  return (
    <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-[#f8fafc] py-12 md:py-20 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        
        <div className="text-center mb-12">
          <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4">Diagnostic Result</h4>
          <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tight text-slate-900">
            You are "<span className="text-rose-600">{topTrait}</span>"
          </h2>
          <ReportLink />
          <p className="text-xl font-medium leading-relaxed text-slate-600 max-w-3xl mx-auto">
            Based on your 24 data points, we have mapped your primary attraction archetype. You possess a rare, high-tier level of empathy. You naturally see the potential in people, you give without keeping score, and you have an incredible capacity to love through difficult times.
          </p>
          <ResultEmail subject={{ kind: "test", quiz: "why-do-i-attract-toxic-people", title: topTrait }} className="mt-6 text-slate-900" />
        </div>

        <div className="bg-[#0f172a] text-white rounded-[2rem] p-8 md:p-12 shadow-2xl mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500 opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <AlertOctagon className="w-10 h-10 text-rose-500" />
            <h3 className="text-2xl md:text-3xl font-black">But right now, your superpower is being weaponized.</h3>
          </div>
          
          <div className="space-y-6 text-slate-300 font-medium text-lg leading-relaxed relative z-10">
            <p>
              For years, traditional therapy and generic dating advice have told you to <em className="text-rose-300">"just set better boundaries"</em> or <em className="text-rose-300">"stop ignoring red flags."</em> They made you feel like your broken heart was your own fault.
            </p>
            <p className="text-white font-bold text-xl border-l-4 border-rose-500 pl-4 py-2 bg-white/5 rounded-r-xl">
              They were completely wrong.
            </p>
            <p>
              Our data shows that you do not lack boundaries. You have a highly specific, subconscious <strong>Psychological Blind Spot</strong>. You are unknowingly broadcasting a "frequency" that healthy men don't even notice, but to manipulators, narcissists, and toxic individuals, it looks like a glowing neon target.
            </p>
            <p className="text-rose-400 font-bold">
              They aren't accidentally finding you. They are actively hunting your archetype.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-slate-200 mb-12">
          <div className="text-center mb-10">
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">To break the cycle, you must close the backdoor.</h3>
            <p className="text-lg text-slate-600 font-medium">
              A label alone will not protect you on your next date. Unlock your private <strong>Toxic-Loop Intercept Master-File</strong> to see the exact playbook predators are using against you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-rose-200 transition-colors group">
              <Database className="w-8 h-8 text-rose-500 mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-slate-400" /> Attraction Matrix
              </h4>
              <p className="text-slate-600 text-sm font-medium">See the hard data on exactly why your past relationships failed, scoring your vulnerabilities across 10 psychological zones to remove the mystery.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-rose-200 transition-colors group">
              <EyeOff className="w-8 h-8 text-rose-500 mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-slate-400" /> Perimeter Breach Analysis
              </h4>
              <p className="text-slate-600 text-sm font-medium">A brutal breakdown of the exact scenarios where you cannot see danger, and the micro-behaviors manipulators use to slip past your defenses.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-rose-200 transition-colors group">
              <UserX className="w-8 h-8 text-rose-500 mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-slate-400" /> Dark Triad Target Report
              </h4>
              <p className="text-slate-600 text-sm font-medium">Identify the specific cluster of mental disorders (e.g., Covert Narcissism) you magnetically attract, so you know exactly what they look and sound like.</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-rose-200 transition-colors group">
              <FlaskConical className="w-8 h-8 text-rose-500 mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-slate-400" /> 3-Step "Mask-Slip" Protocol
              </h4>
              <p className="text-slate-600 text-sm font-medium">A practical, low-key testing framework to run on any man before you get attached, forcing him to drop his "perfect guy" act.</p>
            </div>
          </div>

          <div className="bg-emerald-50 border-2 border-dashed border-emerald-300 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start gap-6 mb-10 text-center md:text-left">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-8 h-8 text-emerald-600" />
            </div>
            <div>
              <h4 className="text-xl font-black text-emerald-900 mb-2">7-Day Money-Back Guarantee</h4>
              <p className="text-emerald-800/80 font-medium text-sm leading-relaxed">
                Email us within 7 days of purchase and we will refund you in full. No questions asked.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-10">
            <PremiumCheckout
              premiumPath="/why-do-i-attract-toxic-people/premium"
              onUnlock={onUnlock}
              isGenerating={isGenerating}
              archetype={topTrait}
              relationshipStatus="Single"
              headline="You've seen which trait scored highest."
              headlineAccent="Here is what to do about it."
              pitch="The free result names your top vulnerability. The full report scores all ten, explains the mechanism behind each one, and gives you a counter-move for the two that are actually driving your results."
              inclusions={[
                {
                  title: "All ten vulnerabilities, scored and explained",
                  body: "Each one gets its own writing at your score level, plus the mechanism behind it and one concrete counter-move. Two people in the same tier get different reports, because the writing is keyed to the dimension rather than the band.",
                },
                {
                  title: "Your data as charts",
                  body: "A risk gauge, a radar of your profile shape and ranked intensity bars, so you can see whether this is one spike carrying everything or a pattern spread across your whole style.",
                },
                {
                  title: "Scripts and a 14-day plan",
                  body: "Four word-for-word scripts for the situations this pattern produces, and four dated steps. Every step is a change to what you do, not a conversation you have to win.",
                },
              ]}
            />

            {/* Free distribution: the /api/og card previews the verdict,
                so a posted link advertises the quiz by itself. */}
            <div className="flex justify-center my-6">
              <ResultShare
                quiz="Why Do I Attract Toxic People?"
                quizPath="/why-do-i-attract-toxic-people"
                title={data.tier}
                score={Math.round(((data.totalScore - 50) / 200) * 100)}
                scoreLabel="Pattern Index"
              />
            </div>
            {/* A line here promised a "Narcissist Disarmament Playbook"
                upsell on the next page. No such product exists. */}
            <ProgramOffer quizPath="/why-do-i-attract-toxic-people" className="!px-0 !pb-0" />
          </div>

        </div>
      </div>
    </div>
  );
}
