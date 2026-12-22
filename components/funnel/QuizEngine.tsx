"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { CheckoutItem, ExtraSection, FaqItem, Playbook, PlanPreviewData, QuizDefinition, QuizOption, QuizResult, ScriptPack, ScriptPreviewData } from "@/lib/funnel/types";
import { planPreviewOf } from "@/lib/funnel/planPreview";
import { breakdownOf, fill, freeSampleOf, receiptOf, scoreOf, type Answers, type Breakdown, type Score } from "@/lib/funnel/scoring";
import { EmailModal, emailGiven, emailSkipped, markEmailSkipped } from "@/components/email/EmailPopup";
import { inUkOrEu } from "@/lib/ukEu";
import PriceTag from "@/components/offers/PriceTag";

/** Fill {A} {B} {C} {total} from the per-dimension counts (summed). */
function fillCounts(template: string, breakdown: Breakdown, total: number) {
  const c = breakdown.reduce((acc, b) => ({ A: acc.A + b.counts.A, B: acc.B + b.counts.B, C: acc.C + b.counts.C }), { A: 0, B: 0, C: 0 });
  return fill(template, c, total, 0, 0);
}

/** "The X Pack" reads as "the X Pack" mid-sentence. */
const midSentence = (name: string) => name.replace(/^The /, "the ");

/**
 * QuizEngine — renders any QuizDefinition:
 * intro → 12 questions → "analysing" beat → free result (+ share image) → breakdown paywall →
 * checkout modal with an opt-in order bump → unlocked breakdown, 7-day plan and scripts.
 *
 * Payments are not wired here. Pass `onCheckout(items, total)` to open Stripe / Lemon Squeezy /
 * Gumroad; pass `owned` (verified server-side after payment) to unlock. Answers live in localStorage
 * so the result survives the round trip to checkout.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const INK = "#1A1033";
const card = "rounded-2xl border-[2.5px] border-[#1A1033] bg-white shadow-[4px_4px_0_#1A1033]";
const pressable =
  "border-[2.5px] border-[#1A1033] shadow-[4px_4px_0_#1A1033] active:shadow-[1px_1px_0_#1A1033] active:translate-x-[3px] active:translate-y-[3px] transition-all duration-100";

// Every "pay" button. Pink, the site's main colour, and nothing else on the page is:
// it used to be the same yellow as the labels and boxes around it (1.17:1 on the cream
// card). White on this pink only passes contrast from 19px bold, so it never goes smaller.
const payButton = `flex min-h-[56px] w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-xl bg-[#FF4FA3] px-3 py-3 text-[20px] font-black leading-tight text-white disabled:opacity-70 ${pressable}`;

/** Site settings every part of the funnel needs: currency and where analytics events go. */
interface FunnelSettings {
  /** Shown before prices, e.g. "$". */
  symbol: string;
  /** ISO code sent with begin_checkout, e.g. "USD". */
  code: string;
  onEvent?: (event: string, params: Record<string, unknown>) => void;
}
const Settings = createContext<FunnelSettings>({ symbol: "$", code: "USD" });

function useMoney() {
  const { symbol } = useContext(Settings);
  return (n: number) => `${symbol}${n.toFixed(2)}`;
}

/** Analytics: every funnel event goes to GA4 (gtag) and to the host's own tracker. */
function useTrack() {
  const { onEvent } = useContext(Settings);
  return (event: string, params: Record<string, unknown> = {}) => {
    // A reload or the return trip from Stripe must not count the same view twice.
    if (event === "result_view" || event === "paywall_view" || event === "paywall_cta_seen") {
      try {
        const key = `funnel:seen:${event}:${String(params.quiz_id)}:${String(params.result_id)}`;
        if (sessionStorage.getItem(key)) return;
        sessionStorage.setItem(key, "1");
      } catch {
        /* private mode: count it */
      }
    }
    window.gtag?.("event", event, params);
    try {
      onEvent?.(event, params);
    } catch {
      /* analytics must never break the page */
    }
  };
}

function useBeginCheckout() {
  const { code } = useContext(Settings);
  return (items: CheckoutItem[]) => {
    const value = Math.round(items.reduce((s, i) => s + i.price, 0) * 100) / 100;
    window.gtag?.("event", "begin_checkout", {
      currency: code,
      value,
      items: items.map((i) => ({ item_id: i.item_id, item_name: i.item_name, price: i.price })),
    });
  };
}

/** Fisher–Yates with a seeded PRNG, so option order is random per visitor but stable on reload. */
function shuffled<T>(arr: T[], seed: number): T[] {
  const a = arr.slice();
  let s = seed || 1;
  const rand = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface Saved {
  answers: Answers;
  seed: number;
}

function load(key: string): Saved | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}
function save(key: string, value: Saved | null) {
  try {
    if (value) localStorage.setItem(key, JSON.stringify(value));
    else localStorage.removeItem(key);
  } catch {
    /* private mode: the quiz still works, it just won't survive a reload */
  }
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const t = document.createElement("textarea");
    t.value = text;
    document.body.appendChild(t);
    t.select();
    document.execCommand("copy");
    t.remove();
  }
}

export interface QuizEngineProps {
  quiz: QuizDefinition;
  /** Open your payment provider. Resolve when checkout has started (or finished). */
  onCheckout?: (items: CheckoutItem[], total: number) => void | Promise<void>;
  /** Show the paid breakdown (e.g. after a verified purchase). Same as owning `quiz.unlock.id`. */
  unlocked?: boolean;
  /** Product ids she has bought (verified server-side), e.g. ["boyfriend-scorecard"]. */
  owned?: string[];
  /** Canonical URL used in share text and on the share image. Defaults to the current page. */
  shareUrl?: string;
  /** Refund promise shown under the buy button. Only pass it if you will honour it. */
  guarantee?: string;
  /**
   * Turns on the email pop-up: it opens over a freshly finished result (skippable, never
   * gates it), and a small "Email me my result" link stays in the result card.
   * newsletter = she joins the list (outside the UK/EU that is what the pop-up offers;
   * inside, it is her own unticked box). Store only the email + result id, not answers.
   */
  onEmailCapture?: (email: string, opts: { newsletter: boolean; resultId: string; quizId: string }) => void | Promise<void>;
  /** Instant-access consent checkbox at checkout: "auto" = UK/EU time zones only (default). */
  consent?: "auto" | "always" | "never";
  /** Price symbol and ISO currency, default "$" / "USD". */
  currency?: { symbol: string; code: string };
  /** Also send funnel events to the host's analytics (GA4 gtag is always called). */
  onEvent?: (event: string, params: Record<string, unknown>) => void;
  /** Render the FAQ inside the engine (default true). Hosts that render it server-side pass false. */
  showFaq?: boolean;
  /** Paid content fetched from the server after an entitlement check. Falls back to quiz.playbooks / quiz.scriptPack. */
  content?: { playbooks?: Record<string, Playbook> | null; scriptPack?: ScriptPack | null };
  /** True while that content is being fetched. */
  contentPending?: boolean;
  /** Public peek at the script pack (scenario names and sample first lines), used when the pack itself isn't loaded. */
  scriptPreview?: ScriptPreviewData;
  /** Public peek at each result's 7-day plan (Day 1 in full, later days by title), shown on the paywall. */
  planPreview?: PlanPreviewData;
  /** A short line shown on the intro, e.g. that she already has access here. */
  notice?: string;
  /** Host content shown after the result and paywall, e.g. the matching programme offer. */
  afterResult?: React.ReactNode;
  /** Shown inside the result card, right under the verdict (above the fold): the story card and challenge buttons. Replaces the older share buttons. */
  renderTop?: (ctx: ResultContext) => React.ReactNode;
  /** Replaces the paywall and script upsell (a comedy quiz sells Compare & Roast, never the breakdown). */
  renderOffer?: (ctx: ResultContext) => React.ReactNode;
}

