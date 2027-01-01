import "server-only";
import React from "react";
import PrintButton from "@/components/report/paid/PrintButton";
import ShareButton from "@/components/report/paid/ShareButton";
import { Download, Share2, ShieldAlert, EyeOff, ArrowRight, Target, BrainCircuit, Search, AlertOctagon, Zap, Fingerprint, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import SignalFrequency from "@/components/report/charts/SignalFrequency";

/** Five questions, each 1 to 5: "Never" on all of them is 0%, not 20%. */
const pct = (score: number) => Math.max(0, Math.round(((score - 5) / 20) * 100));

/**
 * Per-trait insight library, each of the 10 vulnerability zones gets its
 * own mechanism, exploit pattern, and counter-move. No two cards share a
 * sentence. Severity only changes the framing, never the substance.
 */
const TRAIT_INSIGHTS: Record<string, { mechanism: string; exploit: string; counter: string }> = {
  "Intensity Bias": {
    mechanism: "You read emotional intensity as emotional depth. Fast escalation, grand declarations, and consuming attention register as 'real love' while steady warmth reads as flat.",
    exploit: "Someone who comes on very strong very early leaves you no time to judge. By week two you can be attached to the feeling, not the person.",
    counter: "Institute a personal speed limit: no exclusivity talk before you've seen him bored, frustrated, and told 'no' at least once each.",
  },
  "Potential Projection": {
    mechanism: "You date the man he could become, not the man in front of you. Every red flag gets filed under 'he's still growing.'",
    exploit: "A man can live off this for years: a hard childhood, a project that's nearly finished, a better version of himself that's always six months away.",
    counter: "Write down what he does this week, not what he promises for next year. Judge the file, not the trailer.",
  },
  "Red-Flag Minimizing": {
    mechanism: "You see the flag, then immediately produce his defense for him. 'He was stressed.' 'His ex made him like this.' The alarm works; the response is disabled.",
    exploit: "A tester will do something small and rude early, cancel late, mock you 'jokingly', purely to watch you excuse it. Your excuse is his green light.",
    counter: "New rule: you're allowed to name a flag out loud without deciding anything. Naming it kills the auto-excuse reflex.",
  },
  "Rescuer Drive": {
    mechanism: "Being needed feels safer to you than being wanted. A man with a problem gives you a role; a healthy man leaves you unsure what you're for.",
    exploit: "Someone who wants to be looked after can hand you a crisis on date two. Solving it together feels like a bond before there is one.",
    counter: "Before investing, ask: if he never needed rescuing again, would I still choose him? If the answer wobbles, that's the wound talking.",
  },
  "Boundary Slippage": {
    mechanism: "Your boundaries are stated but not enforced, each 'last time' quietly becomes the new baseline, and you renegotiate with yourself instead of with him.",
    exploit: "Boundary-testers escalate on a schedule: small violation, apology, bigger violation. They're not losing control; they're measuring how much you'll absorb.",
    counter: "Attach one pre-decided consequence to one boundary and execute it once. A single kept consequence teaches more than fifty warnings.",
  },
  "Validation Hunger": {
    mechanism: "His opinion of you sets your opinion of you. A compliment can carry a bad week; a cold text can sink a good one.",
    exploit: "Intermittent validation is the cheapest control tool there is; he praises just often enough to keep you auditioning for the next hit.",
    counter: "Track the ratio: how much of your self-esteem this week came from inside versus from him? Rebuild the internal supply before the next relationship.",
  },
  "Chaos Familiarity": {
    mechanism: "Volatility feels like home. Calm can read as boredom when love and adrenaline have always arrived together.",
    exploit: "Chaotic partners don't need to trick you; you volunteer. The fights feel like passion and the reconciliations feel like proof.",
    counter: "Give calm ninety days before you call it boring. A flip in your stomach on day one can be nerves as easily as fate.",
  },
  "Breadcrumb Addiction": {
    mechanism: "You can survive on scraps, a like, a 'thinking of you,' a 2 a.m. text, because hope is doing the work the relationship should be doing.",
    exploit: "Breadcrumbers portion attention deliberately: enough to keep you on the line, never enough to cost them anything.",
    counter: "Measure investment in calendar time and plans made, not messages. If he can't spend hours, stop spending months.",
  },
  "Self-Trust Erosion": {
    mechanism: "You outsource reality-checks. When your gut and his explanation disagree, his explanation wins, and each override makes the next one easier.",
    exploit: "This is the soil gaslighting grows in. A distorter doesn't have to beat your judgment; you'll set it aside for him voluntarily.",
    counter: "Keep a private log of gut feelings and outcomes. Watching your own accuracy in writing is the fastest way to re-hire your instincts.",
  },
  "Scarcity Mindset": {
    mechanism: "Part of you believes this level of connection may not come again, so you hold on tighter as the reasons to leave stack up.",
    exploit: "Manipulators cultivate scarcity openly: 'no one will love you like I do' isn't a compliment, it's a fence.",
    counter: "The antidote is evidence, not affirmations: rebuild the full life, friends, projects, momentum, that makes walking away a real option.",
  },
};

const GENERIC_INSIGHT = {
  mechanism: "This trait sits outside your core pattern but still shapes who feels 'right' to you.",
  exploit: "It matters less for you than the ones above it.",
  counter: "Awareness is most of the fix here, note when this trait activates and what triggered it.",
};

const SEVERITY = (score: number) =>
  score >= 20
    ? { label: "High Alert", chip: "bg-rose-600 text-white", frame: "This is where you are easiest to reach. Start here.", }
    : score >= 15
    ? { label: "Elevated", chip: "bg-amber-500 text-white", frame: "High enough to matter. Worth watching for.", }
    : score >= 10
    ? { label: "Moderate", chip: "bg-slate-500 text-white", frame: "Mostly steady, but it can slip when you're tired or lonely.", }
: { label: "Stronghold", chip: "bg-emerald-600 text-white", frame: "This is a real strength. You are hard to reach this way.", };

export default function PremiumReport({ data }: { data: any }) {
  // Rendered on the server for buyers (app/actions/paidReport.tsx), so the
  // rings and bars are drawn at their final values.
  const mounted = true;

  const topTrait = data?.top1 || "The Hyper-Empathetic Rescuer";
  // Only the traits she was actually measured on. This used to pad the list
  // to ten with made-up traits at a made-up score when a saved result had
  // fewer; a paid report must not show a result nobody measured.
  const subs: { name: string; score: number }[] = data?.sortedSubcategories || [];

  // Sorted highest first, so the last trait is her lowest score: her
  // strongest defence, shown on its own.
  const strongest = subs.length > 1 ? subs[subs.length - 1] : null;
  const matrixItems = strongest ? subs.slice(0, Math.min(9, subs.length - 1)) : subs;

  const getRingColor = (score: number) => {
    if (score >= 20) return "text-rose-600";
    if (score >= 15) return "text-orange-500";
    return "text-emerald-500";
  };

  const getBgColor = (score: number) => {
    if (score >= 20) return "bg-rose-50 border-rose-100";
    if (score >= 15) return "bg-orange-50 border-orange-100";
    return "bg-emerald-50 border-emerald-100";
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 md:px-8 font-sans">
      
      {/* HEADER UTILITIES */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4 print:hidden animate-in fade-in slide-in-from-top-4 duration-700">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <Fingerprint className="w-8 h-8 text-rose-600" /> Your full report
          </h1>
          <p className="text-slate-500 font-medium ml-11">Why do I attract toxic people?</p>
        </div>
        <div className="flex gap-3">
          <ShareButton
            title="Why do I attract toxic people?"
            text="I just found out my strongest dating pattern."
            path="/why-do-i-attract-toxic-people"
            className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-200 transition-colors shadow-sm"
          >
            <Share2 className="w-4 h-4" /> Share
          </ShareButton>
          <PrintButton className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-800 transition-colors shadow-md shadow-slate-900/20">
            <Download className="w-4 h-4" /> Save PDF
          </PrintButton>
        </div>
      </div>

      {/* HERO / ARCHETYPE */}
      <div className="bg-[#0f172a] text-white rounded-[2.5rem] p-8 md:p-16 mb-16 shadow-[0_20px_50px_rgba(15,23,42,0.3)] relative overflow-hidden animate-in zoom-in-95 duration-1000">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500 opacity-20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 animate-pulse" style={{ animationDuration: '4s' }}></div>
        <BrainCircuit className="w-14 h-14 text-rose-500 mb-8 relative z-10 animate-bounce" style={{ animationDuration: '3s' }} />
        <h2 className="text-sm font-black text-rose-400 tracking-[0.3em] uppercase mb-4 relative z-10 flex items-center gap-2">
          <div className="w-2 h-2 bg-rose-500 rounded-full animate-ping"></div> Your strongest pattern
        </h2>
        <h3 className="text-5xl md:text-7xl font-black mb-8 tracking-tight relative z-10 leading-none">"{topTrait}"</h3>
        <div className="bg-white/10 border border-white/20 p-6 md:p-8 rounded-2xl backdrop-blur-md relative z-10">
          <p className="text-xl md:text-2xl text-slate-200 leading-relaxed font-medium">
            {data?.customHeadline || "You naturally see the potential in people and give without keeping score. It is also where someone who takes more than he gives will find it easiest to get in. Below is how that works, area by area."}
          </p>
        </div>
      </div>

      {/* 1. THE DEEP-DIVE ATTRACTION MATRIX */}
      <div className="mb-20 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300 fill-mode-both">
        <div className="flex items-center gap-4 mb-8 px-2">
          <div className="p-3 bg-slate-900 text-white rounded-xl shadow-lg">
            <Target className="w-8 h-8 text-rose-400" />
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Your ten areas</h3>
            <p className="text-lg text-slate-500 font-medium">Each one scored from your own answers.</p>
          </div>
        </div>

        {/* VULNERABILITY MAP, ranked overview before the per-trait detail */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm mb-8">
          <h4 className="font-extrabold text-slate-800 mb-1">Your ten scores, ranked</h4>
          <p className="text-slate-400 text-sm font-medium mb-5">Highest first. Each one is explained below.</p>
          <SignalFrequency
            data={[...subs]
              .sort((a: any, b: any) => b.score - a.score)
              .map((s: any) => ({
                label: s.name,
                value: pct(s.score),
                description: TRAIT_INSIGHTS[s.name]?.mechanism ?? GENERIC_INSIGHT.mechanism,
              }))}
            accent="#e11d48"
          />
        </div>

        <div className="space-y-5">
          {matrixItems.map((sub: any, i: number) => {
            const scorePercent = mounted ? pct(sub.score) : 0;
            const sev = SEVERITY(sub.score);
            const insight = TRAIT_INSIGHTS[sub.name] ?? GENERIC_INSIGHT;
            return (
              <div key={i} className={`p-6 md:p-8 rounded-[2rem] border transition-all duration-500 hover:shadow-lg ${getBgColor(sub.score)}`}>
                <div className="flex items-start gap-5">
                  {/* Compact score ring */}
                  <div className="relative w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <path className="text-slate-200 stroke-current" strokeWidth="3.5" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <path
                        className={`${getRingColor(sub.score)} stroke-current transition-all duration-1500 ease-out`}
                        strokeWidth="3.5"
                        strokeDasharray={`${scorePercent}, 100`}
                        strokeLinecap="round"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className={`text-xl md:text-2xl font-black ${getRingColor(sub.score)}`}>{sub.score}</span>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <h4 className="text-xl md:text-2xl font-black text-slate-900">{sub.name}</h4>
                      <span className={`${sev.chip} text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full`}>{sev.label}</span>
                    </div>
                    <p className="text-slate-500 text-sm font-bold mb-3">{sev.frame}</p>
                    <p className="text-slate-700 font-medium leading-relaxed">
                      {insight.mechanism} {insight.exploit}
                    </p>
                  </div>
                </div>
                <div className="mt-4 md:ml-[100px] flex items-start gap-3 bg-white/70 border border-slate-200/80 rounded-xl px-4 py-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-slate-600 text-sm font-semibold leading-snug"><span className="uppercase tracking-wider text-[11px] font-black text-slate-400 mr-1.5">Counter-move</span>{insight.counter}</p>
                </div>
              </div>
            );
          })}

          {/* HER STRONGEST DEFENCE: the zone she scored lowest on */}
          {strongest && (
          <div className="relative overflow-hidden bg-slate-900 text-white p-8 md:p-10 rounded-[2rem] border border-slate-700 shadow-2xl group mt-10">
            <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-50 group-hover:animate-[ping_2s_infinite]"></div>
            <div className="absolute -right-10 -top-10 text-amber-500/10">
              <Zap className="w-64 h-64" />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
              <div className="text-center md:text-left flex-1">
                <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4 border border-amber-500/30">
                  <AlertOctagon className="w-4 h-4" /> Your strongest defence
                </div>
                <h4 className="text-3xl font-black mb-4">{strongest?.name}</h4>
                <p className="text-slate-300 font-medium text-lg leading-relaxed">
                  This is where you scored lowest (<strong>{strongest?.score}/25</strong>): the angle a manipulative partner is least likely to get through. When the other patterns above pull at you, lean on this one.
                </p>
              </div>
            </div>
          </div>
          )}
        </div>
      </div>

      {/* 2. THE BLIND SPOT DECODER (Radar Scan) */}
      <div className="mb-20 bg-white rounded-[2.5rem] p-8 md:p-14 border border-slate-200 shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-100 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-rose-100 p-3 rounded-xl text-rose-600"><EyeOff className="w-8 h-8" /></div>
              <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Two openings to watch for</h3>
            </div>
            <p className="text-xl text-slate-600 font-medium leading-relaxed mb-8">
              These work on almost anyone who leads with care. On their own they prove nothing about him. Together, early on, they are a reason to slow down.
            </p>
            <div className="space-y-6">
              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <h4 className="font-black text-rose-600 text-lg mb-2 flex items-center gap-2"><ArrowRight className="w-5 h-5"/> Too much, too soon</h4>
                <p className="text-slate-700 font-medium">He tells you the worst things that ever happened to him on the first date. It feels like trust. It can also put you in the helping role before you have decided whether you like him.</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <h4 className="font-black text-rose-600 text-lg mb-2 flex items-center gap-2"><ArrowRight className="w-5 h-5"/> He agrees with everything</h4>
                <p className="text-slate-700 font-medium">In the first two weeks he loves every value, hobby and plan you mention. It feels like a soulmate. Ask what he thinks before you say what you think.</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* 3. ONE COMMON PATTERN. The same for every reader, and it says so: this
          was a dial reading "88% Match Risk: Covert Narcissism" for everyone. */}
      <div className="mb-20 bg-slate-900 rounded-[2.5rem] p-8 md:p-14 border border-slate-800 shadow-2xl text-white">
        <p className="text-sm font-black text-slate-400 tracking-[0.2em] uppercase mb-3">One pattern worth knowing</p>
        <h3 className="text-3xl md:text-4xl font-black mb-6 leading-tight">The man who is always the victim</h3>
        <p className="text-slate-300 font-medium text-lg leading-relaxed mb-6">
          Not every difficult man is loud. Some draw you in by seeming misunderstood or hurt. Everyone in his past was cruel, and you are the one person who gets him. It feels like closeness. Over time, the care only goes one way.
        </p>
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl mb-6">
          <p className="font-black text-rose-400 text-xs uppercase tracking-widest mb-3">What to look for</p>
          <p className="text-slate-300 font-medium leading-relaxed">
            Every ex is to blame for everything. He needs a lot of support from you, but goes quiet, gets annoyed or picks a fight on the days you need some yourself.
          </p>
        </div>
        <p className="text-slate-400 text-sm font-medium">
          This is a common pattern, not a reading of anyone you know, and not a diagnosis. We only have your answers, not his.
        </p>
      </div>

      {/* 4. THE 3-STEP PROTOCOL (Timeline UI) */}
      <div className="mb-24">
        <div className="text-center mb-12">
          <ShieldAlert className="w-12 h-12 text-slate-900 mx-auto mb-4" />
          <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">Three small tests</h3>
          <p className="text-xl text-slate-600 font-medium max-w-2xl mx-auto">Three ordinary things to try before you get attached. One bad answer proves little. The same bad answer three times tells you a lot.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[
            { num: 1, title: 'The "No" Test', desc: 'Tell him "no" to something incredibly small (like rescheduling a date by 30 mins). Most men just adapt. Watch out if he sulks, makes you feel guilty or goes cold.' },
            { num: 2, title: 'The Spotlight Shift', desc: 'When he has told you about his day, bring up a problem of yours. Does he ask you about it, or is it back to him within two sentences?' },
            { num: 3, title: 'The Ordinary Delay', desc: 'On a busy day, answer when you have time instead of straight away. No game, no excuse. Someone who trusts you will assume you were busy. Watch out for a string of angry texts, or the cold shoulder when you do reply.' }
          ].map((step, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl relative group hover:border-slate-400 transition-all hover:-translate-y-2">
              <div className="w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center font-black text-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform group-hover:bg-rose-600">
                {step.num}
              </div>
              <h4 className="font-black text-2xl text-slate-900 mb-3">{step.title}</h4>
              <p className="text-slate-600 font-medium leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================= */}
      {/* UPSELLS (BOTTOM PLACEMENT FOR HIGH CONVERSION) */}
      {/* ========================================================= */}
      <div className="border-t-[1px] border-slate-200 pt-20 pb-10 print:hidden">

        {/* ECOSYSTEM LOOP */}
        <div className="bg-rose-50 border-2 border-rose-100 rounded-[2.5rem] p-12 text-center relative overflow-hidden">
          <Search className="w-14 h-14 text-rose-400 mx-auto mb-6" />
          <h4 className="text-3xl md:text-4xl font-black text-rose-950 mb-4 tracking-tight">Is He Manipulating You Right Now?</h4>
          <p className="text-rose-800 font-medium max-w-2xl mx-auto mb-10 text-xl">
            Don't guess. Put his behaviour through our free manipulation test to find out if you are being love-bombed or gaslit.
          </p>
          <Link href="/is-he-manipulative" className="inline-flex items-center justify-center gap-3 bg-rose-600 hover:bg-rose-700 text-white px-10 py-5 rounded-2xl font-black text-xl transition-all shadow-xl hover:shadow-rose-600/30 hover:-translate-y-1 w-full sm:w-auto">
            Test Your Partner Now <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </div>

    </div>
  );
}
