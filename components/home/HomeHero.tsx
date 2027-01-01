"use client";

import { tileBadge } from "@/lib/quizzes/tickGames";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackHomeClick } from "@/lib/track";
import { priceOf } from "@/lib/pricing";
import { QUICK_TESTS } from "@/lib/quizzes/tickTests";
import ContinueCard from "./ContinueCard";

/**
 * HOMEPAGE HERO, built for the phone and for TikTok.
 *
 * Since Dec 8 the first screen leads with the four 12-question quizzes
 * (docs/growth/PANEL.md, second audit): short, the searches women make, and
 * each has a next step. Each tile says what comes after the free result, and
 * only what that quiz's own page sells: a breakdown on the two serious ones,
 * the 2-player challenge and The Owner's Manual on the joke ones. The long tests
 * sit in a "Go deeper" row under them; games and 40-second tests are in
 * FunBand, further down.
 *
 * The look is "sticker" style: candy colours, thick ink outlines, hard
 * offset shadows that press in when tapped, a scrolling ticker and a few
 * tilted cards. It reads as playful and tappable, which is the register of
 * the women in their twenties arriving from TikTok, where the previous
 * muted slate-and-cream looked like a clinic. Motion is decorative only and
 * switches off for anyone who has asked their phone to reduce motion.
 *
 * No time claims on the full tests: several run to a hundred questions.
 * Only the forty-second tests say forty seconds, which is true.
 */

const INK = "#1A1033";

const CANDY = ["#FFD1E8", "#C9B6FF", "#FFE68A", "#B8F2D8", "#FFC9A8", "#BDE3FF", "#FFB3C7", "#D9F99D"];

/** The sticker look: ink outline and a hard shadow that presses in on tap. */
const sticker =
  "border-[2.5px] border-[#1A1033] shadow-[4px_4px_0_#1A1033] active:shadow-[1px_1px_0_#1A1033] active:translate-x-[3px] active:translate-y-[3px] transition-all duration-100";

/**
 * The four quizzes the homepage leads with: 12 questions, about 2 or 3
 * minutes and a free result. Each line under "The full breakdown adds" is in
 * that quiz's own paywall list (lib/funnel/quizzes). A joke quiz sells no
 * breakdown (lib/pricing.ts), so its tile lists what its result page does:
 * free things, and the price beside the one that isn't.
 */
const AFTER = "After your free result";
const FLAGSHIP = [
  {
    href: "/is-my-boyfriend-stupid",
    emoji: "🙄",
    title: "Is my boyfriend dumb, or just playing dumb?",
    meta: "12 real moments · about 2 min",
    adds: AFTER,
    deeper: [`His printable Owner’s Manual · ${priceOf("ownersManual")}`, "Send him the same 12 questions for free", `Compare & Roast after you both play · ${priceOf("compare")}`],
  },
  {
    href: "/is-my-friend-a-pick-me",
    emoji: "💅",
    title: "Is my friend a pick-me?",
    meta: "12 real moments · about 2 min",
    adds: AFTER,
    deeper: ["Post your result as a story card", "Send a friend the same 12 questions", `Compare & Roast after you both play · ${priceOf("compare")}`],
  },
  {
    href: "/is-he-avoidant",
    emoji: "🥶",
    title: "Is he avoidant, or just not interested?",
    meta: "12 real moments · about 3 min",
    deeper: ["What his pattern looks like in your answers", "A 7-day test to see if he steps up", "What to text, word for word"],
  },
  {
    href: "/is-he-a-mamas-boy",
    emoji: "👩‍👦",
    title: "Is he a mama's boy, or just close to his mom?",
    meta: "12 real moments · about 2 min",
    deeper: ["Your verdict on 4 fronts, with receipts", "A calm 7-day plan, no ultimatums", "What to say on Day 3, word for word"],
  },
];

