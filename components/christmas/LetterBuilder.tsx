"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Printer } from "lucide-react";
import CopyButton from "@/components/share/CopyButton";
import { sticker, stickerStatic, display } from "@/lib/ui/sticker";
import { trackQuizStart, trackQuizComplete } from "@/lib/track";
import type { Who } from "@/lib/seo/christmas";

type Tone = "sweet" | "funny" | "deep";

const tidy = (s: string) => s.trim().replace(/[.!\s]+$/, "");

/** Builds the letter from her answers. Nothing leaves the page. */
function writeLetter(o: { name: string; from: string; tone: Tone; first: boolean; distance: boolean; memory: string; love: string; wish: string }): string {
  const name = tidy(o.name) || "my love";
  const from = tidy(o.from);
  const memory = tidy(o.memory);
  const love = tidy(o.love);
  const wish = tidy(o.wish);
  const lines: string[] = [];
  if (o.tone === "funny") {
    lines.push(`Dear ${name},`);
    lines.push(`Congratulations: you've survived ${o.first ? "your first Christmas with me" : "another year of me"}. As a reward, you've won this letter. It cannot be returned.`);
    if (memory) lines.push(`Highlight of the year: ${memory}. Never forget.`);
    if (love) lines.push(`Something I'd never admit in public: I love the way you ${love}.`);
    if (o.distance) lines.push("Being apart this Christmas is rubbish. I'm counting the days, and saving you some of the chocolates. Some.");
    lines.push(wish ? `Next year's plan: ${wish}. And more snacks.` : "Next year's plan: more of us, and more snacks.");
    lines.push("Merry Christmas. You're stuck with me.");
  } else if (o.tone === "deep") {
    lines.push(`${name},`);
    lines.push(
      `I don't always say the big things out loud, so I'm writing them down. ${o.first ? "This is our first Christmas, and it already feels like the start of something I'll be grateful for for a long time." : "Every Christmas with you teaches me a bit more about what love really looks like."}`
    );
    if (memory) lines.push(`When I think about this year, I think about ${memory}. That's when I knew how much you mean to me.`);
    if (love) lines.push(`I love the way you ${love}. You probably don't even notice you do it.`);
    if (o.distance) lines.push("Being apart this Christmas hurts more than I let on. But the distance has only made me surer about us.");
    lines.push(`${wish ? `Next year, I want us to ${wish}. ` : ""}Thank you for loving me the way you do.`);
    lines.push("Merry Christmas. All my love, always,");
  } else {
    lines.push(`Dear ${name},`);
    lines.push(`Merry Christmas, my love. ${o.first ? "It's our first Christmas together, and I already know it's my favourite one." : "Another Christmas with you, and somehow I love you more than I did last year."}`);
    if (memory) lines.push(`My favourite moment with you this year was ${memory}. I think about it more than you'd guess.`);
    if (love) lines.push(`I love the way you ${love}. It's the little things, and you're full of them.`);
    if (o.distance) lines.push("I hate that we're apart this Christmas, but you're with me in every carol and every fairy light.");
    lines.push(`${wish ? `Next year, I can't wait to ${wish}. ` : "I can't wait to see what next year brings for us. "}Whatever happens, I'm glad it's with you.`);
    lines.push("Merry Christmas. I love you.");
  }
  if (from) lines.push(from);
  return lines.join("\n\n");
}

/**
 * THE FREE CHRISTMAS LETTER BUILDER: six short answers become a whole
 * letter she can copy, print or send. Everything happens in her browser.
 */
export default function LetterBuilder({ who }: { who: Who }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [tone, setTone] = useState<Tone>("sweet");
  const [first, setFirst] = useState(false);
  const [distance, setDistance] = useState(false);
  const [memory, setMemory] = useState("");
  const [love, setLove] = useState("");
  const [wish, setWish] = useState("");
  const [shown, setShown] = useState(false);
  const letter = useMemo(() => writeLetter({ name, from, tone, first, distance, memory, love, wish }), [name, from, tone, first, distance, memory, love, wish]);
  const them = who === "boyfriend" ? "him" : "her";
  const field = "w-full rounded-2xl border-[2.5px] border-[#1A1033] px-4 py-3 text-[16px] font-bold text-[#1A1033] outline-none focus:bg-[#FFF4FA]";
  const label = "block text-[14px] font-black text-[#1A1033] mb-1.5";

  return (
    <div id="letter-builder" className="scroll-mt-24">
      <style>{`@media print { body * { visibility: hidden !important; } .oc-print-letter, .oc-print-letter * { visibility: visible !important; } .oc-print-letter { position: absolute; inset: 0; padding: 48px; box-shadow: none !important; border: 0 !important; } }`}</style>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setShown(true);
          trackQuizComplete(`xmas-letter-${who}`, 6);
          setTimeout(() => document.getElementById("your-letter")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
        }}
        onFocus={() => {
          if (!name && !memory) trackQuizStart(`xmas-letter-${who}`);
        }}
        className={`rounded-[26px] bg-white p-5 md:p-6 space-y-4 ${stickerStatic}`}
      >
        <p className="text-[24px] leading-tight text-[#1A1033]" style={display}>Write my letter ✍️</p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="lb-name" className={label}>{who === "boyfriend" ? "His" : "Her"} name</label>
            <input id="lb-name" value={name} onChange={(e) => setName(e.target.value.slice(0, 30))} className={field} autoComplete="off" />
          </div>
          <div>
            <label htmlFor="lb-from" className={label}>Your name</label>
            <input id="lb-from" value={from} onChange={(e) => setFrom(e.target.value.slice(0, 30))} className={field} autoComplete="given-name" />
          </div>
        </div>
        <fieldset>
          <legend className={label}>Tone</legend>
          <div className="grid grid-cols-3 gap-2">
            {(["sweet", "funny", "deep"] as Tone[]).map((t) => (
              <button key={t} type="button" onClick={() => setTone(t)} aria-pressed={tone === t} className={`min-h-[48px] rounded-2xl font-black text-[15px] ${tone === t ? "bg-[#FF4FA3] text-white" : "bg-white text-[#1A1033]"} ${sticker}`}>
                {t === "sweet" ? "💗 Sweet" : t === "funny" ? "😂 Funny" : "🥹 Deep"}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-bold text-[#1A1033]">
          <label className="inline-flex items-center gap-2"><input type="checkbox" checked={first} onChange={(e) => setFirst(e.target.checked)} className="w-5 h-5 accent-[#FF4FA3]" /> Our first Christmas</label>
          <label className="inline-flex items-center gap-2"><input type="checkbox" checked={distance} onChange={(e) => setDistance(e.target.checked)} className="w-5 h-5 accent-[#FF4FA3]" /> We&apos;re apart this year</label>
        </div>
        <div>
          <label htmlFor="lb-memory" className={label}>A moment from this year you loved</label>
          <input id="lb-memory" value={memory} onChange={(e) => setMemory(e.target.value.slice(0, 140))} placeholder="e.g. the night we got lost looking for that restaurant" className={field} />
        </div>
        <div>
          <label htmlFor="lb-love" className={label}>Finish this: &quot;I love the way you…&quot;</label>
          <input id="lb-love" value={love} onChange={(e) => setLove(e.target.value.slice(0, 140))} placeholder="e.g. always text to check I got home safe" className={field} />
        </div>
        <div>
          <label htmlFor="lb-wish" className={label}>Finish this: &quot;Next year, I can&apos;t wait to…&quot;</label>
          <input id="lb-wish" value={wish} onChange={(e) => setWish(e.target.value.slice(0, 140))} placeholder="e.g. finally take that trip to the coast" className={field} />
        </div>
        <button type="submit" className={`w-full min-h-[58px] rounded-2xl bg-[#FF4FA3] text-white font-black text-lg ${sticker}`}>
          ✍️ Write my letter
        </button>
        <p className="text-[12px] font-bold text-[#1A1033]/55 text-center">Free. Nothing you type leaves this page.</p>
      </form>

      {shown && (
        <div id="your-letter" className="mt-6 scroll-mt-24">
          <div className={`oc-print-letter rounded-[26px] bg-[#FFFDF7] p-6 md:p-8 ${stickerStatic}`}>
            <p className="whitespace-pre-line text-[17px] leading-relaxed font-semibold text-[#1A1033]" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
              {letter}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <CopyButton text={letter} label="Copy the letter" />
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-full bg-white border-2 border-[#1A1033] text-[#1A1033] px-3 py-1.5 text-[12px] font-black">
              <Printer className="w-3.5 h-3.5" /> Print or save as PDF
            </button>
          </div>
          <p className="text-[14px] font-bold text-[#1A1033]/70 mt-4">
            Edit anything that doesn&apos;t sound like you, then handwrite it in a card if you can. Want to give {them} something to open as well?{" "}
            <Link href="/gift-quiz" className="underline font-black text-[#1A1033]">Make a free gift quiz about you 🎁</Link>
          </p>
        </div>
      )}
    </div>
  );
}
