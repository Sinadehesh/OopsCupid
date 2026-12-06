import React from "react";
import Link from "next/link";
import { quizRegistry } from "@/lib/quizzes/registry";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";

/**
 * "Your next step": the box at the end of every guide (Dec 6).
 *
 * Borrowed from how the Gottman Institute ends each article: one clear
 * recommendation instead of a loose list of links. A reader who got to the
 * bottom of a guide is the most interested she'll ever be, so she gets the
 * one test that answers the guide's question, what it costs (nothing), how
 * long it takes, and, plainly, what the optional report adds and costs.
 *
 * Facts come from the quiz registry and the price list, so they can't drift.
 */
export default function NextStep({ slug, why }: { slug: string; why: string }) {
  const q = quizRegistry.find((x) => x.slug === slug && x.isQuiz);
  if (!q) return null;
  const size = q.questionCount ? `${q.questionCount} questions${q.minutes ? `, about ${q.minutes} min` : ""}` : "";
  return (
    <aside aria-label="Your next step" className="mx-auto my-10 max-w-3xl px-4 print:hidden">
      <div className="rounded-[26px] border-[2.5px] border-[#1A1033] bg-[#FFF4FA] p-6 shadow-[4px_4px_0_#1A1033] md:p-8">
        <p className="mb-2 text-[13px] font-black uppercase tracking-[0.16em] text-[#FF4FA3]">Your next step</p>
        <h2 className="mb-2 text-[26px] font-black leading-tight text-[#1A1033] md:text-[32px]">{q.title}</h2>
        <p className="mb-4 text-[16px] font-semibold leading-relaxed text-[#1A1033]/75">{why}</p>
        <p className="mb-5 text-[14px] font-bold text-[#1A1033]/60">
          {size ? `${size} · ` : ""}free result on screen · no sign-up, no email
        </p>
        <Link
          href={q.slug}
          className="inline-flex items-center gap-2 rounded-full border-[2.5px] border-[#1A1033] bg-[#FF4FA3] px-7 py-3.5 text-[18px] font-black text-white shadow-[4px_4px_0_#1A1033] transition-all duration-100 active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#1A1033]"
        >
          Take the free test →
        </Link>
        <p className="mt-5 text-[14px] font-semibold leading-relaxed text-[#1A1033]/65">
          Want more after your result? The optional full report scores every area, explains what it means for you and gives you a
          step-by-step plan: {STRIPE_PRODUCTS["premium-report"].displayPrice}, one payment, 7-day refund.
        </p>
      </div>
    </aside>
  );
}
