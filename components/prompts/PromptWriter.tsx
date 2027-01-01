"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import CopyButton from "@/components/share/CopyButton";
import ResultShare from "@/components/share/ResultShare";
import { MAX_INPUT, MIN_SLOTS, WRITER_QUESTIONS, filledCount, type SlotId, type WriterAnswers } from "@/lib/prompts/questions";
import { KIND_LABEL, TONES, TONE_EMOJI, TONE_LABEL, type PromptKind, type Tone } from "@/lib/prompts/tones";
import type { FreePreview, PackAnswer, PromptPack, WriterResult } from "@/lib/prompts/types";
import { PRICE, priceOf } from "@/lib/pricing";
import { countStep } from "@/lib/funnelCount";
import { currentVia } from "@/lib/creators";
import { trackCheckoutClick, trackPaywallView, trackQuizComplete, trackQuizHalfway, trackQuizStart, trackResultView } from "@/lib/track";
import { CANDY, display, sticker, stickerStatic } from "@/lib/ui/sticker";

/**
 * THE HINGE PROMPT WRITER (Dec 18, 2026): twelve quick questions, one per
 * screen, then three answers written from hers for free and the whole
 * Prompt Pack (priced in lib/pricing.ts). The words come from /api/prompts
 * (lib/prompts/engine.ts, server only), so nothing paid is in this file.
 *
 * Her answers stay in this browser (localStorage), so after paying on Stripe
 * she comes back to her pack without answering again. They are sent to the
 * server only to write the answers, and are not stored there.
 */

const KEY = "oc_prompts_v1";
const QUIZ = "hinge-prompts";
const TOTAL = WRITER_QUESTIONS.length;
const PRICE_LABEL = priceOf("promptPack");
const KINDS: PromptKind[] = ["about", "starter", "want"];

interface Saved {
  answers: WriterAnswers;
  done: boolean;
}

const EMPTY: WriterAnswers = { slots: {} };

function load(): Saved | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Saved;
    return s && typeof s === "object" && s.answers && typeof s.answers === "object" ? { answers: { ...EMPTY, ...s.answers, slots: { ...(s.answers.slots ?? {}) } }, done: Boolean(s.done) } : null;
  } catch {
    return null;
  }
}

function save(s: Saved) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // Private mode: it still works, it just won't remember her answers.
  }
}

function Count({ text }: { text: string }) {
  const n = text.length;
  return <span className={`text-[12px] font-black ${n > 150 ? "text-red-600" : "text-[#1A1033]/50"}`}>{n}/150</span>;
}

function AnswerCard({ prompt, text, note, bg = "#FFFFFF" }: { prompt: string; text: string; note?: string; bg?: string }) {
  return (
    <li className={`rounded-[20px] p-4 ${stickerStatic}`} style={{ backgroundColor: bg }}>
      <p className="text-[12px] font-black uppercase tracking-wider text-[#1A1033]/60 mb-1">{prompt}</p>
      <p className="text-[17px] font-semibold leading-snug text-[#1A1033]">{text}</p>
      {note && <p className="text-[13px] font-semibold text-[#1A1033]/60 mt-2">{note}</p>}
      <div className="flex items-center justify-between gap-3 mt-3">
        <Count text={text} />
        <CopyButton text={text} />
      </div>
    </li>
  );
}

