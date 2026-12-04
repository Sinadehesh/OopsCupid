import "server-only";
/* eslint-disable @typescript-eslint/no-explicit-any -- saved quiz results are untyped, as they were on the old page */
import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Heart, Compass, MessageCircle, Search, Sprout, Users, User, LineChart, Gauge } from "lucide-react";
import SharePrintButtons from "@/components/ui/SharePrintButtons";
import YourAnswersSection from "@/components/report/premium/YourAnswersSection";
import DayChecklist from "@/components/report/paid/DayChecklist";
import ProgramOffer from "@/components/program/ProgramOffer";
import { buildEvidence } from "@/lib/report/evidence";
import { attachmentQuestions } from "@/lib/psychometrics/attachment/questions";
import {
  DECODER,
  DOMAIN_LABEL,
  DOMAIN_WRITING,
  PLAN,
  SCRIPTS,
  STYLE_LABEL,
  STYLE_LINE,
  domainScores,
  synthesis,
  type Domain,
  type DomainScore,
  type Style,
} from "@/lib/report/attachment/breakdown";

/**
 * The paid attachment report, rendered on the server for buyers only
 * (app/actions/paidReport.tsx). Every section is chosen from her scores:
 * each of the five areas by the style she has THERE, and the plan, decoder
 * and scripts by her romantic style. No AI call, so nothing to fail.
 */

const ECR_SCALE = [
  "Strongly disagree", "Disagree", "Slightly disagree", "Neutral",
  "Slightly agree", "Agree", "Strongly agree",
];

/** The ECR items are quoted back; demographics are not statements about her. */
function attachmentEvidenceItems() {
  return (attachmentQuestions as any[])
    .filter((q) => q.section !== "demographics" && q.subscale)
    .map((q) => ({
      id: q.id,
      text: q.text,
      category: q.subscale,
      options: q.options?.length === 7 ? ECR_SCALE : q.options,
      min: 1,
    }));
}

const STYLE_COLOUR: Record<Style, string> = {
  secure: "#16a34a",
  anxious: "#dd1c1a",
  avoidant: "#06aed5",
  fearful: "#b4418e",
};

const DOMAIN_ICON: Record<Domain, React.ReactNode> = {
  romantic: <Heart className="w-5 h-5" />,
  general: <Users className="w-5 h-5" />,
  mother: <User className="w-5 h-5" />,
  father: <User className="w-5 h-5" />,
  work: <Briefcase className="w-5 h-5" />,
};

const SELF_ESTEEM: Record<string, string> = {
  Low: "Your answers put your self-esteem on the low side right now. That often feeds an insecure pattern: when you doubt your own worth, distance can feel like proof. It is also one of the things that responds best to practice.",
  Normal: "Your self-esteem answers sit in the typical range.",
  High: "Your self-esteem answers are on the high side, which is a good base for everything in this report.",
};

const REGULATION: Record<string, string> = {
  "High Difficulties": "Your answers suggest strong feelings can be hard to come down from once they start. The steps in this report that calm your body first are there for exactly this.",
  Moderate: "Your answers suggest strong feelings are sometimes hard to settle. That is common, and it makes the pause steps in your plan worth practising.",
  "Healthy / Regulated": "Your answers suggest you can usually settle strong feelings, which makes every other step here easier.",
};

const LOVE_STYLE: Record<string, string> = {
  "Eros (Passionate)": "Eros, passionate love. You lead with chemistry and a strong sense of \"this is the one\". Worth pairing with a slower look at how someone treats you over time.",
  "Ludus (Game-Playing)": "Ludus, playful love. You keep things light and your options open. Fun, and it can also keep things from getting close enough to feel safe.",
  "Storge (Friendship-Based)": "Storge, friendship love. You like love that grows out of friendship: steady and slow-burning.",
  "Pragma (Practical)": "Pragma, practical love. You choose with your head: fit, values and plans. Sensible, as long as your feelings get a say too.",
  "Mania (Obsessive)": "Mania, all-consuming love: big highs, big lows and worry when they go quiet. Research links this style with the anxious attachment pattern.",
  "Agape (Selfless)": "Agape, selfless love. You put your partner's happiness first. Generous, and worth checking it doesn't turn into always going without.",
};

