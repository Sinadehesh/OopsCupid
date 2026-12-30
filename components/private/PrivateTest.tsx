"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import CheckoutButton from "@/components/offers/CheckoutButton";
import { countStep } from "@/lib/funnelCount";
import { CLICK_TRIGGER, PAY_PRIVACY_LINE, PRIVACY_LINE } from "@/lib/private/catalogue";
import {
  areaLabel,
  areasWeakestFirst,
  bandOf,
  clearCheck,
  loadCheck,
  overallScore,
  safetyShows,
  saveCheck,
  type Answers,
} from "@/lib/private/score";
import type { PrivateArea, PrivateTest as Test } from "@/lib/private/types";
import type { Sku } from "@/lib/stripe/products";
import { DISCREET_LINE, ForgetButton, SafetyCard } from "./Discreet";
import PivotPoll from "./PivotPoll";
import WantPoll from "./WantPoll";
import { barColour, btnPrimary, btnQuiet, card, eyebrow, linkQuiet, serif } from "./style";

/** What the offer card may show: the kit's public sales copy (lib/private/catalogue.ts). */
export interface OfferKit {
  sku: Sku;
  href: string;
  title: string;
  subtitle: string;
  inside: string[];
  personal: string[];
  isNot: string;
  price: string;
}

type Stage = "intro" | "q" | "words" | "result";

/**
 * A free Private check: one question per screen, an optional line in her own
 * words, then a free result (band, areas weakest first, where to start, a
 * real exercise for tonight) and the kit. Answers are kept in this browser
 * only (lib/private/score.ts); the paid kit reads them from there. A check
 * without a kit is free only: no offer, one next free quiz, one question.
 */