export default function PromptWriter() {
  const [answers, setAnswers] = useState<WriterAnswers>(EMPTY);
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState("");
  const [phase, setPhase] = useState<"questions" | "loading" | "result">("questions");
  const [result, setResult] = useState<WriterResult | null>(null);
  const [error, setError] = useState("");
  const [hint, setHint] = useState("");
  const [seed, setSeed] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const started = useRef(false);
  const halfway = useRef(false);
  const focusNext = useRef(false);

  const q = WRITER_QUESTIONS[step];

  const fetchResult = useCallback(async (a: WriterAnswers, s: number, fresh: boolean) => {
    setPhase("loading");
    setError("");
    try {
      const res = await fetch("/api/prompts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: a, seed: s }),
      });
      const json = (res.headers.get("content-type") ?? "").includes("application/json");
      if (!json) throw new Error("The writer only works on oopscupid.com. Open www.oopscupid.com/hinge-prompts to use it.");
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Something went wrong. Please try again.");
      setResult(data as WriterResult);
      setPhase("result");
      if (fresh) trackResultView(QUIZ, a.humour ?? "warm");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
      setPhase("questions");
    }
  }, []);

  // Back from Stripe, or back another day: her answers are still here, so is her result.
  // (Read after the first render: localStorage doesn't exist on the server.)
  useEffect(() => {
    const s = load();
    if (!s) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnswers(s.answers);
    if (s.done && filledCount(s.answers) >= MIN_SLOTS) void fetchResult(s.answers, 0, false);
  }, [fetchResult]);

  // Moving to a question puts what she already wrote for it back in the box.
  const goTo = (n: number, a: WriterAnswers = answers, focus = false) => {
    const target = WRITER_QUESTIONS[n];
    setDraft(target?.kind === "text" ? (a.slots[target.id] ?? "") : "");
    focusNext.current = focus;
    setStep(n);
  };

  useEffect(() => {
    if (focusNext.current && q?.kind === "text") {
      focusNext.current = false;
      inputRef.current?.focus();
    }
  }, [q]);

  const update = (next: WriterAnswers) => {
    setAnswers(next);
    save({ answers: next, done: false });
    if (!started.current) {
      started.current = true;
      trackQuizStart(QUIZ);
    }
  };

  const submit = (a: WriterAnswers) => {
    if (filledCount(a) < MIN_SLOTS) {
      const firstEmpty = WRITER_QUESTIONS.findIndex((x) => x.kind === "text" && !(a.slots[x.id] ?? "").trim());
      setHint(`Answer at least ${MIN_SLOTS} of the questions so I have something to write from.`);
      if (firstEmpty >= 0) goTo(firstEmpty, a, true);
      return;
    }
    setHint("");
    save({ answers: a, done: true });
    trackQuizComplete(QUIZ, TOTAL);
    setSeed(0);
    void fetchResult(a, 0, true);
  };

  const advance = (a: WriterAnswers) => {
    const nextStep = step + 1;
    if (!halfway.current && nextStep >= Math.floor(TOTAL / 2)) {
      halfway.current = true;
      trackQuizHalfway(QUIZ, TOTAL);
    }
    if (nextStep >= TOTAL) return submit(a);
    goTo(nextStep, a, true);
  };

  const pick = (id: "looking" | "humour", value: string) => {
    const next = { ...answers, [id]: value } as WriterAnswers;
    update(next);
    advance(next);
  };

  const next = () => {
    if (q.kind !== "text") return;
    const slots = { ...answers.slots };
    const v = draft.trim();
    if (v) slots[q.id as SlotId] = v.slice(0, MAX_INPUT);
    else delete slots[q.id as SlotId];
    const a = { ...answers, slots };
    update(a);
    advance(a);
  };

  const edit = () => {
    setResult(null);
    setPhase("questions");
    goTo(2);
    save({ answers, done: false });
  };

  const shuffle = () => {
    const s = seed + 1;
    setSeed(s);
    void fetchResult(answers, s, false);
  };

  return (
    <div id="writer" className={`rounded-[28px] bg-white p-5 md:p-6 scroll-mt-24 text-[#1A1033] ${stickerStatic}`}>
      {phase === "questions" && q && (
        <>
          <div className="flex items-center justify-between text-[12px] font-black uppercase tracking-wider text-[#1A1033]/60">
            <span>
              Question {step + 1} of {TOTAL}
            </span>
            <span>About 3 minutes</span>
          </div>
          <div className="h-2 rounded-full bg-[#1A1033]/10 mt-2" aria-hidden>
            <div className="h-2 rounded-full bg-[#FF4FA3] transition-all" style={{ width: `${Math.round((step / TOTAL) * 100)}%` }} />
          </div>
          <h2 className="text-[24px] leading-tight mt-4 mb-3" style={display}>
            {q.title}
          </h2>

          {q.kind === "pick" && (
            <div className="grid gap-3">
              {q.options.map((o, i) => (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => pick(q.id, o.value)}
                  aria-pressed={answers[q.id] === o.value}
                  className={`rounded-[18px] px-4 py-3 text-left text-[17px] font-black ${sticker}`}
                  style={{ backgroundColor: answers[q.id] === o.value ? "#FF4FA3" : CANDY[i % CANDY.length], color: answers[q.id] === o.value ? "#FFFFFF" : "#1A1033" }}
                >
                  <span className="mr-2" aria-hidden>
                    {o.emoji}
                  </span>
                  {o.label}
                </button>
              ))}
            </div>
          )}

          {q.kind === "text" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                next();
              }}
            >
              <label htmlFor={`slot-${q.id}`} className="block text-[15px] font-black mb-1.5">
                {q.lead}
              </label>
              <input
                id={`slot-${q.id}`}
                ref={inputRef}
                value={draft}
                maxLength={MAX_INPUT}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={q.placeholder}
                enterKeyHint={step === TOTAL - 1 ? "done" : "next"}
                autoComplete="off"
                className="w-full rounded-[16px] border-[2.5px] border-[#1A1033] bg-[#FFF4FA] px-4 py-3 text-[17px] font-semibold placeholder:text-[#1A1033]/35 focus:outline-none focus:ring-4 focus:ring-[#FF4FA3]/30"
              />
              <div className="flex justify-end mt-1">
                <span className="text-[12px] font-bold text-[#1A1033]/45">
                  {draft.length}/{MAX_INPUT}
                </span>
              </div>
              <p className="text-[13px] font-black text-[#1A1033]/60 mb-2">Stuck? Tap one, then make it yours:</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {q.chips.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setDraft(c);
                      inputRef.current?.focus();
                    }}
                    className="rounded-full bg-[#FFF8EC] border-2 border-[#1A1033] px-3 py-1.5 text-[13px] font-bold text-left"
                  >
                    {c}
                  </button>
                ))}
              </div>
              {hint && (
                <p role="alert" className="text-[14px] font-black text-[#C2185B] mb-3">
                  {hint}
                </p>
              )}
              <div className="flex items-center justify-between gap-3">
                <button type="button" onClick={() => goTo(Math.max(0, step - 1))} className="text-[14px] font-black underline underline-offset-2 text-[#1A1033]/70">
                  Back
                </button>
                <button type="submit" className={`rounded-full bg-[#FF4FA3] text-white px-6 py-3 text-[16px] font-black ${sticker}`}>
                  {step === TOTAL - 1 ? "Write my answers ✍️" : draft.trim() ? "Next" : "Skip"}
                </button>
              </div>
            </form>
          )}

          {q.kind === "pick" && step > 0 && (
            <button type="button" onClick={() => goTo(step - 1)} className="mt-4 text-[14px] font-black underline underline-offset-2 text-[#1A1033]/70">
              Back
            </button>
          )}
          {error && (
            <p role="alert" className="mt-4 text-[14px] font-black text-[#C2185B]">
              {error}
            </p>
          )}
          <p className="mt-5 text-[12px] font-semibold text-[#1A1033]/50">We use your answers once, to write your prompts, and don&apos;t keep them.</p>
        </>
      )}

      {phase === "loading" && (
        <div className="py-10 text-center" role="status">
          <p className="text-[22px]" style={display}>
            Writing your answers ✍️
          </p>
          <p className="text-[14px] font-semibold text-[#1A1033]/60 mt-1">One second.</p>
        </div>
      )}

      {phase === "result" && result?.kind === "preview" && <Preview result={result} answers={answers} onEdit={edit} />}
      {phase === "result" && result?.kind === "pack" && <Pack pack={result} onEdit={edit} onShuffle={shuffle} />}
    </div>
  );
}

