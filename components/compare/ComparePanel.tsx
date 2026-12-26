"use client";

import React, { useEffect, useRef, useState } from "react";
import CheckoutButton from "@/components/offers/CheckoutButton";
import StoryCardBar from "@/components/share/StoryCardBar";
import { BUCKET_OFFER, PRICE, priceOf } from "@/lib/pricing";
import { challengePath, clip, summarise, type Challenge, type CompareRow } from "@/lib/compare";
import { shareLink, type DuoCard } from "@/lib/share/storyCard";
import { croEvent } from "@/lib/analytics";
import { trackPaywallView } from "@/lib/track";

/**
 * COMPARE & ROAST on a result page (Dec 17, 2026): what the second player
 * sees after playing someone's challenge link.
 *
 *   free   "You two disagreed on 5 things, including Question #4", with the
 *          real side-by-side blurred below the $2.99 button
 *   paid   every answer side by side with the splits highlighted, a roast line
 *          for each split and the duo archetype (both from /api/compare, which
 *          checks the "<slug>:compare" cookie), and a 2-player story card
 *
 * Either way she can send her own answers back, so the first player can see
 * it too (and is the second chance to buy).
 */

interface Roast {
  summary: { same: number; total: number; disagreed: number };
  archetype: { emoji: string; name: string; line: string };
  stamp: string;
  lines: Record<number, string>;
  top: number[];
}

