"use client";

import React, { useEffect, useRef, useState } from "react";
import { cardBlob, saveCard, shareLink, type Card } from "@/lib/share/storyCard";
import { challengePath, cleanName, type CompareMode } from "@/lib/compare";
import { croEvent } from "@/lib/analytics";
import { trackShare } from "@/lib/track";

/**
 * The buttons that sit above the fold on a fun result (Dec 17, 2026):
 *   📸 Save story card     a 9:16 PNG receipt (1:1 one link below), straight to the share sheet
 *   💌 Send to partner      ┐ comedy quizzes: a challenge link with her answers in it,
 *   ⚔️ Challenge a friend   ┘ the start of the $2.99 Compare & Roast
 *   💬 Send it to a friend  other quizzes: the quiz link with a line to send
 *
 * Both PNGs are drawn as soon as the result shows, so the tap opens the share
 * sheet straight away (Safari refuses one that isn't straight from a tap).
 */

const NAME_KEY = "oc:name";

export default function StoryCardBar({
  card,
  slug,
  quizName,
  challengeVs,
  extraButton,
  className = "",
}: {
  card: Card;
  slug: string;
  /** "Is my girlfriend dumb?", used in the prewritten message. */
  quizName: string;
  /** Her encoded answers: shows the two challenge buttons (comedy quizzes only). */
  challengeVs?: string;
  /** Replaces "Send to a Friend" (the 2-player card uses it for "Send it back"). */
  extraButton?: { label: string; onClick: () => void };
  className?: string;
}) {
  const [story, setStory] = useState<Blob | null>(null);
  const [square, setSquare] = useState<Blob | null>(null);
  const [thumb, setThumb] = useState<string>("");
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const key = JSON.stringify(card);
  const urlRef = useRef("");

  useEffect(() => {
    try {
      // Read from the device after mount: the server renders without it.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setName(localStorage.getItem(NAME_KEY) ?? "");
    } catch {
      /* private mode */
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await document.fonts?.ready;
      } catch {
        /* draw with whatever font is there */
      }
      const [s, q] = await Promise.all([cardBlob(card, "story"), cardBlob(card, "square")]);
      if (cancelled) return;
      setStory(s);
      setSquare(q);
      if (s) {
        const u = URL.createObjectURL(s);
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        urlRef.current = u;
        setThumb(u);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
  }, []);

  const flash = (s: string) => {
    setNote(s);
    window.setTimeout(() => setNote(""), 3500);
  };

  const save = async (size: "story" | "square") => {
    const blob = size === "story" ? story : square;
    if (!blob) return;
    const r = await saveCard(blob, `oopscupid-${slug}${card.kind === "duo" ? "-vs" : ""}${size === "square" ? "-square" : ""}.png`);
    if (r !== "cancelled") {
      croEvent("share_card_downloaded", slug, { extra: { size, card: card.kind } });
      flash(r === "shared" ? "Ready to post ✓" : "Saved to your downloads ✓");
    }
  };

  const challenge = async (mode: CompareMode) => {
    if (!challengeVs) return;
    const url = `${window.location.origin}${challengePath(slug, challengeVs, name, mode)}`;
    const text =
      mode === "partner"
        ? `I just took “${quizName}” about us. Take it too and let's see how many answers we disagree on 👀`
        : `I just took “${quizName}”. Bet you can't match my answers 😏`;
    const r = await shareLink(text, url);
    if (r === "shared" || r === "copied") {
      croEvent("challenge_link_shared", slug, { extra: { mode } });
      if (r === "copied") flash("Link copied, paste it to them ✓");
    } else if (r === "failed") flash("Couldn't open sharing on this device.");
  };

  const plain = async () => {
    const url = `${window.location.origin}/${slug}`;
    const r = await shareLink(`I just took “${quizName}” and I feel very seen. Your turn:`, url);
    if (r === "shared" || r === "copied") {
      trackShare(slug, "text");
      if (r === "copied") flash("Link copied ✓");
    }
  };

  const btn =
    "flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-xl border-[2.5px] border-[#1A1033] px-2 text-[15px] font-black leading-tight shadow-[3px_3px_0_#1A1033] transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#1A1033] disabled:opacity-60";

  return (
    <div className={`print:hidden ${className}`} data-testid="story-card-bar">
      <div className="flex items-stretch gap-3">
        <button
          type="button"
          onClick={() => save("story")}
          disabled={!story}
          aria-label="Save story card"
          className="relative w-[84px] shrink-0 overflow-hidden rounded-lg border-[2.5px] border-[#1A1033] bg-[#FF6F7D] shadow-[3px_3px_0_#1A1033]"
        >
          {thumb ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={thumb} alt="Your story card" className="h-full w-full object-cover" />
          ) : (
            <span className="block h-full min-h-[148px] animate-pulse bg-[#FFB3D1]" />
          )}
        </button>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <button type="button" onClick={() => save("story")} disabled={!story} className={`${btn} bg-[#FF4FA3] text-white`}>
            📸 Save Story Card
          </button>
          {challengeVs ? (
            <>
              <button type="button" onClick={() => challenge("partner")} className={`${btn} bg-[#FFE68A] text-[#1A1033]`}>
                💌 Send to Partner
              </button>
              <button type="button" onClick={() => challenge("friend")} className={`${btn} bg-white text-[#1A1033]`}>
                ⚔️ Challenge a Friend
              </button>
            </>
          ) : extraButton ? (
            <button type="button" onClick={extraButton.onClick} className={`${btn} bg-[#FFE68A] text-[#1A1033]`}>
              {extraButton.label}
            </button>
          ) : (
            <button type="button" onClick={plain} className={`${btn} bg-[#FFE68A] text-[#1A1033]`}>
              💬 Send to a Friend
            </button>
          )}
        </div>
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] font-bold text-[#1A1033]/70">
        <button type="button" onClick={() => save("square")} disabled={!square} className="underline underline-offset-2">
          Square size for the feed
        </button>
        {challengeVs && (
          <label className="flex items-center gap-1.5">
            <span>Sign your link:</span>
            <input
              value={name}
              onChange={(e) => {
                const v = cleanName(e.target.value) || "";
                setName(e.target.value.slice(0, 16));
                try {
                  localStorage.setItem(NAME_KEY, v);
                } catch {
                  /* private mode */
                }
              }}
              placeholder="your name"
              maxLength={16}
              autoComplete="given-name"
              className="w-[104px] rounded-md border-2 border-[#1A1033]/30 bg-white px-2 py-0.5 text-[14px] font-bold text-[#1A1033] outline-none focus:border-[#FF4FA3]"
            />
          </label>
        )}
      </div>
      {challengeVs && (
        <p className="mt-2 text-[13px] font-semibold leading-snug text-[#1A1033]/70">A challenge link carries your answers, so you two can compare them.</p>
      )}
      {note && (
        <p role="status" className="mt-2 text-sm font-black text-[#1A1033]">
          {note}
        </p>
      )}
    </div>
  );
}
