"use client";

import React, { useState } from "react";
import { countStep } from "@/lib/funnelCount";

/**
 * "What brought you here today?": one anonymous tap after a free result
 * (Dec 6).
 *
 * Market research from the people who actually turn up, instead of guessing.
 * The site has no sales yet, so the open question is whether visitors come
 * for a laugh, because something is bugging them, because they need to
 * decide something, or to send the quiz on. The answer decides what's worth
 * selling on each quiz.
 *
 * Stored only as a daily count per quiz and traffic source in FunnelCount
 * (events why_fun, why_bugging, why_decide, why_send): no id, no cookie,
 * nothing personal, so "anonymous" is true. One vote per quiz per browser
 * session.
 *
 * Read it with:
 *   SELECT quiz, event, sum(n) FROM "FunnelCount" WHERE event LIKE 'why_%'
 *   GROUP BY 1, 2 ORDER BY 1, 3 DESC;
 */

const OPTIONS = [
  { event: "why_fun", label: "😂 Just for fun" },
  { event: "why_bugging", label: "😟 Something's bugging me" },
  { event: "why_decide", label: "🤔 I need to decide what to do" },
  { event: "why_send", label: "💌 To send it to someone" },
] as const;

const keyFor = (quiz: string) => `oc_why_${quiz}`;

export default function WhyPoll({ quiz, className = "" }: { quiz: string; className?: string }) {
  // The result only appears after she has answered, on her phone, so reading
  // session storage here can't clash with the server-rendered page.
  const [voted, setVoted] = useState<boolean>(() => {
    try {
      return typeof window !== "undefined" && !!sessionStorage.getItem(keyFor(quiz));
    } catch {
      return false;
    }
  });

  const vote = (event: string) => {
    countStep(event, quiz);
    try {
      sessionStorage.setItem(keyFor(quiz), event);
    } catch {
      /* private mode: the vote still counts */
    }
    setVoted(true);
  };

  return (
    <section
      aria-label="What brought you here today?"
      className={`my-8 rounded-[22px] border-[2.5px] border-[#1A1033] bg-white p-5 shadow-[4px_4px_0_#1A1033] print:hidden ${className}`}
    >
      {voted ? (
        <p className="text-center text-[16px] font-black text-[#1A1033]">Thanks! That genuinely helps us decide what to make next. 💛</p>
      ) : (
        <>
          <p className="text-[18px] font-black text-[#1A1033]">Quick one: what brought you here today?</p>
          <p className="mb-4 text-[14px] font-semibold text-[#1A1033]/60">One tap, anonymous. It helps us decide what to make next.</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {OPTIONS.map((o) => (
              <button
                key={o.event}
                type="button"
                onClick={() => vote(o.event)}
                className="rounded-xl border-2 border-[#1A1033] bg-[#FFF4FA] px-4 py-3 text-left text-[15px] font-black text-[#1A1033] transition-colors hover:bg-[#FFE68A] active:bg-[#FFE68A]"
              >
                {o.label}
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