function Bar({ label, value, colour }: { label: string; value: number; colour: string }) {
  return (
    <div className="flex-1 min-w-0">
      <div className="flex justify-between text-[11px] font-black uppercase tracking-wider mb-1 text-[#086788]/60">
        <span>{label}</span>
        <span>{value}/100</span>
      </div>
      <div className="w-full h-2 bg-[#d6d2d2]/60 rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: colour }} />
      </div>
    </div>
  );
}

function Chip({ style }: { style: Style }) {
  const c = STYLE_COLOUR[style];
  return (
    <span className="inline-block px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider" style={{ color: c, backgroundColor: `${c}14`, border: `1px solid ${c}40` }}>
      {STYLE_LABEL[style]}
    </span>
  );
}

function Section({ icon, kicker, title, children }: { icon: React.ReactNode; kicker: string; title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white border border-[#d6d2d2] rounded-2xl shadow-sm p-6 md:p-10">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-[#06aed5] mb-2 flex items-center gap-2">{icon} {kicker}</p>
      <h2 className="text-2xl md:text-3xl font-black text-[#086788] mb-6">{title}</h2>
      {children}
    </section>
  );
}

export function DomainCard({ s }: { s: DomainScore }) {
  const w = DOMAIN_WRITING[s.style][s.domain];
  const colour = STYLE_COLOUR[s.style];
  return (
    <div className="bg-white border border-[#d6d2d2] rounded-2xl shadow-sm overflow-hidden">
      <div className="p-6 md:p-8 border-b border-[#d6d2d2]" style={{ backgroundColor: `${colour}0d` }}>
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <div className="p-2 bg-white rounded-lg shadow-sm" style={{ color: colour }}>{DOMAIN_ICON[s.domain]}</div>
          <h3 className="text-xl md:text-2xl font-black text-[#086788] mr-auto">{DOMAIN_LABEL[s.domain]}</h3>
          <Chip style={s.style} />
        </div>
        <div className="flex gap-6">
          <Bar label="Anxiety" value={s.anxiety} colour={STYLE_COLOUR.anxious} />
          <Bar label="Avoidance" value={s.avoidance} colour={STYLE_COLOUR.avoidant} />
        </div>
      </div>
      <div className="p-6 md:p-8 space-y-6">
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-[#086788]/50 mb-2">What it looks like</h4>
          <p className="text-lg font-medium text-[#086788]/90 leading-relaxed">{w.shows}</p>
        </div>
        {w.roots && (
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-[#086788]/50 mb-2">Where it often starts</h4>
            <p className="text-base font-medium text-[#086788]/80 leading-relaxed">{w.roots}</p>
          </div>
        )}
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-[#086788]/50 mb-3">Your three steps</h4>
          <div className="grid gap-3 md:grid-cols-3">
            {([["Today", w.today], ["This week", w.week], ["This month", w.month]] as const).map(([when, text]) => (
              <div key={when} className="bg-[#fff1d0]/40 p-4 rounded-xl border border-[#d6d2d2]">
                <p className="text-[11px] font-black uppercase tracking-widest mb-1" style={{ color: colour }}>{when}</p>
                <p className="font-bold text-[#086788] leading-snug">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AttachmentPremiumBody({ userData }: { userData: any }) {
  const profile = userData?.profile ?? {};
  const scores = domainScores(profile.attachment);
  if (!scores.length) return null;

  const romantic = scores.find((s) => s.domain === "romantic") ?? scores.find((s) => s.domain === "general") ?? scores[0];
  const style = romantic.style;
  const accent = STYLE_COLOUR[style];
  const together = synthesis(scores);
  const plan = PLAN[style];
  const decoder = DECODER[style];
  const scripts = SCRIPTS[style];

  const general = scores.find((s) => s.domain === "general");
  const offerProgramme = [romantic.style, general?.style].some((s) => s === "anxious" || s === "fearful");

  const isSingle = userData.demographics?.isSingle;
  const nextTest = isSingle
    ? { id: "why-do-i-pick-bad-guys", name: "Why Do I Pick Bad Guys?", pitch: "See which traits you're drawn to, and why the same type keeps turning up." }
    : { id: "is-he-manipulative", name: "Is He Manipulative?", pitch: "Check what he does against the common manipulation tactics, with your own answers as the evidence." };

  const selfEsteem = SELF_ESTEEM[profile.selfEsteem?.level as string];
  const regulation = REGULATION[profile.emotionRegulation?.level as string];
  const loveStyle = LOVE_STYLE[profile.loveStyle as string];

  return (
    <div className="min-h-screen bg-[#fff1d0] py-12 md:py-20 border-t border-[#d6d2d2]">
      <div className="max-w-4xl mx-auto px-4 md:px-8 space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
        <header className="bg-[#086788] text-white p-8 md:p-12 rounded-2xl shadow-lg text-center">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-white/50 mb-4">Your attachment breakdown</p>
          <h1 className="text-3xl md:text-5xl font-black mb-4 text-white">
            In love, you&apos;re <span style={{ color: style === "secure" ? "#86efac" : "#f0c808" }}>{STYLE_LABEL[style].toLowerCase()}</span>
          </h1>
          <p className="text-lg md:text-xl font-medium text-white/80 max-w-2xl mx-auto">{STYLE_LINE[style]}</p>
          <p className="text-sm font-medium text-white/50 mt-6 max-w-xl mx-auto">
            Built from your answers across five areas of your life. It describes patterns, not a diagnosis.
          </p>
        </header>

        <Section icon={<Compass className="w-4 h-4" />} kicker="At a glance" title="Your five areas">
          <div className="divide-y divide-[#d6d2d2]">
            {scores.map((s) => (
              <div key={s.domain} className="py-4 flex flex-col md:flex-row md:items-center gap-3">
                <div className="md:w-64 flex items-center gap-3">
                  <span className="font-black text-[#086788]">{DOMAIN_LABEL[s.domain]}</span>
                </div>
                <div className="md:w-40"><Chip style={s.style} /></div>
                <div className="flex gap-4 flex-1">
                  <Bar label="Anxiety" value={s.anxiety} colour={STYLE_COLOUR.anxious} />
                  <Bar label="Avoidance" value={s.avoidance} colour={STYLE_COLOUR.avoidant} />
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm font-medium text-[#086788]/60 mt-4">
            Scores come from the Experiences in Close Relationships questions (ECR-RS, Fraley and colleagues), asked once for each area. An area counts as anxious, avoidant or both when that score is above 58 out of 100.
          </p>
        </Section>

        {together.length > 0 && (
          <Section icon={<Sprout className="w-4 h-4" />} kicker="Putting it together" title="The pattern across your life">
            <div className="space-y-4 text-lg font-medium text-[#086788]/90 leading-relaxed">
              {together.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Section>
        )}

        <Section icon={<LineChart className="w-4 h-4" />} kicker="Context" title="How common this is">
          <p className="text-lg font-medium text-[#086788]/80 leading-relaxed">
            In Hazan and Shaver&apos;s 1987 survey, the first to apply attachment ideas to adult love, about 56% of people described themselves as secure, about 25% as avoidant and about 19% as anxious. The fearful-avoidant style was added later by Bartholomew and Horowitz (1991). Later studies give different numbers, but the picture is the same: an insecure pattern is common, not a sign that something is wrong with you, and patterns can shift over time.
          </p>
        </Section>

        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-black text-[#086788] pt-4">Area by area</h2>
          {scores.map((s) => <DomainCard key={s.domain} s={s} />)}
        </div>

        <Section icon={<Compass className="w-4 h-4" />} kicker={`For a ${STYLE_LABEL[style].toLowerCase()} romantic style`} title="Your 7-day plan">
          <p className="text-base font-medium text-[#086788]/70 mb-6">One small thing a day, and what to notice. Tap a day when it&apos;s done.</p>
          <DayChecklist accent={accent} steps={plan} />
        </Section>

        <Section icon={<Search className="w-4 h-4" />} kicker="The decoder" title="Six moments that set your pattern off">
          <div className="space-y-4">
            {decoder.map((d) => (
              <div key={d.moment} className="rounded-2xl border border-[#d6d2d2] p-5">
                <p className="font-black text-[#086788] text-lg mb-3">{d.moment}</p>
                <div className="grid gap-3 md:grid-cols-3 text-sm">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-[#dd1c1a] mb-1">Your pattern says</p>
                    <p className="font-medium text-[#086788]/90">&ldquo;{d.says}&rdquo;</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-[#086788]/50 mb-1">Often it&apos;s</p>
                    <p className="font-medium text-[#086788]/90">{d.often}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-[#16a34a] mb-1">Try</p>
                    <p className="font-bold text-[#086788]">{d.todo}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section icon={<MessageCircle className="w-4 h-4" />} kicker="Word for word" title="Five things to say">
          <p className="text-base font-medium text-[#086788]/70 mb-6">Use the first line as it is, or change the words to sound like you. The firmer version is for when the first one doesn&apos;t land.</p>
          <div className="space-y-5">
            {scripts.map((s, i) => (
              <div key={s.situation} className="rounded-2xl border border-[#d6d2d2] overflow-hidden">
                <div className="px-5 py-3 bg-[#fff1d0]/50 border-b border-[#d6d2d2]">
                  <p className="font-black text-[#086788]">{i + 1}. {s.situation}</p>
                </div>
                <div className="p-5 space-y-3">
                  <p className="text-lg font-bold text-[#086788]">&ldquo;{s.say}&rdquo;</p>
                  <p className="text-[#086788]/80 font-medium"><span className="text-[11px] font-black uppercase tracking-widest mr-2" style={{ color: accent }}>Firmer</span>&ldquo;{s.firmer}&rdquo;</p>
                  <p className="text-sm text-[#086788]/60 font-medium">Why it works: {s.why}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {(selfEsteem || regulation || loveStyle) && (
          <Section icon={<Gauge className="w-4 h-4" />} kicker="Also from your answers" title="Three more things the quiz measured">
            <div className="space-y-5 text-[#086788]/90">
              {selfEsteem && (
                <div>
                  <p className="font-black text-[#086788] mb-1">Self-esteem</p>
                  <p className="font-medium leading-relaxed">{selfEsteem}</p>
                </div>
              )}
              {regulation && (
                <div>
                  <p className="font-black text-[#086788] mb-1">Handling strong feelings</p>
                  <p className="font-medium leading-relaxed">{regulation}</p>
                </div>
              )}
              {loveStyle && (
                <div>
                  <p className="font-black text-[#086788] mb-1">Your love style</p>
                  <p className="font-medium leading-relaxed">{loveStyle}</p>
                </div>
              )}
            </div>
            <p className="text-sm font-medium text-[#086788]/60 mt-6">
              From short question sets based on the Rosenberg Self-Esteem Scale, the DERS-16 emotion regulation scale and Hendrick and Hendrick&apos;s Love Attitudes Scale. They describe how you answered, not a diagnosis.
            </p>
          </Section>
        )}

        {offerProgramme && <ProgramOffer quizPath="/attachment-style-quiz" className="!px-0" />}

        <YourAnswersSection
          accent="#086788"
          evidence={userData?.rawAnswers ? buildEvidence(attachmentEvidenceItems(), userData.rawAnswers) : undefined}
        />

        <div className="bg-white border-2 border-[#086788] p-8 md:p-12 rounded-3xl shadow-sm text-center">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#06aed5] mb-4">Included with your report</p>
          <h3 className="text-2xl md:text-3xl font-black mb-4 text-[#086788]">Next: &ldquo;{nextTest.name}&rdquo;</h3>
          <p className="text-lg font-medium mb-8 text-[#086788]/80">{nextTest.pitch} Your purchase unlocks that report too.</p>
          <Link href={`/${nextTest.id}`} className="inline-flex items-center justify-center gap-3 py-4 px-8 bg-[#086788] hover:bg-[#06aed5] text-white rounded-xl font-black text-lg transition-colors shadow-md">
            Take the quiz <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="pt-4 pb-12"><SharePrintButtons /></div>
      </div>
    </div>
  );
}
