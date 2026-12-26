"use client";
import ReportLink from "@/components/report/ReportLink";
import React, { useEffect } from "react";
import { AlertTriangle, Coins, MessageCircle, Users } from "lucide-react";
import PremiumCheckout from "@/components/report/PremiumCheckout";
import SafetyNote from "@/components/report/SafetyNote";
import PaidTaste from "@/components/report/paid/PaidTaste";
import { AREAS, AREA_BLURB, AREA_LABEL, scoreManipulation, type Area, type Band } from "@/lib/psychometrics/manipulation/areas";
import { trackPaywallView } from "@/lib/track";
import { ResultEmail } from "@/components/email/EmailPopup";

/**
 * The free result: her real scores in the four areas the quiz measures,
 * an honest reading of them, and the safety numbers whenever her answers
 * touch her safety (free, never behind the paywall). The old version
 * showed every visitor the same "Elevated" verdict and told them his
 * behaviour matched coercive control, whatever they had answered.
 */

const BAND_TEXT: Record<Band, { label: string; colour: string; text: string }> = {
  few: { label: "Few of these behaviours", colour: "#0d9488", text: "You described few of the controlling behaviours this quiz asks about. Something still made you take it, and that's worth listening to." },
  some: { label: "Some of these behaviours", colour: "#6366f1", text: "You described some controlling behaviours, but not most, or not often. Each moment can be easy to explain away; what matters is whether they're becoming more frequent." },
  many: { label: "Many of these behaviours", colour: "#d97706", text: "You described many controlling behaviours, more than occasionally. When several happen together and keep happening, researchers call it coercive control." },
  most: { label: "Most of these behaviours", colour: "#e11d48", text: "You described most of the controlling behaviours this quiz asks about, often. That is a lot to live with, and none of it is your fault." },
};

const ICON: Record<Area, React.ReactNode> = {
  threats: <AlertTriangle className="w-5 h-5" />,
  putdowns: <MessageCircle className="w-5 h-5" />,
  isolation: <Users className="w-5 h-5" />,
  money: <Coins className="w-5 h-5" />,
};

export default function ManipulationFreeResult({ rawAnswers, onUnlock, isGenerating }: { rawAnswers: Record<string, number>; onUnlock: () => void; isGenerating: boolean }) {
  const s = scoreManipulation(rawAnswers);
  const band = s ? BAND_TEXT[s.band] : null;

  useEffect(() => {
    if (band) trackPaywallView("/is-he-manipulative", band.label);
  }, [band]);

  if (!s || !band) return null;

  return (
    <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-[#f8fafc] py-12 md:py-20 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 space-y-10">
        {s.safety.length > 0 && (
          <SafetyNote intro="Some of your answers describe threats, fear for your safety, or being kept from basics like money, food, sleep or medical care. That is serious and it isn't your fault. You can talk it through with an advocate for free, without deciding anything." />
        )}

        <div className="text-center">
          <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4">Your result</h4>
          <p className="text-6xl font-black text-slate-900 mb-2">{s.overall}<span className="text-2xl text-slate-400">/100</span></p>
          <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight tracking-tight" style={{ color: band.colour }}>{band.label}</h2>
          {s.safety.length === 0 && <ReportLink />}
          <p className="text-lg md:text-xl font-medium leading-relaxed text-slate-600 max-w-3xl mx-auto">{band.text}</p>
          <ResultEmail subject={{ kind: "test", quiz: "is-he-manipulative", title: band.label }} className="mt-6 text-slate-900" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {AREAS.map((a) => (
            <div key={a} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between gap-3 mb-2">
                <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2"><span style={{ color: band.colour }}>{ICON[a]}</span> {AREA_LABEL[a]}</h3>
                <span className="text-sm font-black text-slate-500 bg-slate-100 px-3 py-1 rounded-full whitespace-nowrap">{s.areas[a]}/100</span>
              </div>
              <p className="text-slate-400 text-xs font-medium mb-4 leading-snug">{AREA_BLURB[a]}</p>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${s.areas[a]}%`, backgroundColor: band.colour }} />
              </div>
            </div>
          ))}
        </div>

        <PaidTaste kind="manipulation" saved={{ manipulation_result: { rawAnswers } }} />

        <div className="bg-white rounded-[2rem] p-6 md:p-12 shadow-xl border border-slate-200">
          <PremiumCheckout
            onUnlock={onUnlock}
            isGenerating={isGenerating}
            archetype={band.label}
            relationshipStatus="In a relationship"
            premiumPath="/is-he-manipulative/premium"
            headline="You've seen your scores."
            headlineAccent="Here's what to do with them."
            pitch="The full breakdown quotes your own strongest answers in each area, says what each pattern does and what helps, and gives you a 7-day plan, safety first if your answers call for it."
            inclusions={[
              {
                title: "Your answers, area by area",
                body: "Each of the four areas explained at your level, with your own strongest answers quoted. A low score is reported as low.",
              },
              {
                title: "A 7-day plan and five scripts",
                body: "One step a day, matched to your result, plus word-for-word lines (each with a firmer version) for the moments you'll face.",
              },
              {
                title: "A decoder, and whether he can change",
                body: "What six common phrases do, and the signs that a partner is really changing versus only promising to.",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