function VibeCard({ vibe }: { vibe: { title: string; line: string } }) {
  return (
    <div className={`rounded-[22px] bg-[#C9B6FF] p-5 mb-6 ${stickerStatic}`}>
      <p className="text-[12px] font-black uppercase tracking-wider text-[#1A1033]/70">Your profile vibe</p>
      <p className="text-[30px] leading-tight my-1" style={display}>
        {vibe.title}
      </p>
      <p className="text-[15px] font-bold text-[#1A1033]/80">{vibe.line}</p>
    </div>
  );
}

function BestThree({ best, title }: { best: PackAnswer[]; title: string }) {
  return (
    <section className="mb-6">
      <h3 className="text-[22px] leading-tight mb-1" style={display}>
        {title}
      </h3>
      <p className="text-[14px] font-semibold text-[#1A1033]/65 mb-3">Hinge shows three prompts. These cover you, a conversation starter and what you want.</p>
      <ul className="space-y-3">
        {best.map((b, i) => (
          <AnswerCard key={b.slug} prompt={b.prompt} text={b.text} note={b.why} bg={i === 1 ? "#FFF8EC" : "#FFFFFF"} />
        ))}
      </ul>
    </section>
  );
}

const REASONS: { id: string; label: string }[] = [
  { id: "price", label: "The price" },
  { id: "unsure", label: "Not sure it's worth it" },
  { id: "fun", label: "Just looking around" },
  { id: "trust", label: "Not sure I trust it" },
];

