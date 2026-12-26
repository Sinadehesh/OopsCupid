"use client";

import ReportLink from "@/components/report/ReportLink";
import React, { useEffect } from "react";
import { Activity, Check, Loader2, Lock, Sparkles } from "lucide-react";
import RiskGauge from "@/components/report/charts/RiskGauge";
import CheckoutButton from "@/components/offers/CheckoutButton";
import ServerDossier from "./ServerDossier";
import { useTeaser } from "@/lib/report/useDossier";
import { usePremiumAccess } from "@/lib/usePremiumAccess";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";
import { trackPaywallView } from "@/lib/track";
import type { DossierTeaser } from "@/lib/report/dossier";
import type { ReportKey } from "@/lib/report/reportKeys";

/**
 * A result page's free summary, with the full report as the paid step.
 *
 * Free: the score, the verdict, her profile and every dimension's score.
 * Paid: the writing behind them. The list of what's inside is built from
 * the report itself (real counts, and the answers section only when her
 * answers were saved), so every line can be checked after buying. A buyer
 * sees the full report here straight away.
 */
export default function ReportTeaser({ report, raw, quizPath }: { report: ReportKey; raw: unknown; quizPath: string }) {
  const { state: access } = usePremiumAccess();
  const teaser = useTeaser(report, access === "denied" ? raw : null);

  if (access === "granted") return <ServerDossier report={report} raw={raw} />;

  if (access === "checking" || teaser.status === "loading") {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-9 h-9 text-slate-400 animate-spin" />
        <p className="text-slate-500 font-bold">Reading your answers…</p>
      </div>
    );
  }

  if (teaser.status !== "ready") {
    return (
      <div className="max-w-md mx-auto my-12 rounded-3xl bg-white border border-slate-200 p-8 text-center">
        <p className="font-black text-slate-900 mb-2">Your result didn&apos;t load</p>
        <p className="text-slate-600 font-medium">
          {teaser.status === "unreadable" ? "Retaking the quiz fixes this." : "Please refresh the page to try again."}
        </p>
      </div>
    );
  }

  return <Summary t={teaser.teaser} quizPath={quizPath} />;
}

function Summary({ t, quizPath }: { t: DossierTeaser; quizPath: string }) {
  const accent = t.band.accent;
  const c = t.contents;

  useEffect(() => {
    trackPaywallView(quizPath, t.band.label);
  }, [quizPath, t.band.label]);

  const inside = [
    c.evidence && "Your own answers, quoted back, including the ones that contradict each other",
    c.dimensions > 0 && `Each of your ${c.dimensions} dimensions explained: what drives it and the one thing to change`,
    c.deepDive > 0 && "Why this pattern exists, in plain language",
    c.scripts > 0 && `${c.scripts} word-for-word scripts for the conversations this raises`,
    c.planSteps > 0 && `A step-by-step plan (${c.planSteps} steps) for the next two weeks`,
    c.faq > 0 && `Answers to ${c.faq} questions people ask after reading`,
    "Every other report on the site, unlocked too",
  ].filter(Boolean) as string[];

  return (
    <div className="bg-[#FAFAF7] animate-in fade-in duration-500">
      <header className="relative overflow-hidden bg-[#0E1621] text-white rounded-b-[32px]">
        <div className="absolute inset-0 opacity-[0.18]" style={{ background: `radial-gradient(60% 80% at 50% 0%, ${accent}, transparent 70%)` }} />
        <div className="relative max-w-3xl mx-auto px-6 py-12 md:py-16 text-center">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-white/40 mb-4">{t.quiz} · Your result</p>
          <div className="flex justify-center mb-6">
            <RiskGauge value={t.score} accent={accent} label={t.scoreLabel} />
          </div>
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-black mb-6"
            style={{ backgroundColor: `${accent}22`, borderColor: `${accent}55`, color: accent }}
          >
            <Activity className="w-4 h-4" /> {t.band.label}
          </div>
          <ReportLink />
          <p className="max-w-2xl mx-auto text-white/75 text-base md:text-lg leading-relaxed font-medium">{t.band.verdict}</p>
          {t.archetype && (
            <div className="mt-8 max-w-2xl mx-auto rounded-3xl bg-white/[0.06] border border-white/10 p-6 text-left">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-2 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" /> {t.archetypeLabel ?? "Your profile"}
              </p>
              <p className="text-xl md:text-2xl font-black mb-2" style={{ color: accent }}>{t.archetype}</p>
              {t.archetypeBlurb && <p className="text-white/70 leading-relaxed font-medium">{t.archetypeBlurb}</p>}
            </div>
          )}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10 space-y-8">
        <section className="rounded-3xl bg-white border border-slate-200 p-6 md:p-8">
          <h2 className="text-xl font-black text-slate-900 mb-5">Your scores, dimension by dimension</h2>
          <div className="space-y-4">
            {[...t.subscales].sort((a, b) => b.value - a.value).map((s) => (
              <div key={s.key}>
                <div className="flex justify-between items-end mb-1.5">
                  <span className="font-extrabold text-slate-800 text-sm md:text-base">{s.label}</span>
                  <span className="font-bold text-slate-500 text-sm">{s.value}/100</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${s.value}%`, backgroundColor: accent }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="unlock-offer" className="rounded-3xl border-2 bg-white p-6 md:p-8" style={{ borderColor: accent }}>
          <div className="flex items-center gap-2 mb-2">
            <Lock className="w-5 h-5" style={{ color: accent }} />
            <p className="text-xs font-black uppercase tracking-[0.2em]" style={{ color: accent }}>The full report</p>
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">What your scores mean, and what to do</h2>
          <p className="text-slate-600 font-medium mb-5">The numbers above are yours to keep. The full report is the writing behind them:</p>
          <ol className="space-y-2.5 mb-7">
            {inside.map((item, i) => (
              <li key={item} className="flex gap-3">
                <span className="w-6 h-6 rounded-full text-white text-xs font-black flex items-center justify-center shrink-0" style={{ backgroundColor: accent }}>{i + 1}</span>
                <span className="text-slate-700 font-medium leading-snug">{item}</span>
              </li>
            ))}
          </ol>
          <CheckoutButton reportAction
            sku="premium-report"
            returnTo={`${quizPath}/premium`}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#EC8A66] hover:bg-[#E07850] text-white font-extrabold text-lg py-4 rounded-2xl shadow-md disabled:opacity-70"
          >
            Unlock the full report · {STRIPE_PRODUCTS["premium-report"].displayPrice}
          </CheckoutButton>
          <p className="text-xs font-bold text-slate-500 mt-3 text-center flex items-center justify-center gap-1.5">
            <Check className="w-3.5 h-3.5" /> One payment, no subscription · 7-day money-back guarantee
          </p>
        </section>
      </main>
    </div>
  );
}