export default function ComparePanel({
  slug,
  quizName,
  kind,
  challenge,
  me,
  rows,
  cardRows,
  owned,
}: {
  slug: string;
  quizName: string;
  kind: "funnel" | "tick";
  /** The link she opened: the other person's answers, name and mode. */
  challenge: Challenge;
  /** Her own answers, encoded the same way. */
  me: string;
  /** Sender (a) vs her (b), every question, from the public quiz data. */
  rows: CompareRow[];
  /** The same rows as they may appear on a posted card (a quiz about a friend shows patterns, not quotes). */
  cardRows?: CompareRow[];
  owned: boolean;
}) {
  const them = challenge.name || "They";
  const themCol = challenge.name || "Them";
  const sum = summarise(rows);
  const mismatches = rows.filter((r) => !r.same);
  const [roast, setRoast] = useState<Roast | null>(null);
  const [failed, setFailed] = useState(false);
  const [note, setNote] = useState("");
  const ref = useRef<HTMLElement>(null);
  const returnTo = challengePath(slug, challenge.vs, challenge.name, challenge.mode);
  const offer = BUCKET_OFFER.pure_comedy;

  // The paywall counts as seen when it is actually on screen.
  useEffect(() => {
    if (owned || !ref.current || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        trackPaywallView(`/${slug}`, "compare", PRICE.compare);
        io.disconnect();
      }
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [owned, slug]);

  useEffect(() => {
    if (!owned) return;
    let cancelled = false;
    fetch("/api/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, vs: challenge.vs, me, n: challenge.name, m: challenge.mode === "partner" ? "p" : "f" }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (cancelled) return;
        if (d?.archetype) setRoast(d);
        else setFailed(true);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [owned, slug, challenge.vs, challenge.name, challenge.mode, me]);

  const sendBack = async () => {
    let myName = "";
    try {
      myName = localStorage.getItem("oc:name") ?? "";
    } catch {
      /* private mode */
    }
    const url = `${window.location.origin}${challengePath(slug, me, myName, challenge.mode)}`;
    const r = await shareLink(`I played your “${quizName}” link. Open this to see where we disagreed 👀`, url);
    if (r === "shared" || r === "copied") {
      croEvent("challenge_link_shared", slug, { extra: { mode: challenge.mode, back: true } });
      if (r === "copied") {
        setNote("Link copied, paste it to them ✓");
        window.setTimeout(() => setNote(""), 3500);
      }
    }
  };

  const shell = "rounded-[22px] border-[2.5px] border-[#1A1033] bg-white shadow-[5px_5px_0_#1A1033] print:hidden";

  if (owned && roast) {
    const card: DuoCard = {
      kind: "duo",
      quiz: quizName,
      names: [themCol, "You"],
      headline: `Agreed on ${roast.summary.same}/${roast.summary.total}`,
      rows: roast.top.map((n) => {
        const r = (cardRows ?? rows)[n - 1];
        return { n, a: clip(r.a, 46), b: clip(r.b, 46) };
      }),
      stamp: roast.stamp,
      link: `oopscupid.com/${slug}`,
    };
    return (
      <section ref={ref} className={`${shell} overflow-hidden`} aria-labelledby="compare-title" data-testid="compare-full">
        <div className="border-b-[2.5px] border-[#1A1033] bg-[#1A1033] px-5 py-3 text-white">
          <p className="text-[11px] font-black uppercase tracking-wider">
            ⚔️ {themCol} vs You · agreed on {roast.summary.same} of {roast.summary.total}
          </p>
        </div>
        <div className="p-5">
          <p className="text-[11px] font-black uppercase tracking-wider text-[#FF4FA3]">Your duo type</p>
          <h3 id="compare-title" className="mt-1 text-[1.7rem] font-black leading-tight">
            {roast.archetype.emoji} {roast.archetype.name}
          </h3>
          <p className="mt-2 font-semibold leading-snug">{roast.archetype.line}</p>
          <StoryCardBar card={card} slug={slug} quizName={quizName} className="mt-5" extraButton={{ label: "↩️ Send It Back", onClick: sendBack }} />
          <ol className="mt-6 space-y-3">
            {rows.map((r) => (
              <li
                key={r.n}
                className={`rounded-xl border-2 p-3.5 ${r.same ? "border-[#1A1033]/15 bg-[#F6F3FA]" : "border-[#FF4FA3] bg-[#FFF0F7]"}`}
              >
                <p className="text-[12px] font-black uppercase tracking-wider opacity-60">
                  #{r.n} · {r.same ? "same answer ✓" : "split 💥"}
                </p>
                <p className="mt-1 font-bold leading-snug">{r.prompt}</p>
                <div className="mt-2 grid grid-cols-2 gap-2 text-[14px] leading-snug">
                  <p>
                    <span className="block text-[11px] font-black uppercase opacity-60">{themCol}</span>
                    {r.a}
                  </p>
                  <p>
                    <span className="block text-[11px] font-black uppercase opacity-60">You</span>
                    {r.b}
                  </p>
                </div>
                {!r.same && roast.lines[r.n] && <p className="mt-2 text-[14px] font-bold italic text-[#B0186A]">{roast.lines[r.n]}</p>}
              </li>
            ))}
          </ol>
          {note && <p role="status" className="mt-3 text-sm font-black">{note}</p>}
        </div>
      </section>
    );
  }

  if (owned && !failed) {
    return (
      <p className={`${shell} p-5 font-black`} aria-live="polite">
        Lining your answers up side by side…
      </p>
    );
  }

  if (owned) {
    return (
      <p className={`${shell} p-5 font-black`} role="alert">
        You&apos;ve unlocked this, but the roast didn&apos;t load. Refresh the page to try again.
      </p>
    );
  }

  // The free teaser and the paywall.
  const first = sum.first;
  const preview = (mismatches.length ? mismatches : rows).slice(0, 3);
  return (
    <section ref={ref} className={`${shell} overflow-hidden`} aria-labelledby="compare-teaser" data-testid="compare-teaser">
      <div className="border-b-[2.5px] border-[#1A1033] bg-[#FFE68A] px-5 py-3">
        <p className="text-[11px] font-black uppercase tracking-wider">⚔️ {themCol} vs You</p>
      </div>
      <div className="p-5">
        <h3 id="compare-teaser" className="text-[1.45rem] font-black leading-tight">
          {sum.disagreed === 0
            ? `You two agreed on all ${sum.total}. Suspicious.`
            : `You two disagreed on ${sum.disagreed} ${sum.disagreed === 1 ? "thing" : "things"}, including ${kind === "funnel" ? "Question" : "item"} #${first!.n}.`}
        </h3>
        <CheckoutButton
          sku="compare"
          returnTo={returnTo}
          className="mt-4 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl border-[2.5px] border-[#1A1033] bg-[#BF1469] text-lg font-black text-white shadow-[4px_4px_0_#1A1033] transition-all active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#1A1033] disabled:opacity-70"
        >
          {offer.cta}
        </CheckoutButton>
        <p className="mt-2 text-center text-[13px] font-bold opacity-70">
          Every split side by side, your duo type and a 2-player story card. One payment · 7-day refund.
        </p>
        {first && <p className="mt-1.5 text-[15px] font-semibold opacity-75">#{first.n}: “{clip(first.prompt, 90)}”</p>}

        {/* A real preview of the paid side-by-side, blurred, right below the button. */}
        <div className="relative mt-4 overflow-hidden rounded-xl border-2 border-[#1A1033]/20" aria-hidden="true">
          <div className="pointer-events-none select-none space-y-2 p-3 blur-[5px]">
            {preview.map((r) => (
              <div key={r.n} className="rounded-lg bg-[#FFF0F7] p-2.5">
                <p className="text-[12px] font-black">#{r.n} {clip(r.prompt, 50)}</p>
                <div className="mt-1 grid grid-cols-2 gap-2 text-[13px]">
                  <p>{them}: {clip(r.a, 40)}</p>
                  <p>You: {clip(r.b, 40)}</p>
                </div>
                <p className="mt-1 text-[12px] font-bold italic">{them} went with one, you went with the other, and somebody is fibbing.</p>
              </div>
            ))}
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="rounded-full border-2 border-[#1A1033] bg-white px-3 py-1 text-[13px] font-black shadow-[2px_2px_0_#1A1033]">
              🔒 Side by side, roasted
            </span>
          </div>
        </div>

        <button type="button" onClick={sendBack} className="mt-3 block w-full text-center text-sm font-black underline underline-offset-4">
          ↩️ Send your answers back to {challenge.name || "them"}
        </button>
        {note && <p role="status" className="mt-2 text-center text-sm font-black">{note}</p>}
      </div>
    </section>
  );
}

/**
 * Player 1's side, where the breakdown paywall used to be on a comedy quiz:
 * what Compare & Roast is, and one tap to send the challenge. Sending is
 * free; the $2.99 is only asked once the other person has played.
 */
export function CompareInvite({ slug, quizName, vs }: { slug: string; quizName: string; vs: string }) {
  const [note, setNote] = useState("");
  const offer = BUCKET_OFFER.pure_comedy;
  const send = async () => {
    let name = "";
    try {
      name = localStorage.getItem("oc:name") ?? "";
    } catch {
      /* private mode */
    }
    const url = `${window.location.origin}${challengePath(slug, vs, name, "friend")}`;
    const r = await shareLink(`I just took “${quizName}”. Bet you can't match my answers 😏`, url);
    if (r === "shared" || r === "copied") {
      croEvent("challenge_link_shared", slug, { extra: { mode: "friend", from: "invite" } });
      if (r === "copied") {
        setNote("Link copied, paste it to them ✓");
        window.setTimeout(() => setNote(""), 3500);
      }
    }
  };
  if (!vs) return null;
  return (
    <section
      className="rounded-[22px] border-[2.5px] border-[#1A1033] bg-[#FFF8EC] p-5 shadow-[5px_5px_0_#1A1033] print:hidden"
      aria-labelledby="compare-invite"
      data-testid="compare-invite"
    >
      <p className="text-[11px] font-black uppercase tracking-wider text-[#FF4FA3]">2-player mode · {priceOf("compare")} after both play</p>
      <h3 id="compare-invite" className="mt-1 text-[1.45rem] font-black leading-tight">
        ⚔️ {offer.name}
      </h3>
      <p className="mt-2 font-semibold leading-snug">{offer.line}</p>
      <button
        type="button"
        onClick={send}
        className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-[2.5px] border-[#1A1033] bg-[#1A1033] text-lg font-black text-white shadow-[4px_4px_0_#FF4FA3] transition-all active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#FF4FA3]"
      >
        Send the challenge
      </button>
      <p className="mt-2 text-center text-[13px] font-bold opacity-70">
        Free to send. Pay only if you want the roast. 7-day refund.
      </p>
      {note && <p role="status" className="mt-2 text-center text-sm font-black">{note}</p>}
    </section>
  );
}
