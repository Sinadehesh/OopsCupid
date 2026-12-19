"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import ResultShare from "@/components/share/ResultShare";
import { HINGE_MAX, roastProfile, type RoastResult } from "@/lib/prompts/roast";
import { trackQuizComplete, trackQuizStart, trackResultView } from "@/lib/track";
import { CANDY, display, sticker, stickerStatic } from "@/lib/ui/sticker";

/**
 * THE HINGE PROFILE ROAST (Dec 18, 2026): paste up to three prompt answers,
 * get a score out of 10 and a fix for each problem. Scored in the browser by
 * lib/prompts/roast.ts: nothing she pastes leaves her phone.
 */

const QUIZ = "hinge-profile-roast";
const DEFAULTS = ["Typical Sunday", "Two truths and a lie", "I'm looking for"];

export default function ProfileRoast({ prompts }: { prompts: string[] }) {
  const [rows, setRows] = useState(DEFAULTS.map((p) => ({ prompt: prompts.includes(p) ? p : prompts[0], answer: "" })));
  const [result, setResult] = useState<RoastResult | null>(null);
  const started = useRef(false);
  const top = useRef<HTMLDivElement>(null);

  const set = (i: number, patch: Partial<{ prompt: string; answer: string }>) => {
    if (!started.current && patch.answer) {
      started.current = true;
      trackQuizStart(QUIZ);
    }
    setRows((r) => r.map((row, j) => (j === i ? { ...row, ...patch } : row)));
  };

  const roast = () => {
    const r = roastProfile(rows);
    if (!r) return;
    setResult(r);
    trackQuizComplete(QUIZ, rows.filter((x) => x.answer.trim()).length);
    trackResultView(QUIZ, r.score <= 4 ? "low" : r.score <= 6 ? "mid" : r.score <= 8 ? "good" : "great");
    setTimeout(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const filled = rows.some((r) => r.answer.trim());

  return (
    <div ref={top} id="roast" className={`rounded-[28px] bg-white p-5 md:p-6 scroll-mt-24 text-[#1A1033] ${stickerStatic}`}>
      {!result && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            roast();
          }}
        >
          <h2 className="text-[24px] leading-tight mb-1" style={display}>
            Paste your Hinge answers
          </h2>
          <p className="text-[14px] font-semibold text-[#1A1033]/65 mb-4">One, two or all three. It runs on your phone, so nothing you paste is sent anywhere.</p>
          <div className="space-y-4">
            {rows.map((row, i) => (
              <div key={i} className="rounded-[20px] p-4 border-[2.5px] border-[#1A1033]" style={{ backgroundColor: CANDY[i % CANDY.length] }}>
                <label htmlFor={`prompt-${i}`} className="block text-[12px] font-black uppercase tracking-wider text-[#1A1033]/70 mb-1">
                  Prompt {i + 1}
                </label>
                <select
                  id={`prompt-${i}`}
                  value={row.prompt}
                  onChange={(e) => set(i, { prompt: e.target.value })}
                  className="w-full rounded-[12px] border-2 border-[#1A1033] bg-white px-3 py-2 text-[15px] font-bold mb-2"
                >
                  {prompts.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                  <option value="Another prompt">Another prompt</option>
                </select>
                <label htmlFor={`answer-${i}`} className="sr-only">
                  Your answer to prompt {i + 1}
                </label>
                <textarea
                  id={`answer-${i}`}
                  value={row.answer}
                  maxLength={300}
                  rows={2}
                  onChange={(e) => set(i, { answer: e.target.value })}
                  placeholder="Your answer, exactly as it is on your profile"
                  className="w-full rounded-[12px] border-2 border-[#1A1033] bg-white px-3 py-2 text-[16px] font-semibold placeholder:text-[#1A1033]/35 focus:outline-none focus:ring-4 focus:ring-[#FF4FA3]/30"
                />
                <p className={`text-right text-[12px] font-black ${row.answer.length > HINGE_MAX ? "text-red-600" : "text-[#1A1033]/50"}`}>
                  {row.answer.length}/{HINGE_MAX}
                </p>
              </div>
            ))}
          </div>
          <button type="submit" disabled={!filled} className={`w-full mt-5 rounded-full bg-[#FF4FA3] text-white py-4 text-[18px] font-black disabled:opacity-50 ${sticker}`}>
            Roast me 🔥
          </button>
        </form>
      )}

      {result && (
        <>
          <div className={`rounded-[22px] bg-[#FFE68A] p-5 mb-6 text-center ${stickerStatic}`}>
            <p className="text-[12px] font-black uppercase tracking-wider text-[#1A1033]/70">Your Hinge score</p>
            <p className="text-[64px] leading-none my-2" style={display}>
              {result.score}
              <span className="text-[28px]">/10</span>
            </p>
            <p className="text-[24px] leading-tight" style={display}>
              {result.verdict}
            </p>
            <p className="text-[15px] font-bold text-[#1A1033]/75 mt-1">{result.line}</p>
          </div>

          <ul className="space-y-4 mb-6">
            {result.rows.map((r, i) => (
              <li key={i} className={`rounded-[20px] bg-white p-4 ${stickerStatic}`}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[12px] font-black uppercase tracking-wider text-[#1A1033]/60">{r.prompt}</p>
                  <p className="text-[15px] font-black shrink-0">{r.score}/10</p>
                </div>
                <p className="text-[16px] font-semibold leading-snug my-2">&ldquo;{r.answer}&rdquo;</p>
                <ul className="space-y-2">
                  {r.notes.map((n, j) => (
                    <li key={j} className="text-[14px] font-semibold leading-snug">
                      <span aria-hidden>{n.good ? "✅ " : "🔥 "}</span>
                      {n.text}
                      {n.fix && <span className="block text-[#1A1033]/65 mt-0.5">Try: {n.fix}</span>}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <Link href="/hinge-prompts#writer" className={`block rounded-[24px] bg-[#FF4FA3] text-white p-5 mb-6 ${sticker}`}>
            <span className="text-[13px] font-black uppercase tracking-wider opacity-85">✍️ Free · about 3 minutes</span>
            <span className="block text-[24px] leading-tight my-1" style={display}>
              Get better ones, written from your own words
            </span>
            <span className="block text-[15px] font-bold opacity-90">Answer a few quick questions and the writer gives you three Hinge answers that sound like you.</span>
          </Link>

          <ResultShare quiz="Hinge Profile Roast" quizPath="/hinge-profile-roast" title={`My Hinge prompts scored ${result.score}/10`} className="mb-5" />
          <button type="button" onClick={() => setResult(null)} className="text-[14px] font-black underline underline-offset-2">
            Edit my answers and roast again
          </button>
        </>
      )}
    </div>
  );
}
