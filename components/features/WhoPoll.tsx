"use client";

import React, { useState } from "react";
import { countStep } from "@/lib/funnelCount";

/**
 * "Quick one: who's playing?": two anonymous taps under a result (Dec 19).
 *
 * Google Analytics can't show gender or age here on purpose: the site never
 * grants Google advertising consent ("No ads, nothing sold"), and Google
 * signals needs it. So we ask, the same way WhyPoll asks why people came.
 *
 * Stored only as a daily count per quiz and traffic source in FunnelCount
 * (who_woman, who_man, who_other, who_skip; age_u18, age_18_24, age_25_34,
 * age_35_44, age_45_plus, age_skip): no id, no cookie, nothing personal.
 * Asked once per device, not per quiz, so one person isn't counted ten
 * times: the phone only remembers how far she got (localStorage oc_who).
 *
 * Read it with:
 *   SELECT quiz, event, sum(n) FROM "FunnelCount"
 *   WHERE event LIKE 'who_%' OR event LIKE 'age_%' GROUP BY 1, 2 ORDER BY 1, 2;
 * By traffic source: group by "source" instead of "quiz".
 */

const KEY = "oc_who";

const WHO = [
  { event: "who_woman", label: "👩 Woman" },
  { event: "who_man", label: "👨 Man" },
  { event: "who_other", label: "🌈 Something else" },
] as const;

const AGE = [
  { event: "age_u18", label: "Under 18" },
  { event: "age_18_24", label: "18 to 24" },
  { event: "age_25_34", label: "25 to 34" },
  { event: "age_35_44", label: "35 to 44" },
  { event: "age_45_plus", label: "45+" },
] as const;

type Step = "who" | "age" | "thanks" | "hidden";

function startStep(): Step {
  // The result only appears after she has answered, on her phone, so reading
  // local storage here can't clash with the server-rendered page.
  try {
    if (typeof window === "undefined") return "hidden";
    const s = localStorage.getItem(KEY);
    return s === "done" ? "hidden" : s === "who" ? "age" : "who";
  } catch {
    return "who";
  }
}

export default function WhoPoll({ quiz, className = "" }: { quiz: string; className?: string }) {
  const [step, setStep] = useState<Step>(startStep);

  const remember = (v: "who" | "done") => {
    try {
      localStorage.setItem(KEY, v);
    } catch {
      /* private mode: the vote still counts, she may be asked again */
    }
  };

  const pickWho = (event: string) => {
    countStep(event, quiz);
    remember(event === "who_skip" ? "done" : "who");
    setStep(event === "who_skip" ? "hidden" : "age");
  };

  const pickAge = (event: string) => {
    countStep(event, quiz);
    remember("done");
    setStep(event === "age_skip" ? "hidden" : "thanks");
  };

  if (step === "hidden") return null;

  const choice =
    "rounded-xl border-2 border-[#1A1033] bg-[#FFF4FA] px-3 py-2.5 text-[15px] font-black text-[#1A1033] transition-colors hover:bg-[#FFE68A] active:bg-[#FFE68A]";
  const skip = "px-3 py-2.5 text-[14px] font-bold text-[#1A1033]/55 underline underline-offset-2";

  return (
    <section
      aria-label="Who's playing?"
      data-testid="who-poll"
      className={`my-8 rounded-[22px] border-[2.5px] border-[#1A1033] bg-white p-5 shadow-[4px_4px_0_#1A1033] print:hidden ${className}`}
    >
      {step === "thanks" ? (
        <p role="status" className="text-center text-[16px] font-black text-[#1A1033]">
          Thank you! That helps us make quizzes for the right people. 💛
        </p>
      ) : step === "who" ? (
        <>
          <p className="text-[18px] font-black text-[#1A1033]">Quick one: who&apos;s playing?</p>
          <p className="mb-4 text-[14px] font-semibold text-[#1A1033]/60">Two taps, anonymous, asked once.</p>
          <div className="flex flex-wrap gap-2">
            {WHO.map((o) => (
              <button key={o.event} type="button" onClick={() => pickWho(o.event)} className={choice}>
                {o.label}
              </button>
            ))}
            <button type="button" onClick={() => pickWho("who_skip")} className={skip}>
              Skip
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="mb-4 text-[18px] font-black text-[#1A1033]">And roughly how old are you?</p>
          <div className="flex flex-wrap gap-2">
            {AGE.map((o) => (
              <button key={o.event} type="button" onClick={() => pickAge(o.event)} className={choice}>
                {o.label}
              </button>
            ))}
            <button type="button" onClick={() => pickAge("age_skip")} className={skip}>
              Skip
            </button>
          </div>
        </>
      )}
    </section>
  );
}
