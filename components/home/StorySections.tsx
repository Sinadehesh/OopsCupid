"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { trackHomeClick } from "@/lib/track";
import { priceOf } from "@/lib/pricing";

/**
 * THE HOMEPAGE SALES STORY (Dec 6)
 *
 * The order follows the pattern the best-selling quiz and wellbeing sites
 * share (and Donald Miller's StoryBrand): the visitor is the hero, she has a
 * problem, we are the guide with a simple plan, and the page shows what life
 * looks like after. Persuasion here uses only the principles that work
 * without lying (Cialdini):
 *
 *  - Commitment: each problem card is a tap that says "this is me" and lands
 *    on the test for exactly that, so the first yes is small.
 *  - Reciprocity: the result is free and on screen before anything is sold.
 *  - Authority: the research behind the tests, named, not "experts say".
 *  - Liking and unity: her words, her 2am, no lecturing.
 *  - Scarcity: only the real kind. The Christmas band counts down to the
 *    actual date and disappears after it.
 *
 * Deliberately absent: invented testimonials, user counts we don't have,
 * fake timers, "was" prices. The site has no customers to quote yet, and
 * OopsCupid's own rule is no fake reviews, stats or urgency.
 */

const INK = "#1A1033";
const sticker =
  "border-[2.5px] border-[#1A1033] shadow-[4px_4px_0_#1A1033] active:shadow-[1px_1px_0_#1A1033] active:translate-x-[3px] active:translate-y-[3px] transition-all duration-100";

/** In her words, each one tied to the test that answers it. */
const PROBLEMS = [
  { line: "He's all in one weekend, then goes quiet for days.", test: "Avoidant, or not that into you?", href: "/is-he-avoidant", bg: "#BDE3FF" },
  { line: "His phone lives face down now. It never used to.", test: "Is he cheating, or am I overthinking?", href: "/is-he-cheating", bg: "#FFD1E8" },
  { line: "Every argument ends with you apologising, and you're not sure what for.", test: "Is he manipulating me?", href: "/is-he-manipulative", bg: "#FFE68A" },
  { line: "You've read his text five times and asked three friends what it means.", test: "What's my attachment style?", href: "/attachment-style-quiz", bg: "#C9B6FF" },
  { line: "Different name, different job, somehow the same guy again.", test: "Why do I pick bad guys?", href: "/why-do-i-pick-bad-guys", bg: "#B8F2D8" },
  { line: "Your friend makes you feel small, then says it was a joke.", test: "The toxic friend test", href: "/toxic-friend-test", bg: "#FFC9A8" },
];