export default function PrivateTest({ test, kit, essays }: { test: Test; kit?: OfferKit; essays: { href: string; title: string }[] }) {
  const quiz = `private/${test.slug}`;
  const n = test.questions.length;
  const [stage, setStage] = useState<Stage>("intro");
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [words, setWords] = useState("");
  const [declined, setDeclined] = useState(false);
  const [cleared, setCleared] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const counted = useRef({ half: false, result: false });

  // A check taken before on this device opens on its result.
  useEffect(() => {
    const saved = loadCheck(test);
    if (!saved) return;
    // Browser storage can only be read after hydration (the server has no answers).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnswers(saved.answers);
    setWords(saved.words);
    setStage("result");
  }, [test]);

  useEffect(() => {
    if (stage !== "result" || counted.current.result) return;
    counted.current.result = true;
    countStep("result_view", quiz);
    if (kit) countStep("paywall_view", quiz);
  }, [stage, quiz, kit]);

  const keepInView = () => {
    const el = topRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  };

  const start = () => {
    setI(0);
    setStage("q");
    countStep("quiz_start", quiz);
  };

  const choose = (idx: number) => {
    if (busy.current) return;
    const q = test.questions[i];
    setAnswers((a) => ({ ...a, [q.id]: idx }));
    busy.current = true;
    // A short pause so the tap shows before the next question.
    window.setTimeout(() => {
      busy.current = false;
      if (!counted.current.half && i + 1 >= Math.ceil(n / 2)) {
        counted.current.half = true;
        countStep("quiz_halfway", quiz);
      }
      if (i + 1 < n) setI(i + 1);
      else setStage("words");
      keepInView();
    }, 160);
  };

  const back = () => {
    if (stage === "words") setStage("q");
    else if (i > 0) setI(i - 1);
    else setStage("intro");
  };

  const finish = () => {
    saveCheck(test, answers, words.trim());
    setStage("result");
    countStep("quiz_complete", quiz);
    window.setTimeout(() => topRef.current?.scrollIntoView({ block: "start" }), 0);
  };

  // After "Clear my answers from this device": back to a blank start.
  const forgotten = () => {
    setAnswers({});
    setWords("");
    setDeclined(false);
    setI(0);
    setCleared(true);
    setStage("intro");
    keepInView();
  };

  const retake = () => {
    clearCheck(test);
    setAnswers({});
    setWords("");
    setDeclined(false);
    setI(0);
    setStage("q");
    countStep("quiz_start", quiz);
    keepInView();
  };

  return (
    <div ref={topRef} className="scroll-mt-20">
      {stage === "intro" ? (
        <div>
          <p className={eyebrow}>OopsCupid Private · free check</p>
          <h1 style={serif} className="text-[34px] md:text-[48px] leading-[1.08] text-[#1B2233] mt-4">
            {test.h1}
          </h1>
          <p className="text-[18px] md:text-[19px] text-[#3A4152] leading-relaxed mt-5">{test.dek}</p>
          <div className="mt-8">
            <button type="button" onClick={start} className={btnPrimary}>
              Start the check
            </button>
          </div>
          <p className="text-[14px] text-[#5B6272] mt-4">{PRIVACY_LINE}</p>
          <p className="text-[14px] text-[#5B6272] mt-1">{n} questions · about 3 minutes · free result</p>
          {test.discreet && <p className="text-[14px] text-[#5B6272] mt-1">{DISCREET_LINE}</p>}
          {cleared && (
            <p role="status" className="text-[14px] font-medium text-[#1B2233] mt-4">
              Your answers were cleared from this device.
            </p>
          )}
        </div>
      ) : (
        <>
          <h1 className="sr-only">{test.h1}</h1>
          <p className={eyebrow}>{test.name}</p>
        </>
      )}

      {stage === "q" && (
        <div className="mt-5">
          <div className="flex items-center justify-between text-[14px] text-[#5B6272]">
            <button type="button" onClick={back} className={linkQuiet}>
              Back
            </button>
            <span aria-live="polite">
              Question {i + 1} of {n}
            </span>
          </div>
          <div className="h-1 bg-[#E8E2D6] rounded-full mt-3" aria-hidden>
            <div className="h-1 bg-[#1B2233] rounded-full transition-all duration-300" style={{ width: `${(i / n) * 100}%` }} />
          </div>
          <h2 style={serif} className="text-[25px] md:text-[32px] leading-snug text-[#1B2233] mt-8 mb-6">
            {test.questions[i].prompt}
          </h2>
          <div className="grid gap-2.5">
            {test.questions[i].options.map((o, idx) => {
              const on = answers[test.questions[i].id] === idx;
              return (
                <button
                  key={o.label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(idx)}
                  className={`text-left rounded-md border px-5 py-4 text-[17px] leading-snug transition-colors ${
                    on ? "border-[#1B2233] bg-[#1B2233] text-[#FBF9F4]" : "border-[#D9D3C7] bg-white text-[#1B2233] hover:border-[#1B2233]"
                  }`}
                >
                  {o.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {stage === "words" && (
        <div className="mt-5">
          <p className="text-[14px] text-[#5B6272]">Last one, and it&apos;s optional.</p>
          <h2 style={serif} className="text-[25px] md:text-[32px] leading-snug text-[#1B2233] mt-4 mb-5">
            {test.words.prompt}
          </h2>
          <textarea
            value={words}
            onChange={(e) => setWords(e.target.value)}
            maxLength={280}
            rows={3}
            aria-label={test.words.prompt}
            className="w-full rounded-md border border-[#D9D3C7] bg-white p-4 text-[17px] text-[#1B2233] leading-relaxed focus:border-[#1B2233] focus:outline-none"
          />
          <p className="text-[13px] text-[#5B6272] mt-2">{test.words.hint}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" onClick={finish} className={btnPrimary}>
              See my result
            </button>
            <button type="button" onClick={back} className={`${linkQuiet} text-[15px] text-[#5B6272]`}>
              Back
            </button>
          </div>
          <p className="text-[14px] text-[#5B6272] mt-4">{PRIVACY_LINE}</p>
        </div>
      )}

      {stage === "result" && (
        <Result
          test={test}
          answers={answers}
          words={words.trim()}
          kit={kit}
          quiz={quiz}
          essays={essays}
          declined={declined}
          onDecline={() => setDeclined(true)}
          onRetake={retake}
          onForget={forgotten}
        />
      )}
    </div>
  );
}

function Result({
  test,
  answers,
  words,
  kit,
  quiz,
  essays,
  declined,
  onDecline,
  onRetake,
  onForget,
}: {
  test: Test;
  answers: Answers;
  words: string;
  kit?: OfferKit;
  quiz: string;
  essays: { href: string; title: string }[];
  declined: boolean;
  onDecline: () => void;
  onRetake: () => void;
  onForget: () => void;
}) {
  const band = bandOf(test, overallScore(test, answers));
  // Fear or control in the answers: the safety card comes first, free.
  const safety = safetyShows(test, answers) ? test.safety : undefined;
  const areas = areasWeakestFirst(test, answers);
  const first = areas.slice(0, 2);

  return (
    <div className="mt-4">
      {safety && (
        <div className="mb-10">
          <SafetyCard safety={safety} />
        </div>
      )}
      <p className="text-[14px] text-[#5B6272]">Your result</p>
      <h2 style={serif} className="text-[32px] md:text-[44px] leading-[1.1] text-[#1B2233] mt-2">
        {band.title}
      </h2>
      {kit && !safety && (
        <a href="#kit" className="mt-4 inline-block rounded-lg border border-[#1B2233] bg-white px-4 py-3 text-[15px] font-semibold text-[#1B2233] hover:underline print:hidden">
          See {kit.title} · {kit.price} ↓
        </a>
      )}
      <p className="text-[18px] text-[#3A4152] leading-relaxed mt-4">{band.summary}</p>

      <section className={`${card} p-5 md:p-6 mt-8`} aria-label="Your areas">
        <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6272] mb-4">
          Your {areas.length} areas, weakest first
        </h3>
        <ul className="space-y-4">
          {areas.map(({ area, score }) => (
            <li key={area.id}>
              <div className="flex justify-between gap-3 text-[15px]">
                <span className="font-medium text-[#1B2233]">{area.name}</span>
                <span className="font-semibold shrink-0" style={{ color: barColour(score as number) }}>
                  {areaLabel(score as number)}
                </span>
              </div>
              <div className="h-1.5 bg-[#E8E2D6] rounded-full mt-2" aria-hidden>
                <div
                  className="h-1.5 rounded-full"
                  style={{ width: `${Math.max(6, Math.round((score as number) * 100))}%`, background: barColour(score as number) }}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h3 style={serif} className="text-[25px] text-[#1B2233]">
          Where to start
        </h3>
        {first.map(({ area }) => (
          <div key={area.id} className="mt-5">
            <p className="font-semibold text-[16px] text-[#1B2233]">{area.name}</p>
            <p className="text-[16px] text-[#3A4152] leading-relaxed mt-1">{area.tip}</p>
          </div>
        ))}
      </section>

      {!kit && words && (
        <section className="mt-10 border-l-2 border-[#9C7A3C] pl-5">
          <p className="text-[14px] text-[#5B6272]">What you noticed early on, in your words</p>
          <p style={serif} className="text-[22px] md:text-[25px] italic leading-snug text-[#1B2233] mt-1 break-words">
            &ldquo;{words}&rdquo;
          </p>
        </section>
      )}

      <section className={`${card} p-5 md:p-6 mt-10`}>
        <p className={eyebrow}>Free</p>
        <h3 style={serif} className="text-[23px] text-[#1B2233] mt-2">
          {test.tonight.title}
        </h3>
        <ol className="list-decimal pl-5 space-y-2 mt-4 text-[16px] text-[#1B2233] leading-relaxed">
          {test.tonight.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        {test.tonight.source && <p className="text-[13px] text-[#5B6272] mt-4">{test.tonight.source}</p>}
      </section>

      {kit && (
        <section id="kit" className="mt-12 rounded-lg border-2 border-[#1B2233] bg-[#FBF9F4] p-6 md:p-8 scroll-mt-20">
          <p className={eyebrow}>Your next step</p>
          <h3 style={serif} className="text-[28px] md:text-[36px] leading-tight text-[#1B2233] mt-3">
            {kit.title}
          </h3>
          <p className="text-[17px] font-medium text-[#1B2233] mt-3">{band.offer}</p>
          {safety && <p className="text-[16px] font-medium text-[#A04A3B] leading-relaxed mt-3">{safety.offerNote}</p>}
          <p className="text-[16px] text-[#3A4152] leading-relaxed mt-3">{kit.subtitle}</p>

          <h4 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6272] mt-7 mb-3">Made from your answers</h4>
          <ul className="space-y-2">
            {kit.personal.map((p) => (
              <li key={p} className="flex gap-2.5 text-[16px] text-[#1B2233] leading-snug">
                <Check className="w-5 h-5 shrink-0 mt-0.5 text-[#9C7A3C]" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
          <h4 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6272] mt-7 mb-3">What&apos;s inside</h4>
          <ul className="space-y-2">
            {kit.inside.map((p) => (
              <li key={p} className="flex gap-2.5 text-[16px] text-[#1B2233] leading-snug">
                <Check className="w-5 h-5 shrink-0 mt-0.5 text-[#9C7A3C]" aria-hidden />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-[#D9D3C7] pt-6">
            <p className="flex items-baseline gap-2">
              <span style={serif} className="text-[40px] leading-none text-[#1B2233]">
                {kit.price}
              </span>
              <span className="text-[15px] text-[#5B6272]">one payment</span>
            </p>
            <div className="mt-5">
              <CheckoutButton sku={kit.sku} returnTo={kit.href} beforeCheckout={() => countStep("checkout_click", quiz)} className={btnPrimary}>
                Get my kit, {kit.price}
              </CheckoutButton>
            </div>
            <p className="text-[14px] text-[#1B2233] mt-4">{CLICK_TRIGGER}</p>
            <p className="text-[14px] text-[#5B6272] mt-1">{PAY_PRIVACY_LINE}</p>
            <p className="text-[13px] text-[#5B6272] leading-relaxed mt-4">{kit.isNot}</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
              <Link href={kit.href} className={linkQuiet}>
                See the whole kit first
              </Link>
              {!declined && (
                <button type="button" onClick={onDecline} className={`${linkQuiet} text-[#5B6272]`}>
                  Not now
                </button>
              )}
            </div>
            {declined && <PivotPoll quiz={quiz} solo={test.solo} />}
          </div>
        </section>
      )}

      {!kit && <Next area={first[0]?.area} quiz={quiz} />}
      {!kit && <WantPoll quiz={quiz} />}

      {test.sendToPartner && (
        <Send
          title={test.name}
          quiz={quiz}
          heading="Ask your partner to take it too"
          body="On their own phone, without comparing answers first. Then put your two results side by side: the gaps are where to start."
          message="Take this on your own, then we'll compare."
          button="Send them the check"
        />
      )}
      {test.sendToFriend && (
        <Send
          title={test.name}
          quiz={quiz}
          heading="Know someone who reads everyone except him?"
          body="She gets the check, not your answers."
          message={test.sendToFriend}
          button="Send it to a friend"
        />
      )}

      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[#5B6272]">
        <button type="button" onClick={onRetake} className={linkQuiet}>
          Retake the check
        </button>
        <span>Your answers are saved in this browser only.</span>
        {test.discreet && <ForgetButton test={test} onDone={onForget} />}
      </div>

      {essays.length > 0 && (
        <section className="mt-12 border-t border-[#D9D3C7] pt-8">
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6272] mb-4">Read next</h3>
          <ul className="space-y-3">
            {essays.map((e) => (
              <li key={e.href}>
                <Link href={e.href} style={serif} className={`text-[20px] text-[#1B2233] ${linkQuiet}`}>
                  {e.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

/** After a free-only check: the one free quiz that fits her weakest area (Dec 30). */
function Next({ area, quiz }: { area?: PrivateArea; quiz: string }) {
  if (!area?.next) return null;
  return (
    <section className="mt-10 border-t border-[#D9D3C7] pt-8">
      <p className="text-[14px] text-[#5B6272]">Because your weakest area is &ldquo;{area.name}&rdquo;, take this free quiz next</p>
      <Link
        href={area.next.href}
        onClick={() => countStep("next_quiz", quiz)}
        style={serif}
        className={`inline-block text-[25px] leading-snug text-[#1B2233] mt-2 ${linkQuiet}`}
      >
        {area.next.label}
      </Link>
      <p className="text-[16px] text-[#3A4152] leading-relaxed mt-2">{area.next.why}</p>
    </section>
  );
}

function Send({ title, quiz, heading, body, message, button }: { title: string; quiz: string; heading: string; body: string; message: string; button: string }) {
  const [copied, setCopied] = useState(false);
  const send = async () => {
    const url = `${window.location.origin}${window.location.pathname}`;
    countStep("share", quiz);
    try {
      if (navigator.share) {
        await navigator.share({ title, text: message, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Share sheet closed: nothing to do.
    }
  };
  return (
    <section className={`${card} p-5 md:p-6 mt-8`}>
      <p className="font-semibold text-[16px] text-[#1B2233]">{heading}</p>
      <p className="text-[15px] text-[#3A4152] leading-relaxed mt-1">{body}</p>
      <button type="button" onClick={send} className={`${btnQuiet} mt-4`}>
        {copied ? "Link copied" : button}
      </button>
    </section>
  );
}
