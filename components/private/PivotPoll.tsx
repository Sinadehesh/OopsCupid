"use client";

import Link from "next/link";
import { useState } from "react";
import { countStep } from "@/lib/funnelCount";
import { card, linkQuiet } from "./style";

/**
 * "What stopped you?" after "Not now" on a Private offer (Levesque's Pivot
 * Survey, docs/growth/PANEL.md, Dec 19, 2026). One tap, counted as an
 * aggregate (nobuy_*), and each answer gets an honest reply, never a push.
 */
const REASONS = [
  {
    id: "price",
    label: "The price",
    reply: "Fair enough. It's one payment, and if it isn't for you, email us within 7 days for a full refund. The exercise for tonight above is free either way.",
  },
  {
    id: "unsure",
    label: "Not sure it fits my situation",
    reply: "Start with tonight's exercise. If it helps, the kit is the same approach, built from your answers, for every area of the check.",
  },
  {
    id: "partner",
    label: "I want to talk to my partner first",
    reply: "Good instinct. Send them the free check first: it takes three minutes, and it's easier to decide together once you've both seen where you stand.",
  },
  {
    id: "trust",
    label: "I don't trust it yet",
    reply: "Understandable. Your answers stay in this browser, payment is handled by Stripe, and there's a full refund within 7 days.",
  },
] as const;

export default function PivotPoll({ quiz, solo }: { quiz: string; solo?: boolean }) {
  const [picked, setPicked] = useState<string | null>(null);
  const reasons = REASONS.filter((r) => !(solo && r.id === "partner"));
  const reply = REASONS.find((r) => r.id === picked)?.reply;

  return (
    <div className={`${card} p-5 mt-4`} role="region" aria-label="What stopped you?">
      {!picked ? (
        <>
          <p className="text-[15px] font-semibold text-[#1B2233] mb-3">One question before you go: what stopped you?</p>
          <div className="grid gap-2">
            {reasons.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setPicked(r.id);
                  countStep(`nobuy_${r.id}`, quiz);
                }}
                className="text-left rounded-md border border-[#D9D3C7] bg-white px-4 py-3 text-[15px] text-[#1B2233] hover:border-[#1B2233] transition-colors"
              >
                {r.label}
              </button>
            ))}
          </div>
          <p className="text-[13px] text-[#5B6272] mt-3">Anonymous. It only adds one to a count.</p>
        </>
      ) : (
        <>
          <p className="text-[15px] text-[#1B2233] leading-relaxed">{reply}</p>
          {picked === "trust" && (
            <p className="text-[14px] text-[#5B6272] mt-2">
              Questions first? <Link href="/contact" className={linkQuiet}>Write to us</Link>.
            </p>
          )}
        </>
      )}
    </div>
  );
}