/** The long tests, one row under the four: for when she wants the whole picture. */
const DEEPER = [
  { href: "/attachment-style-quiz", emoji: "🧠", title: "What's my attachment style?", meta: "92 questions · about 12 min" },
  { href: "/is-he-cheating", emoji: "🕵️‍♀️", title: "Is he cheating, or am I overthinking?", meta: "100 questions · about 13 min" },
  { href: "/is-he-manipulative", emoji: "🚩", title: "Is he manipulating me?", meta: "20 questions · about 4 min" },
];

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-[#FFF4FA]">
      {/* Floating colour blobs behind everything. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="oc-float absolute -top-16 -left-20 w-72 h-72 rounded-full bg-[#FF4FA3]/30 blur-3xl" />
        <div className="oc-float-slow absolute top-40 -right-24 w-80 h-80 rounded-full bg-[#9B7BFF]/30 blur-3xl" />
        <div className="oc-float absolute bottom-0 left-10 w-64 h-64 rounded-full bg-[#FFB36B]/30 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(#1A103322_1px,transparent_1px)] [background-size:18px_18px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 pt-8 pb-12 md:pt-14 md:pb-16">
        <div className="flex justify-center gap-2 mb-3 flex-wrap">
          {["✨ free result", "🤫 private", "⚡ no sign-up"].map((c, i) => (
            <span
              key={c}
              className={`rounded-full bg-white px-3 py-1 text-[12px] font-black text-[#1A1033] border-2 border-[#1A1033] ${i === 1 ? "rotate-2" : i === 0 ? "-rotate-2" : ""}`}
            >
              {c}
            </span>
          ))}
        </div>

        <h1
          className="text-center text-[44px] leading-[0.98] md:text-[72px] tracking-tight text-[#1A1033] mb-3"
          style={{ fontFamily: "var(--font-nunito), system-ui, sans-serif", fontWeight: 900, letterSpacing: "-0.03em" }}
        >
          {/* What the page is, in the words people search: part of the H1 so Google and chatbots read it. */}
          <span className="mb-3 block text-[13px] md:text-[15px] font-black uppercase tracking-[0.16em] text-[#E8358C]">
            Free relationship quizzes
          </span>
          Is it{" "}
          <span className="relative inline-block">
            <span className="absolute inset-x-[-4px] bottom-[6%] h-[42%] bg-[#FF4FA3]/45 -rotate-1 rounded-md" />
            <span className="relative">him</span>
          </span>
          , or is it{" "}
          <span className="relative inline-block">
            <span className="absolute inset-x-[-4px] bottom-[6%] h-[42%] bg-[#FFD84D] rotate-1 rounded-md" />
            <span className="relative">you?</span>
          </span>{" "}
          <span className="inline-block oc-wiggle">👀</span>
        </h1>
        <p className="text-center text-[16px] md:text-[19px] font-bold text-[#1A1033]/75 mb-8 max-w-2xl mx-auto">
          Pick your question and get your result free. Want more? Turn it into a printable gift for {priceOf("ownersManual")} or get a seven-day plan for {priceOf("tactical")}.
        </p>

        <div id="home-tests" className="grid gap-4 md:grid-cols-2">
          {FLAGSHIP.map((t, i) => (
            <Link
              key={t.href}
              href={t.href}
              onClick={() => trackHomeClick(`flagship:${t.href.slice(1)}`)}
              className={`group flex flex-col rounded-[26px] bg-white p-5 md:p-6 ${sticker}`}
              style={{ color: INK }}
            >
              <span className="flex items-start gap-3 mb-3">
                <span
                  className="shrink-0 w-12 h-12 rounded-2xl border-2 border-[#1A1033] flex items-center justify-center text-2xl"
                  style={{ backgroundColor: CANDY[i % CANDY.length] }}
                  aria-hidden="true"
                >
                  {t.emoji}
                </span>
                <span className="min-w-0">
                  <span className="block text-[20px] md:text-[22px] font-black leading-tight">{t.title}</span>
                  <span className="block text-[13px] font-bold text-[#1A1033]/60 mt-1">{t.meta} · free result</span>
                </span>
              </span>
              <span className="block text-[12px] font-black text-[#FF4FA3] mb-1.5">{t.adds ?? `Full breakdown · ${priceOf("tactical")}`}</span>
              <span className="block space-y-1 mb-4 flex-1">
                {t.deeper.map((d) => (
                  <span key={d} className="flex gap-2 text-[15px] font-semibold leading-snug">
                    <span aria-hidden="true">✓</span>
                    <span>{d}</span>
                  </span>
                ))}
              </span>
              <span className="self-start inline-flex items-center gap-2 rounded-full bg-[#FF4FA3] text-white px-5 py-2.5 font-black text-[15px] border-2 border-[#1A1033]">
                Get my answer <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={3} />
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-8 mb-3 text-[13px] font-black uppercase tracking-wider text-[#1A1033]/70">Go deeper: the longer tests</p>
        <div className="grid gap-3 md:grid-cols-3">
          {DEEPER.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              onClick={() => trackHomeClick(`deeper:${t.href.slice(1)}`)}
              className={`flex items-center gap-3 rounded-[20px] bg-white p-3.5 ${sticker}`}
              style={{ color: INK }}
            >
              <span className="shrink-0 w-10 h-10 rounded-xl border-2 border-[#1A1033] bg-[#FFF4FA] flex items-center justify-center text-xl" aria-hidden="true">
                {t.emoji}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] font-black leading-tight">{t.title}</span>
                <span className="block text-[12px] font-bold text-[#1A1033]/60 mt-0.5">{t.meta} · free result</span>
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={3} />
            </Link>
          ))}
        </div>

        {/* Back again? Her count so far and the next one she hasn't done. */}
        <div className="mt-6">
          <ContinueCard />
        </div>

        <div className="flex justify-center gap-3 mt-6 flex-wrap">
          <Link
            href="/quizzes"
            onClick={() => trackHomeClick("all")}
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#FFE68A] px-4 py-2 text-[14px] font-black text-[#1A1033] ${sticker}`}
          >
            All the tests <ArrowRight className="w-4 h-4" strokeWidth={3} />
          </Link>
          <Link
            href="/workbook"
            onClick={() => trackHomeClick("programmes")}
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#B8F2D8] px-4 py-2 text-[14px] font-black text-[#1A1033] ${sticker}`}
          >
            📓 The programmes <ArrowRight className="w-4 h-4" strokeWidth={3} />
          </Link>
          <Link
            href="/guides"
            onClick={() => trackHomeClick("guides")}
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#C9B6FF] px-4 py-2 text-[14px] font-black text-[#1A1033] ${sticker}`}
          >
            📖 The guides <ArrowRight className="w-4 h-4" strokeWidth={3} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * Further down the homepage: the games, the 40-second tests and the
 * quizzes people send to friends. Kept for fun and sharing, no longer
 * the first thing anyone sees.
 */
export function FunBand() {
  const quick = QUICK_TESTS.filter((t) => t.slug !== "flag-runner").slice(0, 8);
  return (
    <section className="bg-[#FFF4FA] py-14 md:py-20 border-y-[2.5px] border-[#1A1033]">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-[30px] md:text-[40px] text-[#1A1033] mb-2 leading-tight" style={{ fontFamily: "var(--font-nunito), system-ui, sans-serif", fontWeight: 900, letterSpacing: "-0.03em" }}>
          Just for fun
        </h2>
        <p className="text-[16px] md:text-[18px] font-bold text-[#1A1033]/70 mb-6">40-second tests, games, and quizzes to send to your friends or to him.</p>
        <div className="grid grid-cols-2 gap-3 mb-5">
          {[
            { href: "/gift-quiz", key: "knowme-gift", bg: "#FFE68A", tag: "🎁 send as a gift", label: "🎄 Make a quiz as a Christmas gift" },
            { href: "/free-personalized-christmas-gift", key: "xmas-hub", bg: "#B8F2D8", tag: "🎄 free", label: "✍️ Christmas letters, messages and free gifts" },
            { href: "/how-well-do-you-know-me", key: "knowme-bestie", bg: "#C9B6FF", tag: "📤 send to friends", label: "👯 How well do your friends know you?" },
            { href: "/how-well-does-your-boyfriend-know-you", key: "knowme-boyfriend", bg: "#FFB3C7", tag: "📤 send to him", label: "💘 How well does he know you?" },
          ].map((x) => (
            <Link
              key={x.href}
              href={x.href}
              onClick={() => trackHomeClick(x.key)}
              className={`rounded-[22px] p-3.5 min-h-[112px] flex flex-col justify-between ${x.key === "knowme-gift" || x.key === "xmas-hub" ? "col-span-2" : ""} ${sticker}`}
              style={{ backgroundColor: x.bg, color: INK }}
            >
              <span className="self-start rounded-full bg-[#1A1033] text-white px-2 py-0.5 text-[10px] font-black uppercase tracking-wider">{x.tag}</span>
              <span className="text-[16px] font-black leading-tight mt-2">{x.label}</span>
            </Link>
          ))}
        </div>
        <div className="-mx-4 px-4 mb-5 flex gap-3 overflow-x-auto snap-x snap-mandatory pt-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {quick.map((t, i) => (
            <Link
              key={t.slug}
              href={`/${t.slug}`}
              onClick={() => trackHomeClick(t.slug)}
              className={`snap-start shrink-0 w-[44%] sm:w-[30%] md:w-[22%] rounded-[22px] p-3.5 flex flex-col justify-between min-h-[132px] ${sticker}`}
              style={{ backgroundColor: CANDY[i % CANDY.length], color: INK }}
            >
              <span className="w-10 h-10 rounded-full bg-white border-2 border-[#1A1033] flex items-center justify-center text-xl" aria-hidden="true">
                {t.emoji}
              </span>
              <span className="text-[15px] font-black leading-tight mt-2">{t.short}</span>
              <span className="mt-2 self-start rounded-full bg-[#1A1033] text-white px-2 py-0.5 text-[10px] font-black uppercase tracking-wider">
                {tileBadge(t.slug, t.fun)}
              </span>
            </Link>
          ))}
        </div>
        <div className="flex gap-3 flex-wrap">
          <Link href="/games" onClick={() => trackHomeClick("games")} className={`inline-flex items-center gap-1.5 rounded-full bg-[#B8F2D8] px-4 py-2 text-[14px] font-black text-[#1A1033] ${sticker}`}>
            🎮 All the games <ArrowRight className="w-4 h-4" strokeWidth={3} />
          </Link>
          <Link href="/daily" onClick={() => trackHomeClick("daily")} className={`inline-flex items-center gap-1.5 rounded-full bg-[#FFE68A] px-4 py-2 text-[14px] font-black text-[#1A1033] ${sticker}`}>
            📅 Today&apos;s challenge <ArrowRight className="w-4 h-4" strokeWidth={3} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * A bar pinned to the bottom of the phone screen once the tiles have
 * scrolled away, so a visitor reading further down is never more than
 * one tap from starting a test. Hidden on desktop and while the tiles
 * are still visible, where it would only repeat them.
 */
export function StickyTestBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = document.getElementById("home-tests");
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-[140%]"}`}
      aria-hidden={!show}
    >
      <Link
        href="/is-he-avoidant"
        tabIndex={show ? 0 : -1}
        onClick={() => trackHomeClick("sticky")}
        className={`flex items-center justify-center gap-2 w-full rounded-2xl bg-gradient-to-r from-[#FF4FA3] to-[#FF9A4D] text-white font-black text-[17px] py-4 ${sticker}`}
      >
        Is he avoidant? Free test <ArrowRight className="w-5 h-5" strokeWidth={3} />
      </Link>
    </div>
  );
}
