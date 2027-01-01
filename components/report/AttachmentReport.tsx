"use client";

import ReportLink from "@/components/report/ReportLink";
import React, { useEffect, useState } from "react";
import PaidTaste from "@/components/report/paid/PaidTaste";
import { PsychologicalProfile } from "@/lib/psychometrics/classification";
import AttachmentQuadrant, { DomainPoint } from "./AttachmentQuadrant";
import { ScoreBar } from "./ScoreBars";
import { Activity, Lock } from "lucide-react";
import PremiumCheckout from "./PremiumCheckout";
import { attachmentProgramme } from "@/components/offers/BundleOption";

interface AttachmentReportProps {
  profile: PsychologicalProfile;
  demographics: any;
  rawAnswers?: any;
  email?: string;
}

export default function AttachmentReport({ profile, demographics, rawAnswers, email }: AttachmentReportProps) {
  const [isRouting, setIsRouting] = useState(false);

  const relationshipStatus = demographics?.isSingle ? "Single" : "In a relationship";
  const generalProfile = profile?.attachment?.general || { classification: "Unknown", anxietyScore: 0, avoidanceScore: 0 };
  const quadrantDomains: DomainPoint[] = Object.entries(profile?.attachment || {}).map(([key, data]: [string, any]) => {
    const nameMap: Record<string, string> = { general: "General", romantic: "Romantic", mother: "Mother", father: "Father", work: "Work" };
    return { name: nameMap[key] || "Other", anxiety: data?.anxietyScore || 0, avoidance: data?.avoidanceScore || 0 };
  });

  // Saved as soon as the result shows (not only on the unlock click), so a
  // buyer who pays later or from another tab still has her report. Her
  // email is not kept on the device.
  useEffect(() => {
    try {
      localStorage.setItem("oc_saved_profile", JSON.stringify({ profile, demographics, rawAnswers }));
    } catch {
      // Storage blocked: the unlock click tries again.
    }
  }, [profile, demographics, rawAnswers]);

  const handleRouteToPremium = async () => {
    setIsRouting(true);
    try {
      localStorage.setItem("oc_saved_profile", JSON.stringify({ profile, demographics, rawAnswers }));
    } catch {
      // Storage blocked: the premium page will ask her to retake.
    }

    // NEW: Tell the database they clicked Unlock!
    if (email) {
      try {
        await fetch('/api/leads/unlock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
      } catch (err) {
        console.error("Failed to track unlock click", err);
      }
    }

    // No navigation here: this runs just before Stripe, and Stripe brings
    // her back to premiumPath. "Open my full report" navigates by itself.
  };

  return (
    <div className={`w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-[#fff1d0] py-12 md:py-20 border-t border-[#d6d2d2]`}>
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Free Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch mb-12">
          <div className={`rounded-2xl p-8 md:p-12 flex flex-col justify-center bg-white border border-[#d6d2d2] shadow-sm`}>
            <h4 className="text-sm font-black uppercase tracking-widest text-[#086788]/50 mb-3">Your Free Result</h4>
            <h2 className={`text-5xl md:text-6xl font-black mb-6 leading-tight tracking-tight text-[#086788]`}>{generalProfile.classification}</h2>
          <ReportLink />
            <p className={`text-xl font-medium leading-relaxed text-[#086788]/80`}>Based on your answers, this is your primary attachment style. This is the label for how you naturally respond to closeness, stress, and connection.</p>
          </div>
          <div className="flex flex-col w-full h-full justify-center min-h-[400px] bg-white rounded-2xl border border-[#d6d2d2] p-4 md:p-8 shadow-sm">
            <AttachmentQuadrant domains={quadrantDomains} />
          </div>
        </div>

        {/* One section of the paid breakdown, free, before the offer. */}
        <PaidTaste kind="attachment" saved={{ oc_saved_profile: { profile, demographics, rawAnswers } }} className="mb-12" />

        <div className={`rounded-2xl p-8 md:p-12 mb-12 bg-white border border-[#d6d2d2] shadow-sm max-w-4xl mx-auto text-center`}>
           <h3 className={`text-3xl md:text-4xl font-black mb-6 text-[#086788]`}>This is only the surface.</h3>
           <p className={`text-lg md:text-xl mb-8 font-medium text-[#086788]/80 leading-relaxed`}>
             A label alone won&apos;t tell you why love feels hard, why you pull away or chase, or what to do about it.<br/><br/>
             The full breakdown takes your answers area by area and turns them into a plan.
           </p>
           
           <div className="bg-[#fff1d0]/50 border border-[#d6d2d2] rounded-xl p-6 md:p-8 text-left max-w-2xl mx-auto relative overflow-hidden">
             <div className="absolute top-0 right-0 bg-[#d6d2d2]/50 text-[#086788] text-xs font-black px-3 py-1 uppercase tracking-widest rounded-bl-lg flex items-center gap-1"><Lock className="w-3 h-3" /> Locked</div>
             <h4 className="text-xl font-black text-[#086788] mb-4">Inside the full breakdown:</h4>
             <ul className="space-y-3 font-medium text-[#086788]/90 text-lg">
               <li className="flex items-start gap-3"><span className="text-[#d6d2d2]">🔒</span> Your style in each of five areas (romantic, close relationships, mother, father, work) and what it looks like there.</li>
               <li className="flex items-start gap-3"><span className="text-[#d6d2d2]">🔒</span> Where the pattern often starts, in your mother and father sections.</li>
               <li className="flex items-start gap-3"><span className="text-[#d6d2d2]">🔒</span> What your five results say together.</li>
               <li className="flex items-start gap-3"><span className="text-[#d6d2d2]">🔒</span> Three steps for each area: today, this week, this month.</li>
               <li className="flex items-start gap-3"><span className="text-[#d6d2d2]">🔒</span> A 7-day plan, a decoder for six moments that set your pattern off, and five word-for-word scripts.</li>
               <li className="flex items-start gap-3"><span className="text-[#d6d2d2]">🔒</span> Your self-esteem, how you handle strong feelings, and your love style.</li>
               <li className="flex items-start gap-3"><span className="text-[#d6d2d2]">🔒</span> Your own answers, quoted back.</li>
             </ul>
           </div>
           
           <p className={`text-lg mt-8 font-bold text-[#086788]`}>If you want real clarity, not just a label, unlock your full report below.</p>
        </div>

        <PremiumCheckout
          onUnlock={handleRouteToPremium}
          premiumPath="/attachment-style-quiz/premium"
          email={email}
          bundleProgramme={attachmentProgramme(generalProfile.classification)}
          isGenerating={isRouting}
          archetype={generalProfile.classification}
          relationshipStatus={relationshipStatus}
          headline="You've seen your style."
          headlineAccent="Here's what to do about it."
          pitch="The free result names your style. The full breakdown reads it in five areas of your life, shows what they say together, and gives you a plan, a decoder and scripts for your romantic style."
          inclusions={[
            {
              title: "Five areas, each read on its own",
              body: "Your attachment doesn't behave the same way everywhere. Romantic, close relationships, work, your mother and your father are each scored and written up for the style you have there.",
            },
            {
              title: "Mother and father: where it often starts",
              body: "What your answers about each parent show, and what research links that pattern with, so you can see how it might carry into your relationships now.",
            },
            {
              title: "A plan you can start today",
              body: "Three steps for each area, a 7-day plan, a decoder for the moments that set your pattern off, and five word-for-word scripts, each with a firmer version.",
            },
          ]}
        />

        {/* After the report offer, not before it: two offers side by side split the decision. */}
        {/* Earned Security is written for the anxious alarm, which drives
            both the anxious and the fearful styles. */}
        {/anxious|fearful/i.test(generalProfile.classification) && (
          <div className="rounded-2xl p-8 md:p-10 mt-12 bg-white border border-[#d6d2d2] shadow-sm max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h4 className="text-sm font-black uppercase tracking-widest text-[#086788]/50 mb-3">Recommended For You</h4>
              <h3 className="text-2xl md:text-3xl font-black text-[#086788] mb-3">Steady, Not Starving</h3>
              <p className="text-lg font-medium text-[#086788]/80 mb-6">A four-week programme for quieting the anxious alarm: short daily sessions, everything you write saved, and a written review of each week. Week 1 is free.</p>
              <a
                href="/workbook/earned-security/week-1/day-1"
                className="inline-block bg-[#086788] hover:bg-[#06aed5] text-white font-black text-lg px-8 py-4 rounded-xl transition-all shadow-md hover:-translate-y-1"
              >
                Start week 1, free →
              </a>
            </div>
            <div className="w-32 h-32 md:w-40 md:h-40 flex-shrink-0 bg-[#fff1d0] rounded-2xl flex items-center justify-center border border-[#f0c808]/40">
              <span className="text-6xl">📓</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
