import "server-only";
import React from "react";
import { AlertTriangle, Coins, Info, ListChecks, MessageCircle, Search, Sprout, Users, Scale } from "lucide-react";
import RiskGauge from "@/components/report/charts/RiskGauge";
import DayChecklist from "@/components/report/paid/DayChecklist";
import ProgramOffer from "@/components/program/ProgramOffer";
import SharePrintButtons from "@/components/ui/SharePrintButtons";
import SafetyNote from "@/components/report/SafetyNote";
import { AREAS, AREA_LABEL, type Area, type ManipulationScores } from "@/lib/psychometrics/manipulation/areas";
import { AREA_TEXT, BAND, CHANGE_NOT, CHANGE_REAL, DECODER, SCRIPTS, planFor, strongAnswers, tierOf } from "@/lib/report/manipulation/breakdown";

/**
 * The paid manipulation report, rendered on the server for buyers only
 * (app/actions/paidReport.tsx), from her answers. Safety first when her
 * answers call for it.
 */

const AREA_ICON: Record<Area, React.ReactNode> = {
  threats: <AlertTriangle className="w-5 h-5" />,
  putdowns: <MessageCircle className="w-5 h-5" />,
  isolation: <Users className="w-5 h-5" />,
  money: <Coins className="w-5 h-5" />,
};
const TIER_COLOUR = { low: "#0d9488", mid: "#d97706", high: "#e11d48" } as const;

function Section({ icon, kicker, title, children }: { icon: React.ReactNode; kicker: string; title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 md:p-10">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-500 mb-2 flex items-center gap-2">{icon} {kicker}</p>
      <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-6">{title}</h2>
      {children}
    </section>
  );
}

