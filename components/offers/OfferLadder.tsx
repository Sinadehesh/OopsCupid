import React from "react";
import { BookOpen, GraduationCap, PhoneCall, Check, ArrowRight } from "lucide-react";
import { getDecoyTiers, scoreToSeverity, type Severity } from "@/lib/offers/catalog";
import CheckoutButton from "./CheckoutButton";
import type { QuizTopic } from "@/lib/quizzes/registry";

const KIND_ICON = {
  playbook: BookOpen,
  course: GraduationCap,
  coaching: PhoneCall,
  program: PhoneCall,
} as const;

const KIND_LABEL = {
  playbook: "Instant PDF",
  course: "Course + Workbook",
  coaching: "1:1 Session",
  program: "Everything",
} as const;

/**
 * DECOY-PRICED 3-TIER LADDER (see lib/offers/catalog.ts getDecoyTiers).
 *
 * Psychology at work:
 * - No invented "bought separately" or strike-through figures: each
 *   tier shows only the price Stripe actually charges.
 * - DECOY EFFECT: Tier 2 at €49 exists to be compared away: Tier 3 adds
 *   a €49 coaching session for €10 more, making it the obvious pick.
 * - SEVERITY FRAMING: a small "matched to your score" tag personalizes
 *   the recommendation without changing the honest default (best value).
 */
export default function OfferLadder({
  topic,
  score,
  severity,
  heading = "Choose How Deep You Want To Go",
  subheading = "Every option is one-time. No subscriptions, instant access, secure checkout via Stripe.",
}: {
  topic: QuizTopic;
  score?: number;
  severity?: Severity;
  heading?: string;
  subheading?: string;
}) {
  const sev = severity ?? scoreToSeverity(score ?? 50);
  const tiers = getDecoyTiers(topic);

  return (
    <section id="unlock-offer" className="w-full max-w-6xl mx-auto my-16 px-4 scroll-mt-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-3">
          {heading}
        </h2>
        <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto">{subheading}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-stretch">
        {tiers.map(({ offer, role, badge }) => {
          const featured = role === "best";
          const Icon = KIND_ICON[offer.kind];

          return (
            <div
              key={offer.id}
              className={`relative flex flex-col rounded-3xl border-2 p-8 bg-white transition-all ${
                featured
                  ? "border-rose-500 shadow-2xl md:-translate-y-3 ring-4 ring-rose-100"
                  : role === "decoy"
                  ? "border-slate-200 shadow-sm"
                  : "border-slate-200 shadow-sm"
              }`}
            >
              {featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-rose-500 text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full whitespace-nowrap animate-pulse">
                  {badge ?? "Best Value"}
                </div>
              )}
              {role === "decoy" && sev === "moderate" && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-slate-700 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full whitespace-nowrap">
                  Matched to your score
                </div>
              )}

              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                    featured ? "bg-rose-50 text-rose-500" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-slate-400">
                  {KIND_LABEL[offer.kind]}
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 mb-2">{offer.name}</h3>
              <p className="text-slate-500 font-medium mb-6">{offer.tagline}</p>

              <ul className="space-y-3 mb-8 flex-1">
                {offer.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check className={`w-4 h-4 shrink-0 mt-1 ${featured ? "text-rose-500" : "text-emerald-500"}`} />
                    <span className="text-sm font-medium text-slate-600">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mb-5">
                <span className="text-4xl font-black text-slate-900">{offer.price}</span>
                {offer.anchorPrice && (
                  <span className="block text-xs font-bold text-slate-400 mt-1">
                    {offer.anchorPrice}
                  </span>
                )}
              </div>

              {offer.sku ? (
                <CheckoutButton
                  sku={offer.sku}
                  className={`inline-flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-black text-base transition-all disabled:opacity-70 ${
                    featured
                      ? "bg-rose-500 hover:bg-rose-400 text-white shadow-lg hover:-translate-y-0.5"
                      : "bg-slate-900 hover:bg-slate-700 text-white"
                  }`}
                >
                  {offer.cta}
                </CheckoutButton>
              ) : (
                <span className="inline-flex items-center justify-center w-full py-4 rounded-2xl font-black text-base bg-slate-100 text-slate-400">
                  Coming soon
                </span>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-center text-sm font-bold text-slate-400 mt-8">
        7-day money-back guarantee on every tier. No questions asked.
      </p>
    </section>
  );
}