function Preview({ result, answers, onEdit }: { result: FreePreview; answers: WriterAnswers; onEdit: () => void }) {
  const { counts, prompts } = result.locked;
  const more = counts.answers - result.best.length;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [declined, setDeclined] = useState<"no" | "asking" | "thanks">("no");
  const payRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  // Seen, not just rendered: the card's first pixel, then the button at least half in view.
  useEffect(() => {
    const pay = payRef.current;
    const cta = ctaRef.current;
    if (!pay || !cta || typeof IntersectionObserver === "undefined") return;
    let paySeen = false;
    let ctaSeen = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          if (e.target === pay && !paySeen) {
            paySeen = true;
            trackPaywallView(QUIZ, answers.humour ?? "warm", PRICE.promptPack);
          }
          if (e.target === cta && !ctaSeen && e.intersectionRatio >= 0.5) {
            ctaSeen = true;
            countStep("paywall_cta_seen", QUIZ);
          }
        }
      },
      { threshold: [0, 0.5] }
    );
    io.observe(pay);
    io.observe(cta);
    return () => io.disconnect();
  }, [answers.humour]);

  const checkout = async () => {
    setBusy(true);
    setError("");
    trackCheckoutClick(QUIZ, "prompt-pack");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sku: "prompt-pack", returnTo: "/hinge-prompts#writer", via: currentVia() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.url) throw new Error(data?.error ?? "Checkout is unavailable right now. Please try again.");
      window.location.href = data.url;
      // Stay busy while the browser leaves for Stripe; give up after a few seconds.
      await new Promise((r) => setTimeout(r, 5000));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout is unavailable right now. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const shown = prompts.slice(0, 10);

  return (
    <>
      <VibeCard vibe={result.vibe} />
      <a href="#prompt-pack" className={`mb-5 flex min-h-12 items-center justify-center rounded-full bg-[#FFE68A] px-3 py-2 text-center font-black text-[#1A1033] ${sticker}`}>
        See my Prompt Pack · {PRICE_LABEL} ↓
      </a>
      <BestThree best={result.best} title="Your 3 best answers, free" />

      <section id="prompt-pack" ref={payRef} className={`scroll-mt-24 rounded-[24px] bg-[#FFF8EC] p-5 mb-6 ${stickerStatic}`} aria-labelledby="pack-title">
        <p className="text-[12px] font-black uppercase tracking-wider text-[#1A1033]/60">💘 The Prompt Pack · {PRICE_LABEL}</p>
        <h3 id="pack-title" className="text-[24px] leading-tight my-1" style={display}>
          These are 3 of the {counts.answers} answers I wrote from your words
        </h3>
        <p className="text-[15px] font-bold text-[#1A1033]/75 mb-3">Get all of them, so you can pick the ones that sound most like you, plus what you need once you match:</p>
        <ul className="space-y-2 text-[15px] font-semibold mb-4">
          <li>
            ✍️ <strong>{more} more answers</strong> across {counts.prompts} prompts, in funny, flirty and sincere versions
          </li>
          {counts.openers > 0 && (
            <li>
              💬 <strong>{counts.openers} openers</strong> to send when you match, built from your answers
            </li>
          )}
          {counts.bios > 0 && (
            <li>
              📝 <strong>{counts.bios} bios</strong> for Tinder and Bumble
            </li>
          )}
          <li>
            🔀 <strong>Shuffle</strong> to try other wordings
          </li>
        </ul>
        {shown.length > 0 && (
          <div className="mb-4">
            <p className="text-[12px] font-black uppercase tracking-wider text-[#1A1033]/55 mb-2">Prompts in your pack</p>
            <div className="flex flex-wrap gap-1.5">
              {shown.map((p) => (
                <span key={p} className="rounded-full bg-white border-2 border-[#1A1033]/20 px-2.5 py-1 text-[12px] font-bold">
                  🔒 {p}
                </span>
              ))}
              {prompts.length > shown.length && <span className="px-1 py-1 text-[12px] font-black text-[#1A1033]/60">and {prompts.length - shown.length} more</span>}
            </div>
          </div>
        )}
        <button ref={ctaRef} type="button" onClick={checkout} disabled={busy} className={`w-full rounded-full bg-[#FF4FA3] text-white py-4 text-[18px] font-black disabled:opacity-70 ${sticker}`}>
          {busy ? "Opening secure checkout..." : `Get my Prompt Pack · ${PRICE_LABEL}`}
        </button>
        <p className="text-center text-[13px] font-black mt-2">One payment, no subscription · <span className="whitespace-nowrap">7-day refund</span></p>
        <p className="text-center text-[12px] font-semibold text-[#1A1033]/60 mt-1">You pay on Stripe&apos;s secure page, then come straight back here with your pack open. About a minute.</p>
        {error && (
          <p role="alert" className="text-center text-[14px] font-black text-[#C2185B] mt-2">
            {error}
          </p>
        )}
        <div className="text-center mt-3">
          {declined === "no" && (
            <button type="button" onClick={() => setDeclined("asking")} className="text-[13px] font-bold underline underline-offset-2 text-[#1A1033]/60">
              No thanks
            </button>
          )}
          {declined === "asking" && (
            <div>
              <p className="text-[14px] font-black mb-2">What stopped you?</p>
              <div className="flex flex-wrap justify-center gap-2">
                {REASONS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      countStep(`nobuy_${r.id}`, QUIZ);
                      setDeclined("thanks");
                    }}
                    className="rounded-full bg-white border-2 border-[#1A1033] px-3 py-1.5 text-[13px] font-bold"
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          {declined === "thanks" && <p className="text-[13px] font-bold text-[#1A1033]/60">Thanks, that helps. Your three answers are yours to keep.</p>}
        </div>
        <p className="text-center text-[12px] font-semibold text-[#1A1033]/55 mt-3">
          Bought it on another phone?{" "}
          <Link href="/restore" className="underline underline-offset-2 font-black">
            Restore it
          </Link>
        </p>
      </section>

      <ResultShare quiz="Hinge Prompt Writer" quizPath="/hinge-prompts" title={`My Hinge vibe: ${result.vibe.title}`} className="mb-5" />
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-black">
        <button type="button" onClick={onEdit} className="underline underline-offset-2">
          Change my answers
        </button>
        <Link href="/hinge-profile-roast" className="underline underline-offset-2">
          Roast my current prompts 🔥
        </Link>
      </div>
    </>
  );
}

