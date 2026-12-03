import "server-only";
import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Eye, Heart, LifeBuoy, MessageCircle, Search, ShieldCheck, Smartphone, Scale, ListChecks, Info } from "lucide-react";
import RiskGauge from "@/components/report/charts/RiskGauge";
import DayChecklist from "@/components/report/paid/DayChecklist";
import ProgramOffer from "@/components/program/ProgramOffer";
import SharePrintButtons from "@/components/ui/SharePrintButtons";
import {
  AREAS,
  AREA_LABEL,
  AREA_TEXT,
  BAND,
  DECODER,
  SCRIPTS,
  STAY,
  WALK,
  bandOf,
  planFor,
  strongAnswers,
  tierOf,
  type Area,
} from "@/lib/report/infidelity/breakdown";

/**
 * The paid cheating report, rendered on the server for buyers only
 * (app/actions/paidReport.tsx). Built from her scores and, when the quiz
 * saved them, her answers. It never says whether he is cheating.
 */

const AREA_ICON: Record<Area, React.ReactNode> = {
  Digital: <Smartphone className="w-5 h-5" />,
  Schedule: <Clock className="w-5 h-5" />,
  Emotion: <Heart className="w-5 h-5" />,
  Defensive: <MessageCircle className="w-5 h-5" />,
  Physical: <Eye className="w-5 h-5" />,
};

const TIER_COLOUR = { low: "#0d9488", mid: "#d97706", high: "#e11d48" } as const;

function Section({ icon, kicker, title, children }: { icon: React.ReactNode; kicker: string; title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 md:p-10">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-rose-500 mb-2 flex items-center gap-2">{icon} {kicker}</p>
      <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-6">{title}</h2>
      {children}
    </section>
  );
}

export interface InfidelityInput {
  score: number;
  scores: Partial<Record<Area, number>>;
  rawAnswers?: Record<string, number | string>;
  safetyFlag: boolean;
}