/** What a host slot gets to draw with. */
export interface ResultContext {
  answers: Answers;
  result: QuizResult;
  score: Score;
}

type Stage = "intro" | "questions" | "analysing" | "result";

export default function QuizEngine({
  quiz,
  onCheckout,
  unlocked = false,
  owned = [],
  shareUrl,
  guarantee,
  onEmailCapture,
  consent = "auto",
  currency,
  onEvent,
  showFaq = true,
  content,
  contentPending,
  scriptPreview,
  planPreview,
  notice,
  afterResult,
  renderTop,
  renderOffer,
}: QuizEngineProps) {
  const symbol = currency?.symbol ?? "$";
  const code = currency?.code ?? "USD";
  const settings = useMemo(() => ({ symbol, code, onEvent }), [symbol, code, onEvent]);
  return (
    <Settings.Provider value={settings}>
      <Engine
        quiz={quiz}
        onCheckout={onCheckout}
        unlocked={unlocked}
        owned={owned}
        shareUrl={shareUrl}
        guarantee={guarantee}
        onEmailCapture={onEmailCapture}
        consent={consent}
        showFaq={showFaq}
        content={content}
        contentPending={contentPending}
        scriptPreview={scriptPreview}
        planPreview={planPreview}
        notice={notice}
        afterResult={afterResult}
        renderTop={renderTop}
        renderOffer={renderOffer}
      />
    </Settings.Provider>
  );
}