export function ProblemSection() {
  return (
    <section className="bg-white py-12 md:py-20" aria-labelledby="problem-title">
      <div className="mx-auto max-w-5xl px-4">
        <p className="text-center text-[13px] font-black uppercase tracking-[0.18em] text-[#FF4FA3] mb-2">Sound familiar?</p>
        <h2 id="problem-title" className="text-center text-[30px] md:text-[44px] font-black leading-tight text-[#1A1033] mb-3">
          You don&apos;t need another opinion. You need to see the pattern.
        </h2>
        <p className="text-center text-[16px] md:text-[18px] font-bold text-[#1A1033]/70 max-w-2xl mx-auto mb-8">
          You&apos;re not crazy and you&apos;re not too much. Most of what keeps you up at night is a pattern, and a pattern can be checked. Tap the one that sounds like you.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              onClick={() => trackHomeClick(`problem:${p.href.slice(1)}`)}
              className={`group flex flex-col rounded-[22px] bg-white p-5 ${sticker}`}
              style={{ color: INK }}
            >
              <span className="block text-[18px] font-black leading-snug mb-4">&ldquo;{p.line}&rdquo;</span>
              <span
                className="mt-auto inline-flex items-center justify-between gap-2 rounded-xl border-2 border-[#1A1033] px-3 py-2 text-[14px] font-black"
                style={{ backgroundColor: p.bg }}
              >
                {p.test}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-center text-[14px] font-bold text-[#1A1033]/65 max-w-2xl mx-auto">
          You&apos;re far from the only one. In a national US survey, more than a third of adults described an anxious or avoidant attachment style (Mickelson, Kessler and Shaver, 1997).
        </p>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "1", title: "Pick your question", line: "Two minutes for the short quizzes, up to sixteen for the deepest tests. Answer about what you've actually seen." },
  { n: "2", title: "See your result, free", line: "It appears on screen straight away. No sign-up, no email, and your answers are deleted from our servers within 48 hours." },
  { n: "3", title: "Go deeper, only if you want", line: `On the funny quizzes, ${priceOf("compare")} lines your answers up against a friend's and roasts you both. On the serious ones, your own answers quoted back with word-for-word scripts, from ${priceOf("quickRead")}. One payment, no subscription.` },
];

export function PlanSection() {
  return (
    <section className="bg-[#FFF4FA] py-12 md:py-20" aria-labelledby="plan-title">
      <div className="mx-auto max-w-5xl px-4">
        <h2 id="plan-title" className="text-center text-[30px] md:text-[44px] font-black leading-tight text-[#1A1033] mb-8">
          How it works
        </h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="rounded-[22px] border-[2.5px] border-[#1A1033] bg-white p-5 shadow-[4px_4px_0_#1A1033]">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-[2.5px] border-[#1A1033] bg-[#FFE68A] text-[20px] font-black text-[#1A1033] mb-3">
                {s.n}
              </span>
              <h3 className="text-[20px] font-black text-[#1A1033] mb-1">{s.title}</h3>
              <p className="text-[15px] font-semibold leading-relaxed text-[#1A1033]/75">{s.line}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-center text-[14px] font-bold text-[#1A1033]/65 max-w-2xl mx-auto">
          The long tests are built on published research scales, such as the ECR-RS for attachment, rather than invented for a quiz.
        </p>
        <div className="mt-6 text-center">
          <a
            href="#home-tests"
            onClick={() => trackHomeClick("plan:find-my-test")}
            className={`inline-flex items-center gap-2 rounded-full bg-[#FF4FA3] px-8 py-4 text-[18px] font-black text-white ${sticker}`}
          >
            Find my test →
          </a>
        </div>
      </div>
    </section>
  );
}

const BEFORE = [
  "Reading his text five times before you reply",
  "Asking friends who only ever hear your side",
  "Wondering if you're overreacting, again",
  "Deciding on a gut feeling at 2am",
];
const AFTER = [
  "A clear read of the pattern, built from your own answers",
  "Knowing which part is him and which part is you",
  "The words to say next, written out",
  "A 7-day plan that tests it, instead of more guessing",
];

export function BeforeAfterSection() {
  return (
    <section className="bg-white py-12 md:py-20" aria-labelledby="after-title">
      <div className="mx-auto max-w-5xl px-4">
        <h2 id="after-title" className="text-center text-[30px] md:text-[44px] font-black leading-tight text-[#1A1033] mb-8">
          From guessing to knowing what to do next
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[22px] border-[2.5px] border-[#1A1033] bg-[#F3F0F7] p-5 md:p-6">
            <p className="text-[13px] font-black uppercase tracking-[0.16em] text-[#1A1033]/60 mb-3">Before</p>
            <ul className="space-y-3">
              {BEFORE.map((b) => (
                <li key={b} className="flex gap-3 text-[16px] font-bold text-[#1A1033]/70">
                  <span aria-hidden="true">😮‍💨</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[22px] border-[2.5px] border-[#1A1033] bg-[#B8F2D8] p-5 md:p-6 shadow-[4px_4px_0_#1A1033]">
            <p className="text-[13px] font-black uppercase tracking-[0.16em] text-[#1A1033] mb-3">After</p>
            <ul className="space-y-3">
              {AFTER.map((a) => (
                <li key={a} className="flex gap-3 text-[16px] font-black text-[#1A1033]">
                  <span aria-hidden="true">✅</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-5 text-center text-[14px] font-semibold text-[#1A1033]/60 max-w-2xl mx-auto">
          A quiz can&apos;t read anyone&apos;s mind. It shows the pattern in what you&apos;ve seen, which is usually what you need to decide what to do next.
        </p>
        <div className="mt-6 text-center">
          <a
            href="#home-tests"
            onClick={() => trackHomeClick("after:find-my-test")}
            className={`inline-flex items-center gap-2 rounded-full bg-[#FF4FA3] px-8 py-4 text-[18px] font-black text-white ${sticker}`}
          >
            Find my free test →
          </a>
        </div>
      </div>
    </section>
  );
}

/** Days until 25 December this year, or null outside the 15 Nov to 25 Dec window. */
function daysToChristmas(now: Date): number | null {
  const y = now.getFullYear();
  const christmas = new Date(y, 11, 25);
  const start = new Date(y, 10, 15);
  if (now < start || now >= new Date(y, 11, 26)) return null;
  const today = new Date(y, now.getMonth(), now.getDate());
  return Math.round((christmas.getTime() - today.getTime()) / 86400000);
}

/**
 * A real deadline, worked out on her phone so it's right on the day she
 * reads it, and gone after Christmas. Rendered only after mount: the page is
 * built ahead of time, so a server-side count would be days out of date.
 */
/**
 * The Hinge prompt writer (Dec 18, 2026): dating-app season peaks from New
 * Year to Valentine's Day, and the writer is free to try, so it gets a band
 * of its own under the hero. Ink on white, quieter than the Christmas band.
 */
export function HingeBand() {
  return (
    <section className="bg-[#FFF4FA] px-4 py-4" aria-label="Hinge prompt writer">
      <Link
        href="/hinge-prompts"
        onClick={() => trackHomeClick("hinge-band:hinge-prompts")}
        className="mx-auto flex max-w-5xl flex-col items-start gap-3 rounded-[22px] border-[2.5px] border-[#1A1033] bg-white p-4 text-[#1A1033] shadow-[4px_4px_0_#1A1033] sm:flex-row sm:items-center sm:justify-between"
      >
        <span>
          <span className="block text-[13px] font-black uppercase tracking-[0.16em]">💘 New · free</span>
          <span className="block text-[18px] md:text-[20px] font-black leading-snug">Stuck on your Hinge prompts? Get three written from your own words.</span>
        </span>
        <span className="shrink-0 rounded-full border-[2.5px] border-[#1A1033] bg-[#FF4FA3] px-5 py-2.5 text-[16px] font-black text-white">Write mine →</span>
      </Link>
    </section>
  );
}

/**
 * The way in to OopsCupid Private (Dec 22): until now the footer held the only
 * link to the site's five $249 kits, and nobody had visited them. It sits with
 * the other things to buy, in that line's own quieter look, and leads to the
 * free checks, not to a price.
 */
export function PrivateDoor() {
  return (
    <Link
      href="/private"
      onClick={() => trackHomeClick("private-door")}
      className="group mt-6 block rounded-3xl border-[2.5px] border-[#1A1033] bg-[#1B2233] p-7 text-white shadow-[4px_4px_0_#1A1033] transition-transform hover:-translate-y-1 md:p-9"
    >
      <span className="block text-[13px] font-semibold uppercase tracking-[0.16em] text-white/75">OopsCupid Private</span>
      <span className="mt-2 block max-w-2xl text-[27px] leading-[1.15] md:text-[34px]" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
        For the relationship questions money makes harder
      </span>
      <span className="mt-3 block max-w-2xl text-[17px] font-medium leading-relaxed text-white/85">
        You sold the company. You&apos;re marrying again. You&apos;re dating with money, thinking about separating, or you have far more than your partner does. Five free checks, about three minutes each, and nothing you answer leaves your device.
      </span>
      <span className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="inline-flex items-center gap-2 text-[17px] font-extrabold">
          Find my check <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </span>
        <span className="text-[15px] font-medium text-white/75">Kits to go with them: {priceOf("privateKit")} each, if you want one.</span>
      </span>
    </Link>
  );
}

export function ChristmasBand() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const t = setTimeout(() => setDays(daysToChristmas(new Date())), 0);
    return () => clearTimeout(t);
  }, []);
  if (days === null) return null;
  const when = days === 0 ? "It's Christmas Day" : days === 1 ? "1 day to Christmas" : `${days} days to Christmas`;
  return (
    <section className="bg-[#1A1033] px-4 py-5" aria-label="Christmas gift quiz">
      <Link
        href="/gift-quiz"
        onClick={() => trackHomeClick("xmas-band:gift-quiz")}
        className="mx-auto flex max-w-5xl flex-col items-start gap-3 rounded-[22px] border-[2.5px] border-white bg-[#FF4FA3] p-4 text-white sm:flex-row sm:items-center sm:justify-between"
      >
        <span>
          <span className="block text-[13px] font-black uppercase tracking-[0.16em]">🎄 {when}</span>
          <span className="block text-[18px] md:text-[20px] font-black leading-snug">
            The free gift that&apos;s all about you: a quiz they unwrap, with your note at the end.
          </span>
        </span>
        <span className="shrink-0 rounded-full border-[2.5px] border-[#1A1033] bg-white px-5 py-2.5 text-[16px] font-black text-[#1A1033]">
          Make one in a minute →
        </span>
      </Link>
    </section>
  );
}