function Pack({ pack, onEdit, onShuffle }: { pack: PromptPack; onEdit: () => void; onShuffle: () => void }) {
  const [tone, setTone] = useState<Tone>(pack.tone);
  const { counts } = pack;
  return (
    <>
      <VibeCard vibe={pack.vibe} />
      <h2 className="text-[28px] leading-tight mb-1" style={display}>
        Your Prompt Pack
      </h2>
      <p className="text-[15px] font-bold text-[#1A1033]/75 mb-4">
        {counts.answers} answers across {counts.prompts} prompts, {counts.openers} openers and {counts.bios} bios, all written from your words.
      </p>
      <button type="button" onClick={onShuffle} className={`rounded-full bg-[#FFE68A] px-5 py-2.5 text-[15px] font-black mb-6 ${sticker}`}>
        🔀 Shuffle for new versions
      </button>

      <BestThree best={pack.best} title="Start with these three" />

      <div role="tablist" aria-label="Tone" className="flex gap-2 mb-4 sticky top-2 z-10">
        {TONES.map((tn) => (
          <button
            key={tn}
            type="button"
            role="tab"
            aria-selected={tone === tn}
            onClick={() => setTone(tn)}
            className={`flex-1 rounded-full px-3 py-2 text-[14px] font-black border-[2.5px] border-[#1A1033] ${tone === tn ? "bg-[#1A1033] text-white" : "bg-white text-[#1A1033]"}`}
          >
            {TONE_EMOJI[tn]} {TONE_LABEL[tn]}
          </button>
        ))}
      </div>

      {KINDS.map((kind) => {
        const list = pack.prompts.filter((p) => p.kind === kind);
        if (!list.length) return null;
        return (
          <section key={kind} className="mb-7">
            <h3 className="text-[22px] leading-tight mb-3" style={display}>
              {KIND_LABEL[kind]}
            </h3>
            <ul className="space-y-3">
              {list.map((p) => {
                const tn = p.answers[tone] ? tone : TONES.find((x) => p.answers[x])!;
                const note = tn !== tone ? `Only a ${TONE_LABEL[tn].toLowerCase()} version fits your answers here.` : undefined;
                const twoTruths = p.slug === "two-truths-and-a-lie" ? "Swap the lie if it happens to be true for you." : undefined;
                return <AnswerCard key={p.slug} prompt={p.prompt} text={p.answers[tn]!} note={note ?? twoTruths} />;
              })}
            </ul>
          </section>
        );
      })}

      {pack.openers.length > 0 && (
        <section className="mb-7">
          <h3 className="text-[22px] leading-tight mb-1" style={display}>
            Openers for when you match
          </h3>
          <p className="text-[14px] font-semibold text-[#1A1033]/65 mb-3">Send one as your first message, or with a like.</p>
          <ul className="space-y-3">
            {pack.openers.map((o) => (
              <AnswerCard key={o} prompt="Opener" text={o} bg="#FFF4FA" />
            ))}
          </ul>
        </section>
      )}

      {pack.bios.length > 0 && (
        <section className="mb-7">
          <h3 className="text-[22px] leading-tight mb-3" style={display}>
            Bios for other apps
          </h3>
          <ul className="space-y-3">
            {pack.bios.map((b) => (
              <li key={b.label} className={`rounded-[20px] bg-white p-4 ${stickerStatic}`}>
                <p className="text-[12px] font-black uppercase tracking-wider text-[#1A1033]/60 mb-1">{b.label}</p>
                <p className="text-[16px] font-semibold leading-snug">{b.text}</p>
                <div className="flex items-center justify-between gap-3 mt-3">
                  <span className="text-[12px] font-black text-[#1A1033]/50">{b.text.length} characters</span>
                  <CopyButton text={b.text} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <ResultShare quiz="Hinge Prompt Writer" quizPath="/hinge-prompts" title={`My Hinge vibe: ${pack.vibe.title}`} className="mb-5" />
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-black">
        <button type="button" onClick={onEdit} className="underline underline-offset-2">
          Change my answers
        </button>
        <Link href="/hinge-profile-roast" className="underline underline-offset-2">
          Roast my current prompts 🔥
        </Link>
      </div>
    </>
  );
}