function Engine({
  quiz,
  onCheckout,
  unlocked = false,
  owned = [],
  shareUrl,
  guarantee,
  onEmailCapture,
  consent = "auto",
  showFaq = true,
  content,
  contentPending = false,
  scriptPreview,
  planPreview,
  notice,
  afterResult,
  renderTop,
  renderOffer,
}: QuizEngineProps) {
  const track = useTrack();
  const playbooks = content?.playbooks ?? quiz.playbooks;
  const pack = content?.scriptPack ?? quiz.scriptPack;
  const preview = scriptPreview ?? (quiz.scriptPack ? previewFromPack(quiz.scriptPack) : undefined);
  const plans = planPreview ?? (quiz.playbooks ? planPreviewOf(quiz.playbooks) : undefined);
  const hasUnlock = unlocked || owned.includes(quiz.unlock.id);
  const hasScripts = owned.includes(quiz.orderBump.id);
  const storageKey = `quiz:${quiz.id}`;
  const [stage, setStage] = useState<Stage>("intro");
  const [answers, setAnswers] = useState<Answers>({});
  const [seed, setSeed] = useState(1);
  const [index, setIndex] = useState(0);
  const [checkoutOpen, setCheckoutOpen] = useState<false | "unlock" | "scripts">(false);
  // The email pop-up opens once, when a result she has just finished appears (not when
  // an old result is restored, e.g. coming back from Stripe).
  const [justFinished, setJustFinished] = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    if (stage !== "result" || !justFinished || !onEmailCapture) return;
    if (emailGiven() || emailSkipped()) return;
    // A short beat so the result appears first and shows behind the pop-up.
    const t = setTimeout(() => setEmailOpen(true), 700);
    return () => clearTimeout(t);
  }, [stage, justFinished, onEmailCapture]);

  const openEmail = () => setEmailOpen(true);
  const closeEmail = (sent: boolean) => {
    setEmailOpen(false);
    setJustFinished(false);
    if (sent) setEmailSent(true);
    else {
      markEmailSkipped();
      track("email_skip", { quiz_id: quiz.id });
    }
  };

  // Restore a finished or half-finished quiz (e.g. coming back from checkout).
  useEffect(() => {
    const saved = load(storageKey);
    if (!saved) return;
    // Restoring from localStorage has to wait for mount: the server renders the intro.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnswers(saved.answers);
    setSeed(saved.seed);
    const done = Object.keys(saved.answers).length;
    if (done >= quiz.questions.length) setStage("result");
    else if (done > 0) {
      setIndex(done);
      setStage("questions");
    }
  }, [storageKey, quiz.questions.length]);

  const start = () => {
    const s = Math.floor(Math.random() * 1e9) + 1;
    setSeed(s);
    setAnswers({});
    setIndex(0);
    setStage("questions");
    save(storageKey, { answers: {}, seed: s });
    track("quiz_start", { quiz_id: quiz.id });
  };

  const choose = (opt: QuizOption) => {
    const q = quiz.questions[index];
    const next = { ...answers, [q.id]: opt.key };
    setAnswers(next);
    save(storageKey, { answers: next, seed });
    if (index + 1 < quiz.questions.length) {
      setIndex(index + 1);
      if (index + 1 === Math.ceil(quiz.questions.length / 2)) track("quiz_progress", { quiz_id: quiz.id, step: index + 1 });
    } else {
      setStage("analysing");
      setJustFinished(true);
      track("quiz_complete", { quiz_id: quiz.id, questions: quiz.questions.length });
    }
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const back = () => {
    if (index === 0) return setStage("intro");
    setIndex(index - 1);
  };

  const retake = () => {
    save(storageKey, null);
    setJustFinished(false);
    setAnswers({});
    setIndex(0);
    setStage("intro");
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-8 text-[#1A1033] print:max-w-none print:py-0" style={{ color: INK }}>
      {stage === "intro" && <Intro quiz={quiz} notice={notice} onStart={start} />}
      {stage === "questions" && (
        <Question quiz={quiz} index={index} seed={seed} answers={answers} onChoose={choose} onBack={back} />
      )}
      {stage === "analysing" && <Analysing quiz={quiz} onDone={() => setStage("result")} />}
      {stage === "result" && (
        <Result
          quiz={quiz}
          answers={answers}
          unlocked={hasUnlock}
          hasScripts={hasScripts}
          playbooks={playbooks ?? undefined}
          pack={pack ?? undefined}
          preview={preview}
          plans={plans}
          contentPending={contentPending}
          shareUrl={shareUrl}
          guarantee={guarantee}
          onEmail={onEmailCapture && !emailSent ? openEmail : undefined}
          emailSent={emailSent}
          onBuy={() => setCheckoutOpen("unlock")}
          onBuyScripts={() => setCheckoutOpen("scripts")}
          onRetake={retake}
          renderTop={renderTop}
          renderOffer={renderOffer}
        />
      )}
      {stage === "result" && afterResult && <div className="mt-7 print:hidden">{afterResult}</div>}
      {showFaq && quiz.faq && quiz.faq.length > 0 && stage !== "questions" && stage !== "analysing" && <Faq items={quiz.faq} />}
      {emailOpen && onEmailCapture && stage === "result" && (
        <EmailModal
          heading={`${quiz.shareMode === "about-friend" ? "Her" : "Your"} result is ready 🎉`}
          askConsent={inUkOrEu()}
          onPrompt={() => track("email_prompt", { quiz_id: quiz.id })}
          onSubmit={async (email, newsletter) => {
            await onEmailCapture(email, { newsletter, resultId: scoreOf(quiz, answers).result.id, quizId: quiz.id });
            track("email_optin", { quiz_id: quiz.id, newsletter });
          }}
          onClose={closeEmail}
        />
      )}
      {checkoutOpen && (
        <CheckoutModal
          quiz={quiz}
          result={scoreOf(quiz, answers).result}
          mode={checkoutOpen}
          preview={preview}
          onClose={() => setCheckoutOpen(false)}
          onCheckout={onCheckout}
          needsConsent={consent === "always" || (consent === "auto" && inUkOrEu())}
          guarantee={guarantee}
        />
      )}
    </div>
  );
}

/* -------------------------------------------------------------- rating */

const RATINGS = [
  { id: "yes", label: "🎯 Spot on" },
  { id: "partly", label: "🤏 Partly" },
  { id: "no", label: "🙅 Nope" },
] as const;

/**
 * "Did we get it right?" One tap, counted as rate_yes / rate_partly / rate_no
 * (aggregate counts only). Panel, Dec 9: a real accuracy figure is the honest
 * version of a review; the page may quote it only once enough people answer.
 * Asked once per result on a device.
 */
function AccuracyRating({ quizId, resultId }: { quizId: string; resultId: string }) {
  const track = useTrack();
  const key = `funnel:rated:${quizId}:${resultId}`;
  const [state, setState] = useState<"ask" | "thanks" | "done">("ask");
  useEffect(() => {
    try {
      // Reading localStorage has to wait for mount: the server renders the question.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (localStorage.getItem(key)) setState("done");
    } catch {
      /* private mode: ask */
    }
  }, [key]);
  if (state === "done") return null;
  if (state === "thanks") {
    return (
      <p role="status" className="mt-4 text-center text-sm font-black print:hidden">
        Thanks. It helps us make the quiz more accurate.
      </p>
    );
  }
  const rate = (id: string) => {
    try {
      localStorage.setItem(key, id);
    } catch {
      /* private mode */
    }
    track("accuracy_rate", { quiz_id: quizId, result_id: resultId, rating: id });
    setState("thanks");
  };
  return (
    <div className="mt-4 print:hidden">
      <p className="text-center text-sm font-black">Did we get it right?</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {RATINGS.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => rate(r.id)}
            className="rounded-lg border-2 border-[#1A1033] bg-white px-2 py-2 text-[13px] font-black active:translate-y-[1px]"
          >
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- intro */

function Intro({ quiz, notice, onStart }: { quiz: QuizDefinition; notice?: string; onStart: () => void }) {
  return (
    <section className={`${card} bg-[#FFF8EC] p-6 sm:p-8`}>
      {notice && <p className="mb-4 rounded-lg border-2 border-[#1A1033] bg-[#BFE8C6] px-3 py-2 text-sm font-black">{notice}</p>}
      <p className="inline-block -rotate-2 rounded-lg border-2 border-[#1A1033] bg-[#FFE68A] px-2 py-0.5 text-[11px] font-black uppercase tracking-wider">
        {quiz.introBadge ?? `${quiz.questions.length} questions · about 2 min · free result`}
      </p>
      <h1 className="mt-4 text-[1.9rem] font-black leading-[1.05] tracking-tight sm:text-4xl">{quiz.title}</h1>
      <p className="mt-3 text-[1.05rem] leading-snug opacity-80">{quiz.subtitle}</p>
      {quiz.introNote && (
        <p className="mt-3 rounded-lg border-2 border-dashed border-[#1A1033] bg-white px-3 py-2 text-sm font-semibold">{quiz.introNote}</p>
      )}
      <button type="button" onClick={onStart} className={`mt-6 w-full rounded-xl bg-[#FFE68A] px-5 py-3.5 text-lg font-black ${pressable}`}>
        {quiz.startLabel ?? "Start the quiz →"}
      </button>
      <p className="mt-2 text-center text-xs font-semibold opacity-60">No sign-up. Your answers stay on your phone.</p>
      <p className="mt-5 text-xs leading-relaxed opacity-60">{quiz.basis}</p>
      <p className="mt-2 text-xs leading-relaxed opacity-60">For fun and self-reflection. Not a diagnosis of anyone.</p>
    </section>
  );
}

/* ------------------------------------------------------------- question */

function Question({
  quiz,
  index,
  seed,
  answers,
  onChoose,
  onBack,
}: {
  quiz: QuizDefinition;
  index: number;
  seed: number;
  answers: Answers;
  onChoose: (o: QuizOption) => void;
  onBack: () => void;
}) {
  const q = quiz.questions[index];
  const total = quiz.questions.length;
  const options = useMemo(() => shuffled(q.options, seed + q.id * 7919), [q, seed]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), [index]);
  const milestone = quiz.milestones?.[index + 1];

  return (
    <section aria-labelledby={`q-${q.id}`}>
      <div className="mb-5 flex items-center gap-3">
        <button type="button" onClick={onBack} className="text-sm font-bold underline underline-offset-4" aria-label="Previous question">
          ← Back
        </button>
        <div className="h-3 flex-1 overflow-hidden rounded-full border-2 border-[#1A1033] bg-white" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={index + 1} aria-label="Quiz progress">
          <div className="h-full bg-[#FFE68A] transition-all duration-300" style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
        <span className="text-sm font-black tabular-nums">
          {index + 1}/{total}
        </span>
      </div>

      {milestone && (
        <p className="mb-3 inline-block -rotate-1 rounded-lg border-2 border-[#1A1033] bg-[#BFE8C6] px-2 py-0.5 text-xs font-black">{milestone}</p>
      )}
      <h2 id={`q-${q.id}`} ref={headingRef} tabIndex={-1} className="text-[1.45rem] font-black leading-tight outline-none sm:text-2xl">
        {q.prompt}
      </h2>

      <ul className="mt-6 space-y-4">
        {options.map((o, i) => {
          const picked = answers[q.id] === o.key;
          return (
            <li key={o.key}>
              <button
                type="button"
                onClick={() => onChoose(o)}
                aria-pressed={picked}
                className={`flex w-full items-start gap-3 rounded-xl p-4 text-left text-[1rem] leading-snug ${pressable} ${picked ? "bg-[#FFE68A]" : "bg-white hover:bg-[#FFF8EC]"} ${i % 2 ? "hover:-rotate-[0.6deg]" : "hover:rotate-[0.6deg]"}`}
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 border-[#1A1033] bg-[#FFF8EC] text-sm font-black">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="font-semibold">{o.text}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------ analysing */

/** A short, honest beat: it ticks off the dimensions the scorer really reads. Tap to skip. */
function Analysing({ quiz, onDone }: { quiz: QuizDefinition; onDone: () => void }) {
  const [ticked, setTicked] = useState(0);
  const steps = quiz.dimensions.map((d) => d.name);
  useEffect(() => {
    if (ticked >= steps.length) {
      const t = setTimeout(onDone, 250);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setTicked((n) => n + 1), 280);
    return () => clearTimeout(t);
  }, [ticked, steps.length, onDone]);
  return (
    <section className={`${card} bg-[#FFF8EC] p-6`} aria-live="polite" onClick={onDone}>
      <p className="text-[11px] font-black uppercase tracking-wider opacity-70">Reading your {quiz.questions.length} answers</p>
      <ul className="mt-4 space-y-2">
        {steps.map((s, i) => (
          <li key={s} className={`flex items-center gap-2 font-black transition-opacity ${i < ticked ? "opacity-100" : "opacity-30"}`}>
            <span aria-hidden="true">{i < ticked ? "✓" : "…"}</span> {s}
          </li>
        ))}
      </ul>
      <button type="button" onClick={onDone} className="mt-5 text-sm font-bold underline underline-offset-4">
        Skip to my result →
      </button>
    </section>
  );
}

/* --------------------------------------------------------------- result */

function Result({
  quiz,
  answers,
  unlocked,
  hasScripts,
  playbooks,
  pack,
  preview,
  plans,
  contentPending,
  shareUrl,
  guarantee,
  onEmail,
  emailSent,
  onBuy,
  onBuyScripts,
  onRetake,
  renderTop,
  renderOffer,
}: {
  quiz: QuizDefinition;
  answers: Answers;
  unlocked: boolean;
  hasScripts: boolean;
  playbooks?: Record<string, Playbook>;
  pack?: ScriptPack;
  preview?: ScriptPreviewData;
  plans?: PlanPreviewData;
  contentPending: boolean;
  shareUrl?: string;
  guarantee?: string;
  /** Opens the email pop-up again (for anyone who skipped it). */
  onEmail?: () => void;
  emailSent: boolean;
  onBuy: () => void;
  onBuyScripts: () => void;
  onRetake: () => void;
  renderTop?: (ctx: ResultContext) => React.ReactNode;
  renderOffer?: (ctx: ResultContext) => React.ReactNode;
}) {
  const track = useTrack();
  const score = scoreOf(quiz, answers);
  const { result } = score;
  const breakdown = breakdownOf(quiz, answers);
  const receipt = receiptOf(quiz, answers, result);
  const aboutFriend = quiz.shareMode === "about-friend";

  useEffect(() => {
    track("result_view", { quiz_id: quiz.id, result_id: result.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quiz.id, result.id]);

  const url = shareUrl ?? (typeof window !== "undefined" ? window.location.href.split(/[?#]/)[0] : "");
  const shareText = buildShareText(quiz, result, score, url);

  return (
    <div className="space-y-7">
      {/* Free, shareable result */}
      <section className={`${card} overflow-hidden`} aria-labelledby="result-title">
        <div className="border-b-[2.5px] border-[#1A1033] bg-[#FFE68A] px-5 py-3">
          <p className="text-[11px] font-black uppercase tracking-wider">{aboutFriend ? "Her result" : "Your result"} · {score.scoreLine}</p>
        </div>
        <div className="p-6">
          <p className="inline-block -rotate-2 rounded-md border-2 border-[#1A1033] bg-[#FFF8EC] px-2 py-0.5 text-xs font-black uppercase tracking-wider">
            {result.label}
          </p>
          <h2 id="result-title" className="mt-3 text-[2rem] font-black leading-[1.05] tracking-tight">
            {result.title}
          </h2>
          <div className="mt-4 h-3 overflow-hidden rounded-full border-2 border-[#1A1033] bg-[#FFF8EC]" aria-hidden="true">
            <div className="h-full bg-[#1A1033]" style={{ width: `${Math.round(score.bar * 100)}%` }} />
          </div>
          {renderTop && <div className="mt-5">{renderTop({ answers, result, score })}</div>}
          <p className="mt-5 text-[1.15rem] font-semibold leading-snug">“{result.blurb}”</p>
          <p className="mt-3 opacity-75">{result.summary}</p>
          {receipt && (
            <p className="mt-4 rounded-xl border-2 border-[#1A1033] bg-[#FFF8EC] px-3 py-2 text-[0.95rem]">
              <strong>🧾 {result.receiptIntro ?? "Your biggest tell"}:</strong> you picked “{receipt.text}”
            </p>
          )}
          <AccuracyRating quizId={quiz.id} resultId={result.id} />
          {!renderTop && <ShareButtons quiz={quiz} result={result} score={score} url={url} text={shareText} />}
          {emailSent ? (
            <p role="status" className="mt-4 text-center text-sm font-black print:hidden">
              📩 Sent to your inbox ✓
            </p>
          ) : (
            onEmail && (
              <button type="button" onClick={onEmail} className="mt-4 block w-full text-center text-sm font-black underline underline-offset-4 print:hidden">
                📩 Email me my result
              </button>
            )
          )}
        </div>
      </section>

      {/* Paid breakdown: locked preview or unlocked content (or the host's own offer, on a comedy quiz) */}
      {renderOffer ? (
        renderOffer({ answers, result, score })
      ) : unlocked ? (
        <Unlocked
          quiz={quiz}
          answers={answers}
          breakdown={breakdown}
          playbook={playbooks?.[result.id]}
          pending={contentPending && !playbooks?.[result.id]}
          storageKey={`quiz:${quiz.id}:litmus:${result.id}`}
        />
      ) : (
        <Paywall quiz={quiz} result={result} breakdown={breakdown} plan={plans?.[result.id]} guarantee={guarantee} onBuy={onBuy} />
      )}

      {!renderOffer && pack && hasScripts && <ScriptPackView pack={pack} />}
      {!renderOffer && !pack && hasScripts && contentPending && (
        <p className={`${card} p-5 font-black`} aria-live="polite">
          Opening your script pack…
        </p>
      )}
      {!renderOffer && preview && unlocked && !hasScripts && (
        <section className={`${card} bg-[#FFF8EC] p-6 print:hidden`} aria-labelledby="scripts-upsell">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider opacity-70">Know exactly what to say</p>
              <h3 id="scripts-upsell" className="mt-1 text-xl font-black leading-tight">{quiz.orderBump.name}</h3>
            </div>
            <BuyButton price={quiz.orderBump.price} onClick={onBuyScripts} />
          </div>
          {quiz.orderBump.pitch && <p className="mt-3 font-semibold">{quiz.orderBump.pitch}</p>}
          <ScriptPreview data={preview} ids={result.bumpPreview} />
        </section>
      )}

      <div id="after-result" className="space-y-4 print:hidden">
        {quiz.related && (
          <a
            href={quiz.related.href}
            onClick={() => track("next_quiz_click", { quiz_id: quiz.id, to: quiz.related?.href })}
            className={`block rounded-2xl bg-[#BFE8C6] p-5 ${pressable}`}
          >
            <span className="block text-[11px] font-black uppercase tracking-wider opacity-70">{quiz.related.cta ?? "Take this one next"}</span>
            <span className="mt-1 block text-lg font-black leading-tight">{quiz.related.title} →</span>
          </a>
        )}
        <button type="button" onClick={onRetake} className="text-sm font-bold underline underline-offset-4">
          ↺ Retake the quiz
        </button>
      </div>
      <p className="text-center text-xs opacity-60 print:hidden">
        For fun and self-reflection. A quiz can&apos;t diagnose anyone. Your own judgment (and a professional, if you need one) always wins.
      </p>
    </div>
  );
}

function buildShareText(quiz: QuizDefinition, result: QuizResult, score: Score, url: string) {
  const tpl =
    quiz.shareText ??
    `${quiz.shareIntro ?? `I took “${quiz.title}” and got:`} {title}. {label}. {shareLine}\n\nTake it about yours: {url}`;
  return tpl
    .replace(/\{title\}/g, result.title.toUpperCase())
    .replace(/\{label\}/g, result.label)
    .replace(/\{shareLine\}/g, result.shareLine ?? (quiz.shareMode === "about-friend" ? "" : result.blurb))
    .replace(/\{score\}/g, score.scoreLine)
    .replace(/\{url\}/g, url)
    .replace(/ {2,}/g, " ");
}

/* --------------------------------------------------------- share image */

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

/** Draws a 1080×1920 story card (text kept out of the top 14% and bottom 35% UI zones). */
export async function drawShareCard(opts: {
  quizName: string;
  title: string;
  label: string;
  line?: string;
  score?: string;
  host: string;
  size?: "story" | "square";
}): Promise<Blob | null> {
  const W = 1080;
  const H = opts.size === "square" ? 1080 : 1920;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const font = (w: number, px: number) => `${w} ${px}px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`;

  ctx.fillStyle = "#FFF8EC";
  ctx.fillRect(0, 0, W, H);
  const top = opts.size === "square" ? 90 : 290;
  const cardH = opts.size === "square" ? 900 : 950;
  const x = 80;
  const cw = W - 160;
  ctx.fillStyle = INK;
  ctx.fillRect(x + 16, top + 16, cw, cardH);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(x, top, cw, cardH);
  ctx.lineWidth = 8;
  ctx.strokeStyle = INK;
  ctx.strokeRect(x, top, cw, cardH);
  ctx.fillStyle = "#FFE68A";
  ctx.fillRect(x, top, cw, 110);
  ctx.strokeRect(x, top, cw, 110);

  ctx.fillStyle = INK;
  ctx.font = font(900, 40);
  ctx.textBaseline = "middle";
  ctx.fillText(opts.quizName.toUpperCase(), x + 40, top + 56, cw - 80);

  let y = top + 180;
  // label sticker
  ctx.save();
  ctx.translate(x + 40, y);
  ctx.rotate(-0.035);
  ctx.font = font(900, 38);
  const lw = Math.min(ctx.measureText(opts.label.toUpperCase()).width + 40, cw - 80);
  ctx.fillStyle = "#FFF8EC";
  ctx.fillRect(0, -34, lw, 68);
  ctx.lineWidth = 5;
  ctx.strokeRect(0, -34, lw, 68);
  ctx.fillStyle = INK;
  ctx.fillText(opts.label.toUpperCase(), 20, 2, lw - 40);
  ctx.restore();

  y += 110;
  ctx.font = font(900, 96);
  ctx.textBaseline = "top";
  for (const l of wrap(ctx, opts.title, cw - 80).slice(0, 3)) {
    ctx.fillText(l, x + 40, y);
    y += 104;
  }
  if (opts.score) {
    y += 16;
    ctx.font = font(800, 40);
    for (const l of wrap(ctx, opts.score, cw - 80).slice(0, 2)) {
      ctx.fillText(l, x + 40, y);
      y += 50;
    }
  }
  if (opts.line) {
    y += 24;
    ctx.font = font(600, 44);
    const lines = wrap(ctx, `“${opts.line}”`, cw - 80);
    const room = Math.max(1, Math.floor((top + cardH - 60 - y) / 56));
    for (const l of lines.slice(0, room)) {
      ctx.fillText(l, x + 40, y);
      y += 56;
    }
  }
  // footer inside the safe zone
  const fy = top + cardH + 70;
  ctx.font = font(900, 44);
  ctx.fillText("Take it about yours →", x, fy);
  ctx.font = font(700, 40);
  ctx.fillText(opts.host, x, fy + 60);

  return new Promise((resolve) => c.toBlob((b) => resolve(b), "image/png"));
}

function ShareButtons({ quiz, result, score, url, text }: { quiz: QuizDefinition; result: QuizResult; score: Score; url: string; text: string }) {
  const track = useTrack();
  const [state, setState] = useState<"" | "copied" | "saved">("");
  const aboutFriend = quiz.shareMode === "about-friend";
  const host = (() => {
    try {
      return new URL(url).host || url;
    } catch {
      return url;
    }
  })();

  const shareImage = async () => {
    track("share_click", { quiz_id: quiz.id, result_id: result.id, method: "image" });
    const blob = await drawShareCard({
      quizName: quiz.shortName ?? quiz.title,
      title: result.title,
      label: result.label,
      line: result.shareLine ?? (aboutFriend ? undefined : result.blurb),
      score: aboutFriend ? undefined : score.scoreLine,
      host,
    });
    if (!blob) return;
    const file = new File([blob], `${quiz.id}-${result.id}.png`, { type: "image/png" });
    const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
    if (nav.canShare?.({ files: [file] })) {
      try {
        await nav.share({ files: [file], text });
        track("share_success", { quiz_id: quiz.id, result_id: result.id, method: "image" });
        return;
      } catch {
        /* cancelled: fall through to download */
      }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    setState("saved");
    setTimeout(() => setState(""), 2400);
  };

  const shareTextOnly = async () => {
    track("share_click", { quiz_id: quiz.id, result_id: result.id, method: "text" });
    await copyText(text);
    setState("copied");
    setTimeout(() => setState(""), 2200);
  };

  return (
    <div className="mt-6 grid gap-3 print:hidden sm:grid-cols-2">
      <button type="button" onClick={shareImage} className={`w-full rounded-xl bg-[#FFE68A] px-4 py-3 font-black ${pressable}`}>
        {state === "saved" ? "Your image is downloading 📲" : "📲 Share my result"}
      </button>
      <button type="button" onClick={shareTextOnly} className={`w-full rounded-xl bg-white px-4 py-3 font-black ${pressable}`}>
        {state === "copied" ? "Copied! Paste it in the group chat 💅" : "📋 Copy for the group chat"}
      </button>
    </div>
  );
}

/* --------------------------------------------------------------- paywall */

function BuyButton({ price, onClick }: { price: number; onClick: () => void }) {
  const money = useMoney();
  return (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 rotate-3 rounded-xl bg-[#FFE68A] px-2.5 py-1.5 text-center min-w-[64px] disabled:opacity-70 border-[2.5px] border-[#1A1033] shadow-[4px_4px_0_#1A1033] active:shadow-[1px_1px_0_#1A1033] active:translate-x-[3px] active:translate-y-[3px] transition-all duration-100"
      aria-busy="false"
    >
      <span className="block text-[10px] font-black uppercase tracking-wider">Get it</span>
      <span className="block font-black">{money(price)}</span>
    </button>
  );
}

function Paywall({
  quiz,
  result,
  breakdown,
  plan,
  guarantee,
  onBuy,
}: {
  quiz: QuizDefinition;
  result: QuizResult;
  breakdown: Breakdown;
  plan?: PlanPreviewData[string];
  guarantee?: string;
  onBuy: () => void;
}) {
  const track = useTrack();
  const trackBeginCheckout = useBeginCheckout();
  const money = useMoney();
  const sample = freeSampleOf(breakdown, result);
  const locked = breakdown.filter((b) => b.dimension.id !== sample?.dimension.id);
  const ref = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const seen = useRef(false);
  const markSeen = () => {
    if (seen.current) return;
    seen.current = true;
    track("paywall_view", { quiz_id: quiz.id, result_id: result.id });
  };
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        markSeen();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quiz.id, result.id]);
  // paywall_view fires on the first pixel; this one fires when the main button is
  // at least half on screen, so "saw the offer" and "reached the button" read apart.
  useEffect(() => {
    const el = ctaRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          track("paywall_cta_seen", { quiz_id: quiz.id, result_id: result.id });
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quiz.id, result.id]);
  const buy = () => {
    markSeen(); // a tap on Buy means she saw it, even if the observer hadn't fired yet
    trackBeginCheckout([{ item_id: quiz.unlock.id, item_name: quiz.unlock.name, price: quiz.unlock.price }]);
    onBuy();
  };
  const scrollPast = () => document.getElementById("after-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
  // "No thanks" asks, once a session, what stopped her (one optional tap), then moves on.
  const [askingWhy, setAskingWhy] = useState(false);
  const decline = () => (askedWhyNot(quiz.id) ? scrollPast() : setAskingWhy(true));
  const cta = (
    <>
      Show me my breakdown <PriceTag>{money(quiz.unlock.price)}</PriceTag>
    </>
  );

  return (
    <section ref={ref} className={`${card} bg-[#FFF8EC] p-5`} aria-labelledby="unlock-title">
      <p className="text-[11px] font-black uppercase tracking-wider opacity-70">
        🔒 {quiz.unlock.name} · {money(quiz.unlock.price)}
      </p>
      <h3 id="unlock-title" className="mt-1 text-[1.05rem] font-black leading-snug">
        {result.paywallHeadline ? fillCounts(result.paywallHeadline, breakdown, quiz.questions.length) : result.teaser}
      </h3>

      {/* One real verdict free; every other area shows her own count, its verdict locked */}
      <div className="mt-3 space-y-2" aria-label="Preview of your scorecard">
        {sample && (
          <div className="rounded-xl border-2 border-[#1A1033] bg-[#FFE68A] px-3 py-2">
            <div className="flex items-center justify-between gap-2 text-sm font-black">
              <span>{sample.dimension.name}</span>
              <span className="shrink-0 rounded-md border-2 border-[#1A1033] bg-white px-1.5 py-0.5 text-[10px] uppercase tracking-wider">Free preview</span>
            </div>
            <div className="mt-1.5 flex h-2 overflow-hidden rounded-full border-2 border-[#1A1033]" aria-hidden="true">
              <div className="bg-[#1A1033]" style={{ width: `${(sample.counts.A / sample.total) * 100}%` }} />
              <div className="bg-[#FF9DB5]" style={{ width: `${(sample.counts.B / sample.total) * 100}%` }} />
              <div className="bg-[#BFE8C6]" style={{ width: `${(sample.counts.C / sample.total) * 100}%` }} />
            </div>
            <p className="mt-1.5 text-sm font-semibold">
              <span className="font-black">{quiz.patternNames[sample.dominant]}:</span> {sample.verdict}
            </p>
          </div>
        )}
        {locked.length > 0 && (
          <div className="rounded-xl border-2 border-[#1A1033] bg-white px-3 py-2">
            <p className="text-[10px] font-black uppercase tracking-wider opacity-70">🔒 Locked · your answers that raised a flag</p>
            <ul className="mt-1 space-y-1 text-sm">
              {locked.map((b) => (
                <li key={b.dimension.id} className="flex items-baseline justify-between gap-3">
                  <span className="font-black">{b.dimension.name}</span>
                  <span className="shrink-0 font-semibold">
                    {b.flagged.length > 0 ? "🚩" : "✅"} {b.flagged.length} of {b.total}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <button ref={ctaRef} type="button" onClick={buy} className={`mt-3 ${payButton}`}>
        {cta}
      </button>
      <p className="mt-2 text-center text-xs opacity-70">
        {guarantee ? `${guarantee} ` : ""}One-time payment, no subscription, no account.
      </p>

      {plan && (
        <div className="mt-6">
          <p className="text-[11px] font-black uppercase tracking-wider">Inside: your 7-day plan</p>
          <div className="mt-2 rounded-xl border-2 border-[#1A1033] bg-white p-3">
            <p className="font-black">{plan.name}</p>
            <p className="mt-2 text-[11px] font-black uppercase tracking-wider opacity-70">Day 1 · {plan.first.title}</p>
            <p className="mt-1 text-[0.95rem]">{plan.first.action}</p>
            <ol className="mt-3 space-y-1 border-t-2 border-dashed border-[#1A1033]/30 pt-3 text-sm" aria-label="Days 2 to 7, in the breakdown">
              {plan.later.map((title, i) => (
                <li key={title} className="flex items-center justify-between gap-2">
                  <span>
                    <span className="font-black">Day {i + 2}</span> · {title}
                  </span>
                  <span aria-hidden="true">🔒</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      <p className="mt-6 text-[11px] font-black uppercase tracking-wider">What&apos;s inside</p>
      <ol className="mt-2 space-y-2 text-[0.95rem]">
        {quiz.unlock.bullets.map((b, i) => (
          <li key={b} className="flex gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-[#1A1033] bg-white text-xs font-black">{i + 1}</span>
            <span>{b}</span>
          </li>
        ))}
      </ol>
      <button type="button" onClick={buy} className={`mt-5 ${payButton}`}>
        {cta}
      </button>
      {askingWhy ? (
        <WhyNot quizId={quiz.id} onDone={scrollPast} />
      ) : (
        <button type="button" onClick={decline} className="mx-auto mt-3 block text-xs font-semibold underline underline-offset-4 opacity-70">
          No thanks, just my free result
        </button>
      )}
    </section>
  );
}

/**
 * The Pivot Survey (Ryan Levesque, Ask): ask the people who didn't buy why not, so
 * the offer changes on evidence instead of guesses. One optional tap, shown only
 * after she has said no. Sent only to the host's onEvent (the site's anonymous step
 * counter), never to GA4, so "anonymous" stays true.
 */
const WHY_NOT = [
  { id: "price", label: "💸 The price" },
  { id: "unsure", label: "🤷 Not sure what I'd get" },
  { id: "fun", label: "😂 Just here for fun" },
  { id: "trust", label: "🤨 Not sure it's legit" },
] as const;

const whyNotKey = (quizId: string) => `funnel:whynot:${quizId}`;

function askedWhyNot(quizId: string) {
  try {
    return !!sessionStorage.getItem(whyNotKey(quizId));
  } catch {
    return false;
  }
}

function WhyNot({ quizId, onDone }: { quizId: string; onDone: () => void }) {
  const { onEvent } = useContext(Settings);
  const [thanked, setThanked] = useState(false);
  const headingRef = useRef<HTMLParagraphElement>(null);
  // The link she tapped is gone, so move focus to the question that replaced it.
  useEffect(() => headingRef.current?.focus(), []);

  const remember = (value: string) => {
    try {
      sessionStorage.setItem(whyNotKey(quizId), value);
    } catch {
      /* private mode: she may be asked again, nothing breaks */
    }
  };
  const pick = (reason: string) => {
    try {
      onEvent?.("decline_reason", { quiz_id: quizId, reason });
    } catch {
      /* counting must never break the page */
    }
    remember(reason);
    setThanked(true);
    setTimeout(onDone, 900);
  };
  const skip = () => {
    remember("skip");
    onDone();
  };

  if (thanked) {
    return (
      <p role="status" className="mt-4 text-center text-sm font-black">
        Thanks, that genuinely helps. 💛
      </p>
    );
  }
  return (
    <div className="mt-4 rounded-xl border-2 border-dashed border-[#1A1033] bg-white p-4" role="group" aria-labelledby="why-not-title">
      <p id="why-not-title" ref={headingRef} tabIndex={-1} className="font-black outline-none">
        Fair enough. What stopped you?
      </p>
      <p className="mt-0.5 text-xs opacity-70">One tap, anonymous. It helps us decide what to make.</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {WHY_NOT.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => pick(o.id)}
            className="rounded-lg border-2 border-[#1A1033] bg-[#FFF8EC] px-3 py-2 text-left text-sm font-black hover:bg-[#FFE68A] active:bg-[#FFE68A]"
          >
            {o.label}
          </button>
        ))}
      </div>
      <button type="button" onClick={skip} className="mx-auto mt-3 block text-xs font-semibold underline underline-offset-4 opacity-70">
        Skip
      </button>
    </div>
  );
}

/* --------------------------------------------------------------- unlocked */

function Unlocked({
  quiz,
  answers,
  breakdown,
  playbook,
  pending = false,
  storageKey,
}: {
  quiz: QuizDefinition;
  answers: Answers;
  breakdown: Breakdown;
  playbook?: Playbook;
  pending?: boolean;
  storageKey: string;
}) {
  if (pending)
    return (
      <p className={`${card} p-6 font-black`} aria-live="polite">
        Opening your breakdown…
      </p>
    );
  return (
    <section className={`${card} p-6 print:shadow-none`} aria-labelledby="breakdown-title">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-black uppercase tracking-wider opacity-70">✅ Unlocked · this page is yours, bookmark it</p>
          <h3 id="breakdown-title" className="mt-1 text-xl font-black">
            {quiz.unlock.name}
          </h3>
        </div>
        <PrintButton />
      </div>
      {playbook && (
        <div className="mt-5">
          <p className="text-[1.2rem] font-black leading-snug">{playbook.headline}</p>
          <div className="mt-3 space-y-3 text-[0.98rem] leading-relaxed">
            {playbook.whatsHappening.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      )}
      <h4 className="mt-7 text-[11px] font-black uppercase tracking-wider">Your scorecard, with receipts</h4>
      <div className="mt-4 space-y-4">
        {breakdown.map((b) => (
          <div key={b.dimension.id} className="break-inside-avoid rounded-xl border-2 border-[#1A1033] bg-[#FFF8EC] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-black">{b.dimension.name}</span>
              <span className="rounded-md border-2 border-[#1A1033] bg-[#FFE68A] px-1.5 py-0.5 text-[11px] font-black uppercase tracking-wider">
                {quiz.patternNames[b.dominant]}
              </span>
            </div>
            <p className="mt-2">{b.verdict}</p>
            {b.flagged.length > 0 && (
              <>
                <p className="mt-3 text-[11px] font-black uppercase tracking-wider">
                  {b.dominant === "C" ? "Still worth watching" : "The answers behind this"}
                </p>
                <ul className="mt-1 space-y-2 text-sm">
                  {b.flagged.map((q) => (
                    <li key={q.id}>
                      <span className="opacity-70">🚩 {q.prompt}</span>
                      <br />
                      <span className="font-semibold">You picked: “{q.options.find((o) => o.key === answers[q.id])?.text}”</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        ))}
      </div>
      {playbook?.extras?.map((x) => <Extra key={x.title} section={x} />)}
      {playbook && <Litmus playbook={playbook} storageKey={storageKey} />}
    </section>
  );
}

function Extra({ section }: { section: ExtraSection }) {
  return (
    <div className="mt-7 break-inside-avoid">
      <h4 className="text-xl font-black leading-tight">{section.title}</h4>
      {section.intro && <p className="mt-2">{section.intro}</p>}
      <ul className="mt-3 space-y-2">
        {section.items.map((it) => (
          <li key={(it.label ?? "") + it.text} className="rounded-xl border-2 border-[#1A1033] bg-white p-3">
            {it.label && <span className="block font-black">{it.label}</span>}
            <span className="block">{it.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="shrink-0 rounded-lg border-2 border-[#1A1033] bg-white px-2.5 py-1.5 text-xs font-black print:hidden"
    >
      ⤓ Save PDF
    </button>
  );
}

/** The 7-day plan: a checklist she ticks off day by day (kept in this browser). */
function Litmus({ playbook, storageKey }: { playbook: Playbook; storageKey: string }) {
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => {
    try {
      // Ticked days live in localStorage, which only exists after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDone(JSON.parse(localStorage.getItem(storageKey) ?? "[]"));
    } catch {
      /* ignore */
    }
  }, [storageKey]);
  const toggle = (day: number) => {
    const next = done.includes(day) ? done.filter((d) => d !== day) : [...done, day];
    setDone(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };
  return (
    <div className="mt-8">
      <div className="flex items-end justify-between gap-3">
        <h4 className="text-xl font-black leading-tight">{playbook.litmusName}</h4>
        <span className="text-sm font-black tabular-nums print:hidden">
          {done.length}/{playbook.litmus.length}
        </span>
      </div>
      <ol className="mt-4 space-y-3">
        {playbook.litmus.map((d) => {
          const checked = done.includes(d.day);
          return (
            <li key={d.day} className={`break-inside-avoid rounded-xl border-2 border-[#1A1033] p-4 ${checked ? "bg-[#BFE8C6]" : "bg-[#FFF8EC]"}`}>
              <label className="flex cursor-pointer items-start gap-3">
                <input type="checkbox" checked={checked} onChange={() => toggle(d.day)} className="mt-1 h-5 w-5 shrink-0 accent-[#1A1033]" />
                <span>
                  <span className="block text-[11px] font-black uppercase tracking-wider">Day {d.day}</span>
                  <span className="block font-black">{d.title}</span>
                  <span className="mt-1 block">{d.action}</span>
                  <span className="mt-2 block text-sm opacity-80">
                    <strong>Watch for:</strong> {d.watch}
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="break-inside-avoid rounded-xl border-2 border-[#1A1033] bg-[#BFE8C6] p-4">
          <p className="font-black">💚 {playbook.stayLabel ?? "Signs to stay"}</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {playbook.stay.map((s) => (
              <li key={s}>✓ {s}</li>
            ))}
          </ul>
        </div>
        <div className="break-inside-avoid rounded-xl border-2 border-[#1A1033] bg-[#FF9DB5] p-4">
          <p className="font-black">🚪 {playbook.walkLabel ?? "Signs to walk"}</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {playbook.walk.map((s) => (
              <li key={s}>✗ {s}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-6 rounded-xl border-2 border-dashed border-[#1A1033] bg-white p-4 font-semibold">{playbook.closing}</p>
    </div>
  );
}

/* ------------------------------------------------------- script pack */

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await copyText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="shrink-0 rounded-lg border-2 border-[#1A1033] bg-[#FFE68A] px-2.5 py-1 text-xs font-black shadow-[2px_2px_0_#1A1033] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none print:hidden"
    >
      {copied ? "Copied ✓" : "Copy"}
    </button>
  );
}

/** The public part of a pack: every scenario name, plus sample first lines. */
export function previewFromPack(pack: ScriptPack, sampleIds: string[] = []): ScriptPreviewData {
  const ids = new Set([pack.scripts[0]?.id, ...sampleIds].filter(Boolean) as string[]);
  return {
    scenarios: pack.scripts.map((sc) => ({ id: sc.id, scenario: sc.scenario })),
    samples: Object.fromEntries(pack.scripts.filter((sc) => ids.has(sc.id)).map((sc) => [sc.id, sc.first])),
  };
}

/** A real peek at the pack: three scenario names and one full first reply. */
function ScriptPreview({ data, ids }: { data: ScriptPreviewData; ids?: string[] }) {
  const picked = ids?.map((id) => data.scenarios.find((s) => s.id === id)).filter((s): s is ScriptPreviewData["scenarios"][number] => !!s) ?? [];
  const shown = [...picked, ...data.scenarios.filter((s) => !picked.includes(s))].slice(0, 3);
  const first = shown[0] && data.samples[shown[0].id] ? { first: data.samples[shown[0].id] } : undefined;
  const rest = data.scenarios.length - shown.length;
  return (
    <div className="mt-3 text-sm">
      <p>
        <span className="font-black">Inside:</span>{" "}
        {shown
          .map((s) => s.scenario)
          .join(" · ")}
        {rest > 0 ? ` · +${rest} more` : ""}
      </p>
      {first && (
        <p className="mt-2 rounded-lg bg-[#E8F0FF] px-3 py-2">
          <span className="font-black">Sample:</span> {first.first}
        </p>
      )}
    </div>
  );
}

function ScriptPackView({ pack }: { pack: ScriptPack }) {
  return (
    <section className={`${card} p-6 print:break-before-page print:shadow-none`} aria-labelledby="scripts-title">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-black uppercase tracking-wider opacity-70">✅ Unlocked · {pack.scripts.length} scripts</p>
          <h3 id="scripts-title" className="mt-1 text-xl font-black leading-tight">
            {pack.title}
          </h3>
        </div>
        <PrintButton />
      </div>
      <p className="mt-3">{pack.intro}</p>
      <ul className="mt-4 space-y-1 rounded-xl border-2 border-[#1A1033] bg-[#FFF8EC] p-4 text-sm font-semibold">
        {pack.rules.map((r) => (
          <li key={r}>✦ {r}</li>
        ))}
      </ul>
      <ol className="mt-6 space-y-5">
        {pack.scripts.map((sc, i) => (
          <li key={sc.id} className="break-inside-avoid">
            <p className="text-[11px] font-black uppercase tracking-wider opacity-70">Scenario {i + 1}</p>
            <p className="font-black leading-snug">{sc.scenario}</p>
            <p className="mt-1 text-sm opacity-70">{sc.why}</p>
            <div className="mt-3 rounded-xl border-2 border-[#1A1033] bg-white p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider">1 · {pack.firstLabel ?? "Send this"}</span>
                <CopyButton text={sc.first} label={`first reply for scenario ${i + 1}`} />
              </div>
              <p className="mt-2 rounded-lg bg-[#E8F0FF] px-3 py-2">{sc.first}</p>
            </div>
            <div className="mt-2 rounded-xl border-2 border-[#1A1033] bg-white p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider">2 · {pack.firmerLabel ?? "If he deflects"}</span>
                <CopyButton text={sc.firmer} label={`firmer follow-up for scenario ${i + 1}`} />
              </div>
              <p className="mt-2 rounded-lg bg-[#FFE6EC] px-3 py-2">{sc.firmer}</p>
            </div>
          </li>
        ))}
      </ol>
      {pack.extras?.map((x) => <Extra key={x.title} section={x} />)}
    </section>
  );
}

/* ------------------------------------------------------- checkout modal */

function CheckoutModal({
  quiz,
  result,
  mode,
  preview,
  onClose,
  onCheckout,
  needsConsent,
  guarantee,
}: {
  quiz: QuizDefinition;
  result: QuizResult;
  /** "unlock": the breakdown with the optional add-on. "scripts": the add-on on its own, after the breakdown. */
  mode: "unlock" | "scripts";
  preview?: ScriptPreviewData;
  onClose: () => void;
  onCheckout?: (items: CheckoutItem[], total: number) => void | Promise<void>;
  needsConsent: boolean;
  /** The refund promise, repeated beside the pay button (the moment doubt peaks). */
  guarantee?: string;
}) {
  const track = useTrack();
  const trackBeginCheckout = useBeginCheckout();
  const money = useMoney();
  // Opt-in, never pre-ticked: EU/UK consumer law requires express consent for add-ons.
  const [bump, setBump] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);

  const scriptsItem: CheckoutItem = { item_id: quiz.orderBump.id, item_name: quiz.orderBump.name, price: quiz.orderBump.price };
  const items: CheckoutItem[] =
    mode === "scripts"
      ? [scriptsItem]
      : [{ item_id: quiz.unlock.id, item_name: quiz.unlock.name, price: quiz.unlock.price }, ...(bump ? [scriptsItem] : [])];
  const total = Math.round(items.reduce((s, i) => s + i.price, 0) * 100) / 100;
  // The same words as the paywall's own button, so the last tap matches the first.
  const payLabel = mode === "scripts" ? "Show me my scripts" : bump ? "Show me my breakdown + scripts" : "Show me my breakdown";

  // Opening this step is counted on its own, so "tapped Get it, then left" can be
  // told apart from "never tapped". The final tap is counted as checkout_click.
  useEffect(() => {
    track("checkout_open", { quiz_id: quiz.id, item_id: mode === "scripts" ? quiz.orderBump.id : quiz.unlock.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Back from Stripe can restore this page from the back/forward cache with the button still busy.
    const onShow = (e: PageTransitionEvent) => e.persisted && setBusy(false);
    window.addEventListener("pageshow", onShow);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pageshow", onShow);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const pay = async () => {
    if (needsConsent && !agreed) {
      setNote(`Please tick the box above so we can open your ${mode === "scripts" ? "scripts" : "breakdown"} instantly.`);
      return;
    }
    trackBeginCheckout(items);
    if (!onCheckout) {
      setNote("Payments aren't connected yet: pass onCheckout to QuizEngine.");
      return;
    }
    setBusy(true);
    try {
      await onCheckout(items, total);
      onClose();
    } catch (err) {
      setNote(err instanceof Error && err.message ? err.message : "Checkout is unavailable right now. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#1A1033]/60 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl border-[2.5px] border-[#1A1033] bg-white text-[#1A1033] shadow-[4px_4px_0_#1A1033] outline-none sm:rounded-2xl"
      >
        {/* The details scroll; the total and the pay button stay on screen, so the
            button is never hidden below a long add-on on a phone. */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-6 pb-4">
        <div className="flex items-start justify-between gap-4">
          <h3 id="checkout-title" className="text-xl font-black leading-tight">
            {mode === "scripts" ? "Know exactly what to say 👀" : "See your full breakdown 👀"}
          </h3>
          <button type="button" onClick={onClose} aria-label="Close checkout" className="h-9 w-9 shrink-0 rounded-lg border-2 border-[#1A1033] text-lg font-black">
            ×
          </button>
        </div>

        {mode === "scripts" ? (
          <div className="mt-5 rounded-xl border-2 border-[#1A1033] bg-[#FFF8EC] p-4">
            <div className="flex items-start justify-between gap-3">
              <p className="font-black">{quiz.orderBump.name}</p>
              <p className="font-black">{money(quiz.orderBump.price)}</p>
            </div>
            {quiz.orderBump.pitch && <p className="mt-1 text-sm">{quiz.orderBump.pitch}</p>}
            {preview && <ScriptPreview data={preview} ids={result.bumpPreview} />}
          </div>
        ) : (
          <div className="mt-5 flex items-start justify-between gap-3 rounded-xl border-2 border-[#1A1033] bg-[#FFF8EC] p-4">
            <div>
              <p className="font-black">{quiz.unlock.name}</p>
              {quiz.unlock.subtitle && <p className="mt-1 text-sm opacity-70">{quiz.unlock.subtitle}</p>}
            </div>
            <p className="font-black">{money(quiz.unlock.price)}</p>
          </div>
        )}

        {/* Right under what she's buying, above the fold on a phone: what happens next and how long it takes. */}
        <p className="mt-3 text-sm">
          <span className="font-black">How it works:</span> pay on Stripe&apos;s secure page, then you land straight back here and{" "}
          {mode === "scripts" ? "your scripts open" : "your breakdown opens"}. About a minute.
        </p>

        {mode === "unlock" && (
        <label
          className={`mt-4 block cursor-pointer rounded-xl border-[2.5px] border-dashed border-[#1A1033] p-4 transition-colors ${bump ? "bg-[#FFE68A]" : "bg-white hover:bg-[#FFF8EC]"}`}
        >
          <span className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={bump}
              onChange={(e) => {
                setBump(e.target.checked);
                if (e.target.checked) track("bump_added", { quiz_id: quiz.id, item_id: quiz.orderBump.id });
              }}
              className="mt-1 h-5 w-5 shrink-0 accent-[#1A1033]"
            />
            <span>
              <span className="block font-black">
                Yes, add {midSentence(quiz.orderBump.name)} (+{money(quiz.orderBump.price)})
              </span>
              {quiz.orderBump.pitch ? (
                <span className="mt-1 block text-sm">{quiz.orderBump.pitch}</span>
              ) : (
                quiz.orderBump.bullets.map((b) => (
                  <span key={b} className="mt-1 block text-sm opacity-80">
                    {b}
                  </span>
                ))
              )}
              {preview && <ScriptPreview data={preview} ids={result.bumpPreview} />}
            </span>
          </span>
        </label>
        )}

        </div>

        <div className="shrink-0 border-t-2 border-[#1A1033] bg-white px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
        <div className="flex items-center justify-between">
          <span className="font-black">Total</span>
          <span className="text-xl font-black tabular-nums">{money(total)}</span>
        </div>

        {needsConsent && (
          <label className="mt-2 flex items-start gap-2 text-sm">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#1A1033]" />
            <span>I want instant access and understand I lose my 14-day right to cancel once it opens.</span>
          </label>
        )}

        <button
          type="button"
          onClick={pay}
          disabled={busy}
          aria-busy={busy}
          className={`mt-3 ${payButton}`}
        >
          {busy ? (
            "Opening secure checkout…"
          ) : (
            <>
              {payLabel} <PriceTag>{money(total)}</PriceTag>
            </>
          )}
        </button>
        {note && <p className="mt-3 rounded-lg bg-[#FFF8EC] px-3 py-2 text-sm font-semibold">{note}</p>}
        <p className="mt-2 text-center text-xs opacity-70">One-time payment through Stripe · No subscription</p>
        {guarantee && <p className="mt-1 text-center text-xs font-semibold">{guarantee}</p>}
        {quiz.checkoutNote && <p className="mt-1 text-center text-xs opacity-60">{quiz.checkoutNote}</p>}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- FAQ */

function Faq({ items }: { items: FaqItem[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="mt-10 print:hidden" aria-labelledby="faq-title">
      <h2 id="faq-title" className="text-xl font-black">
        Questions people ask
      </h2>
      <div className="mt-4 space-y-3">
        {items.map((f) => (
          <details key={f.q} className={`${card} p-4`}>
            <summary className="cursor-pointer font-black">{f.q}</summary>
            <p className="mt-2 leading-relaxed">{f.a}</p>
            {f.source && (
              <a href={f.source.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-bold underline underline-offset-4">
                Source: {f.source.label}
              </a>
            )}
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </section>
  );
}
