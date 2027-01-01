"use client";
import ReportLink from "@/components/report/ReportLink";
import React from "react";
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
          <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4">Your result: {data.tier}</h4>
          <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tight text-slate-900">
            Your strongest pattern: <span className="text-rose-600">{topTrait}</span>
          </h2>
          <ReportLink />
          <p className="text-xl font-medium leading-relaxed text-slate-600 max-w-3xl mx-auto">
            Of the ten patterns this test measures, this one came out strongest in your 50 answers. It often goes with real strengths: seeing the good in people, and giving a lot. It&apos;s also where the wrong person can get further with you than they should.
          </p>
          <ResultEmail subject={{ kind: "test", quiz: "why-do-i-attract-toxic-people", title: topTrait }} className="mt-6 text-slate-900" />
        </div>

        <div className="bg-[#0f172a] text-white rounded-[2rem] p-8 md:p-12 shadow-2xl mb-12">
          <h3 className="text-2xl md:text-3xl font-black mb-6">It isn&apos;t your fault. It is worth knowing.</h3>
          <div className="space-y-5 text-slate-300 font-medium text-lg leading-relaxed">
            <p>
              &quot;Set better boundaries&quot; and &quot;look for the red flags&quot; are fair advice, but they don&apos;t help much if nobody shows you where yours slip.
            </p>
            <p>
              When someone uses your kindness against you, that is on them. What you can do is learn where you are easiest to reach, so you notice sooner and slow down.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-slate-200 mb-12">
          <div>
            <PremiumCheckout
              premiumPath="/why-do-i-attract-toxic-people/premium"
              onUnlock={onUnlock}
              isGenerating={isGenerating}
              archetype={topTrait}
              relationshipStatus="Single"
              headline="You've seen which trait scored highest."
              headlineAccent="Here is what to do about it."
              pitch="The free result names your strongest pattern. The full report scores all ten, says how each one works on you, and gives you something to do about it."
              inclusions={[
                {
                  title: "All ten patterns, scored and ranked",
                  body: "Nine are written up: how the pattern works, how someone can use it, and one counter-move. The tenth, your lowest, is your strongest defence. Your own answers are quoted back to you.",
                },
                {
                  title: "Three small tests for early dating",
                  body: "Three ordinary things to try in the first weeks that show you how he takes a small no, before you get attached.",
                },
                {
                  title: "Scripts and a 14-day plan",
                  body: "Four word-for-word scripts for the moments this pattern brings up, and a four-step plan for the next two weeks. Every step is something you do, not a conversation you have to win.",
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