export default function InfidelityBreakdown({ data, children }: { data: InfidelityInput; children?: React.ReactNode }) {
  const band = bandOf(data.score);
  const b = BAND[band];
  const areas = AREAS.filter((a) => typeof data.scores[a] === "number").sort((x, y) => (data.scores[y] ?? 0) - (data.scores[x] ?? 0));
  const plan = planFor(band);
  const showSafety = data.safetyFlag || (data.scores.Defensive ?? 0) >= 65;

  return (
    <div className="bg-[#FAFAF7] min-h-screen pb-16">
      <header className="bg-[#0E1621] text-white rounded-b-[32px]">
        <div className="max-w-3xl mx-auto px-6 py-12 md:py-16 text-center">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-white/40 mb-5">Is he cheating? · Your breakdown</p>
          <div className="flex justify-center mb-6">
            <RiskGauge value={data.score} accent={b.colour} label="warning signs" />
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-5" style={{ color: b.colour }}>{b.label}</h1>
          <p className="max-w-2xl mx-auto text-white/75 text-base md:text-lg leading-relaxed font-medium">{b.lead}</p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-10 space-y-8">
        <section className="rounded-3xl bg-slate-900 text-white p-6 md:p-8">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-white/50 mb-3 flex items-center gap-2"><Info className="w-4 h-4" /> Read this first</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="font-black mb-1">What this is</p>
              <p className="text-white/75 font-medium leading-relaxed">A careful count of what you have seen, across five areas, with your own strongest answers in each.</p>
            </div>
            <div>
              <p className="font-black mb-1">What it isn&apos;t</p>
              <p className="text-white/75 font-medium leading-relaxed">Proof. Every sign here can also come from stress, low mood, money worries or a relationship drifting apart. Only he knows what is behind it.</p>
            </div>
          </div>
        </section>

        <Section icon={<Search className="w-4 h-4" />} kicker="Area by area" title="What you've seen">
          <div className="space-y-6">
            {areas.map((a) => {
              const score = data.scores[a] ?? 0;
              const tier = tierOf(score);
              const t = AREA_TEXT[a];
              const quotes = strongAnswers(data.rawAnswers, a);
              const colour = TIER_COLOUR[tier];
              return (
                <div key={a} className="rounded-2xl border border-slate-200 overflow-hidden">
                  <div className="p-5 md:p-6" style={{ backgroundColor: `${colour}0d` }}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="p-2 bg-white rounded-lg shadow-sm" style={{ color: colour }}>{AREA_ICON[a]}</span>
                      <h3 className="font-black text-slate-900 text-lg md:text-xl mr-auto">{AREA_LABEL[a]}</h3>
                      <span className="font-black text-sm" style={{ color: colour }}>{score}/100</span>
                    </div>
                    <div className="w-full h-2.5 bg-white rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${score}%`, backgroundColor: colour }} />
                    </div>
                  </div>
                  <div className="p-5 md:p-6 space-y-5">
                    <p className="text-slate-800 font-medium leading-relaxed text-[17px]">{t.means[tier]}</p>
                    {quotes.length > 0 && (
                      <div>
                        <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-2">Your strongest answers here</p>
                        <ul className="space-y-2">
                          {quotes.map((q) => (
                            <li key={q.text} className="bg-slate-50 rounded-xl px-4 py-3 text-sm">
                              <span className="text-slate-700 font-medium">&ldquo;{q.text}&rdquo;</span>{" "}
                              <span className="font-black whitespace-nowrap" style={{ color: colour }}>You said: {q.answer}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {tier !== "low" && (
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-2">Other reasons to rule out</p>
                          <ul className="space-y-1.5 text-sm text-slate-700 font-medium list-disc pl-5">
                            {t.otherReasons.map((r) => <li key={r}>{r}</li>)}
                          </ul>
                        </div>
                        <div>
                          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-2">What would make it clearer</p>
                          <ul className="space-y-1.5 text-sm text-slate-700 font-medium list-disc pl-5">
                            {t.clearer.map((r) => <li key={r}>{r}</li>)}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        <Section icon={<ListChecks className="w-4 h-4" />} kicker={`For a result of ${b.label.toLowerCase()}`} title="Your 7-day plan">
          <p className="text-slate-500 font-medium mb-6">One step a day. Tap a day when it&apos;s done.</p>
          <DayChecklist accent={b.colour} steps={plan} />
        </Section>

        <Section icon={<Search className="w-4 h-4" />} kicker="The decoder" title="Six things people say or do when asked">
          <p className="text-slate-500 font-medium mb-6">None of these proves anything on its own. Here is what each can mean, and what to do.</p>
          <div className="space-y-4">
            {DECODER.map((d) => (
              <div key={d.moment} className="rounded-2xl border border-slate-200 p-5">
                <p className="font-black text-slate-900 text-lg mb-3">{d.moment}</p>
                <div className="grid gap-3 md:grid-cols-2 text-sm">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-1">It can mean</p>
                    <p className="font-medium text-slate-700">{d.could}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-emerald-600 mb-1">Try</p>
                    <p className="font-bold text-slate-800">{d.todo}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section icon={<MessageCircle className="w-4 h-4" />} kicker="Word for word" title="Six things to say">
          <p className="text-slate-500 font-medium mb-6">Use the first line as it is, or change the words to sound like you. The firmer version is for when the first one doesn&apos;t land.</p>
          <div className="space-y-5">
            {SCRIPTS.map((s, i) => (
              <div key={s.situation} className="rounded-2xl border border-slate-200 overflow-hidden">
                <div className="px-5 py-3 bg-rose-50 border-b border-slate-200">
                  <p className="font-black text-slate-900">{i + 1}. {s.situation}</p>
                </div>
                <div className="p-5 space-y-3">
                  <p className="text-lg font-bold text-slate-900">&ldquo;{s.say}&rdquo;</p>
                  <p className="text-slate-700 font-medium"><span className="text-[11px] font-black uppercase tracking-widest mr-2 text-rose-500">Firmer</span>&ldquo;{s.firmer}&rdquo;</p>
                  <p className="text-sm text-slate-500 font-medium">Why it works: {s.why}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section icon={<Scale className="w-4 h-4" />} kicker="Deciding" title="Can it be worked through?">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-5">
              <p className="font-black text-emerald-800 mb-3 flex items-center gap-2"><ShieldCheck className="w-5 h-5" /> Signs it can be</p>
              <ul className="space-y-2 text-sm font-medium text-emerald-900 list-disc pl-5">
                {STAY.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl bg-rose-50 border border-rose-100 p-5">
              <p className="font-black text-rose-800 mb-3">Signs it may be time to go</p>
              <ul className="space-y-2 text-sm font-medium text-rose-900 list-disc pl-5">
                {WALK.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </div>
          <p className="text-sm text-slate-500 font-medium mt-5">
            If he admits an affair and you both want to try, couples research points the same way: full honesty, an end to contact with the other person, and him doing the work of rebuilding trust (John Gottman calls the stages atone, attune and attach). A couples therapist can help with that.
          </p>
        </Section>

        {showSafety && (
          <section className="rounded-3xl border-2 border-amber-300 bg-amber-50 p-6 md:p-8">
            <p className="font-black text-amber-900 text-lg mb-2 flex items-center gap-2"><LifeBuoy className="w-5 h-5" /> Your safety comes first</p>
            <p className="text-amber-900/90 font-medium leading-relaxed">
              Some of your answers describe rage, threats or him telling others you&apos;re losing your mind. That deserves attention whether or not he is cheating. If you ever feel afraid of him, skip the direct conversation in this plan and talk to someone first. In the US, the National Domestic Violence Hotline is free and confidential: call 1-800-799-7233 or text START to 88788. Elsewhere, your local women&apos;s aid service can help.
            </p>
          </section>
        )}

        {children}

        <ProgramOffer quizPath="/is-he-cheating" className="!px-0" />

        {band === "few" && (
          <div className="bg-white border-2 border-slate-900 p-8 rounded-3xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-rose-500 mb-3">Included with your report</p>
            <h3 className="text-2xl font-black text-slate-900 mb-3">Next: your attachment style</h3>
            <p className="text-slate-600 font-medium mb-6">When the worry is loud and the signs are few, your attachment pattern often explains why. Your purchase unlocks that report too.</p>
            <Link href="/attachment-style-quiz" className="inline-flex items-center gap-2 bg-slate-900 text-white font-black px-7 py-4 rounded-xl">
              Take the quiz <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        )}

        <div className="pt-2"><SharePrintButtons /></div>
      </main>
    </div>
  );
}
