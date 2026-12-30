"use client";

import { useState } from "react";
import { countStep } from "@/lib/funnelCount";
import { card } from "./style";

/**
 * "What would help you most from here?" under a free check that has nothing
 * to buy yet (Levesque's Deep Dive Survey, docs/growth/PANEL.md, Dec 30,
 * 2026). One tap, counted as an aggregate (want_*); the answers choose what
 * gets made. One vote per check per browser session.
 */
const OPTIONS = [
  { event: "want_words", label: "The exact words to ask him" },
  { event: "want_month", label: "A way to judge a new man in the first month" },
  { event: "want_listen", label: "Something short to listen to" },
  { event: "want_enough", label: "Nothing more, this was enough" },
] as const;

export default function WantPoll({ quiz }: { quiz: string }) {
  const key = `oc_want_${quiz}`;
  // Only shown on a result, so it never renders on the server.
  const [voted, setVoted] = useState<boolean>(() => {
    try {
      return typeof window !== "undefined" && Boolean(sessionStorage.getItem(key));
    } catch {
      return false;
    }
  });

  const vote = (event: string) => {
    countStep(event, quiz);
    try {
      sessionStorage.setItem(key, event);
    } catch {
      // Private mode: the vote still counts.
    }
    setVoted(true);
  };

  return (
    <section className={`${card} p-5 md:p-6 mt-8`} aria-label="What would help you most from here?">
      {voted ? (
        <p role="status" className="text-[16px] text-[#1B2233]">
          Thank you. Your answer helps us choose what to make next.
        </p>
      ) : (
        <>
          <p className="font-semibold text-[16px] text-[#1B2233]">What would help you most from here?</p>
          <div className="grid gap-2 mt-3">
            {OPTIONS.map((o) => (
              <button
                key={o.event}
                type="button"
                onClick={() => vote(o.event)}
                className="text-left rounded-md border border-[#D9D3C7] bg-white px-4 py-3 text-[15px] text-[#1B2233] hover:border-[#1B2233] transition-colors"
              >
                {o.label}
              </button>
            ))}
          </div>
          <p className="text-[13px] text-[#5B6272] mt-3">Anonymous. It only adds one to a count.</p>
        </>
      )}
    </section>
  );
}