export default function ManipulationBreakdown({ s, rawAnswers, children }: { s: ManipulationScores; rawAnswers: Record<string, unknown>; children?: React.ReactNode }) {
  const b = BAND[s.band];
  const safety = s.safety.length > 0;
  const plan = planFor(s.band, safety);
  const areas = [...AREAS].sort((x, y) => s.areas[y] - s.areas[x]);
  const strongAreas = AREAS.filter((a) => tierOf(s.areas[a]) !== "low").length;

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-16">
      <header className="bg-[#0f172a] text-white rounded-b-[32px]">
        <div className="max-w-3xl mx-auto px-6 py-12 md:py-16 text-center">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-white/40 mb-5">Is he manipulative? · Your breakdown</p>
          <div className="flex justify-center mb-6">
            <RiskGauge value={s.overall} accent={b.colour} label="score" />
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-5" style={{ color: b.colour }}>{b.label}</h1>
          <p className="max-w-2xl mx-auto text-white/75 text-base md:text-lg leading-relaxed font-medium">{b.lead}</p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-10 space-y-8">
        {safety && (
          <SafetyNote intro="Some of your answers describe threats, fear for your safety, or being kept from basics like money, food, sleep or medical care. That is serious, and it isn't your fault. If you are afraid of him, put your safety ahead of everything else in this report, and don't use the scripts aimed at him. Talking to an advocate is free and confidential, and you don't have to decide anything to call." />
        )}

        <section className="rounded-3xl bg-slate-900 text-white p-6 md:p-8">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-white/50 mb-3 flex items-center gap-2"><Info className="w-4 h-4" /> Read this first</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="font-black mb-1">What this is</p>
              <p className="text-white/75 font-medium leading-relaxed">A record of the behaviours you said happen, in four areas, with your own strongest answers in each.</p>
            </div>
            <div>
              <p className="font-black mb-1">What it isn&apos;t</p>
              <p className="text-white/75 font-medium leading-relaxed">A diagnosis of him, or a reading of his intentions. What matters is what keeps happening and what it does to you, whatever he means by it.</p>
            </div>
          </div>
        </section>

        <Section icon={<Search className="w-4 h-4" />} kicker="Area by area" title="What you described">
          <div className="space-y-6">
            {areas.map((a) => {
              const score = s.areas[a];
              const tier = tierOf(score);
              const t = AREA_TEXT[a];
              const colour = TIER_COLOUR[tier];
              const quotes = strongAnswers(rawAnswers, a);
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
                          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-1">What it does</p>
                          <p className="text-sm text-slate-700 font-medium">{t.effect}</p>
                        </div>
                        <div>
                          <p className="text-[11px] font-black uppercase tracking-widest text-emerald-600 mb-1">What helps</p>
                          <p className="text-sm text-slate-800 font-bold">{t.helps}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        <Section icon={<Sprout className="w-4 h-4" />} kicker="Putting it together" title={strongAreas >= 2 ? "Why the pattern matters more than any one moment" : "One-offs or a pattern?"}>
          <div className="space-y-4 text-lg font-medium text-slate-700 leading-relaxed">
            {strongAreas >= 2 ? (
              <p>Your answers show these behaviours in {strongAreas} of the four areas. The sociologist Evan Stark called this kind of pattern coercive control (2007): not one big incident, but many smaller ones (threats, put-downs, isolation, money) that add up to someone else running your life. Each moment can be explained away. Together they can&apos;t, and seeing them together is the point of this report.</p>
            ) : (
              <p>Your answers don&apos;t show a pattern across several areas. That doesn&apos;t mean nothing is wrong, only that it looks more like specific problems than like coercive control (the sociologist Evan Stark&apos;s term for many controlling behaviours adding up to someone running your life). Watch whether it spreads: one area becoming two is the thing to notice.</p>
            )}
            <p>A simple test: in a healthy relationship you can disagree, say no and see friends without being punished for it. If any of those costs you something at home, take that seriously.</p>
          </div>
        </Section>

        <Section icon={<ListChecks className="w-4 h-4" />} kicker={safety || s.band === "most" ? "Safety first" : "Your next week"} title="Your 7-day plan">
          <p className="text-slate-500 font-medium mb-6">One step a day. Tap a day when it&apos;s done.</p>
          <DayChecklist accent={b.colour} steps={plan} />
        </Section>

        <Section icon={<Search className="w-4 h-4" />} kicker="The decoder" title="Six things controlling partners often say">
          <p className="text-slate-500 font-medium mb-6">You can&apos;t know what he means by them. You can see what they do.</p>
          <div className="space-y-4">
            {DECODER.map((d) => (
              <div key={d.phrase} className="rounded-2xl border border-slate-200 p-5">
                <p className="font-black text-slate-900 text-lg mb-3">{d.phrase}</p>
                <div className="grid gap-3 md:grid-cols-2 text-sm">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-1">What it does</p>
                    <p className="font-medium text-slate-700">{d.does}</p>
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

        <Section icon={<MessageCircle className="w-4 h-4" />} kicker="Word for word" title="Five things to say">
          <p className="text-slate-500 font-medium mb-6">
            {safety
              ? "Because some of your answers involve your safety, start with 4 and 5. Only use 1 to 3 if you feel safe doing so."
              : "Use the first line as it is, or change the words to sound like you. The firmer version is for when the first one doesn't land."}
          </p>
          <div className="space-y-5">
            {SCRIPTS.map((sc, i) => (
              <div key={sc.situation} className="rounded-2xl border border-slate-200 overflow-hidden">
                <div className="px-5 py-3 bg-indigo-50 border-b border-slate-200">
                  <p className="font-black text-slate-900">{i + 1}. {sc.situation}</p>
                </div>
                <div className="p-5 space-y-3">
                  <p className="text-lg font-bold text-slate-900">&ldquo;{sc.say}&rdquo;</p>
                  <p className="text-slate-700 font-medium"><span className="text-[11px] font-black uppercase tracking-widest mr-2 text-indigo-500">Firmer</span>&ldquo;{sc.firmer}&rdquo;</p>
                  <p className="text-sm text-slate-500 font-medium">Why it works: {sc.why}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section icon={<Scale className="w-4 h-4" />} kicker="Deciding" title="Can he change?">
          <p className="text-slate-600 font-medium mb-5">Some people do change controlling behaviour, but it takes more than a promise. These signs draw on Lundy Bancroft&apos;s work with abusive men (<i>Why Does He Do That?</i>, 2002).</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-5">
              <p className="font-black text-emerald-800 mb-3">Signs the change is real</p>
              <ul className="space-y-2 text-sm font-medium text-emerald-900 list-disc pl-5">
                {CHANGE_REAL.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl bg-rose-50 border border-rose-100 p-5">
              <p className="font-black text-rose-800 mb-3">Signs it isn&apos;t</p>
              <ul className="space-y-2 text-sm font-medium text-rose-900 list-disc pl-5">
                {CHANGE_NOT.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          </div>
          <p className="text-sm text-slate-500 font-medium mt-5">
            Couples counselling is usually not recommended where one partner controls or frightens the other: it can make things more dangerous at home. Individual support, for you, is the safer first step.
          </p>
        </Section>

        {children}

        <ProgramOffer quizPath="/is-he-manipulative" className="!px-0" />

        <div className="pt-2"><SharePrintButtons /></div>
      </main>
    </div>
  );
}
