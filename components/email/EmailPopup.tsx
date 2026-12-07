"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { inUkOrEu } from "@/lib/ukEu";
import { trackEmailPrompt, trackEmailSkip, trackEmailSubmit } from "@/lib/track";

/**
 * THE EMAIL POP-UP, on every quiz on the site.
 *
 * It opens over a result she has just got: one field, one button, and "No
 * thanks, just show my result" always on screen (results stay free). Outside
 * the UK/EU, sending it also joins the list, said plainly under the button;
 * in the UK/EU the list is its own unticked box. The email itself is built on
 * the server (lib/email/content.ts) from the quiz and result ids sent here.
 *
 * It asks at most once per quiz a day on a device, never again once she has
 * given an email, and not again this visit once she said no thanks. A small
 * "Email me my result" link reopens it.
 */

const EMAIL_GIVEN = "oc:email-given";
const EMAIL_SKIPPED = "oc:email-skipped";
const ASKED = "oc:email-asked:";
const DAY = 24 * 60 * 60 * 1000;

function get(store: "local" | "session", key: string): string | null {
  try {
    return (store === "local" ? localStorage : sessionStorage).getItem(key);
  } catch {
    return null;
  }
}
function set(store: "local" | "session", key: string, value: string) {
  try {
    (store === "local" ? localStorage : sessionStorage).setItem(key, value);
  } catch {
    /* private mode: it just asks again next time */
  }
}

/** She already gave her email on this device. */
export const emailGiven = () => get("local", EMAIL_GIVEN) === "1";
/** She said no thanks during this visit. */
export const emailSkipped = () => get("session", EMAIL_SKIPPED) === "1";
export const markEmailSkipped = () => set("session", EMAIL_SKIPPED, "1");
const markEmailGiven = () => set("local", EMAIL_GIVEN, "1");
/** The pop-up opened by itself for this quiz in the last day (results restored on a revisit shouldn't nag). */
const askedRecently = (quiz: string) => Date.now() - Number(get("local", ASKED + quiz) ?? 0) < DAY;
const markAsked = (quiz: string) => set("local", ASKED + quiz, String(Date.now()));

/** Should the pop-up open by itself now? */
export function shouldAutoAsk(quiz: string) {
  return !emailGiven() && !emailSkipped() && !askedRecently(quiz);
}

/* ------------------------------------------------------------ is it on */

let statusPromise: Promise<boolean> | null = null;
/** True once the site can send email (RESEND_API_KEY set in Vercel). One request per page. */
export function useEmailEnabled() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let live = true;
    statusPromise ??= fetch("/api/email/status", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => Boolean(d?.enabled))
      .catch(() => false);
    statusPromise.then((v) => live && setOn(v));
    return () => {
      live = false;
    };
  }, []);
  return on;
}

/* ------------------------------------------------------------ the modal */

const pressable =
  "border-[2.5px] border-[#1A1033] shadow-[4px_4px_0_#1A1033] active:shadow-[1px_1px_0_#1A1033] active:translate-x-[3px] active:translate-y-[3px] transition-all duration-100";

export function EmailModal({
  heading,
  askConsent,
  onSubmit,
  onPrompt,
  onClose,
}: {
  /** "Your result is ready 🎉" */
  heading: string;
  /** UK/EU: the list is its own unticked box. */
  askConsent: boolean;
  /** Send it. Throw an Error with a message to show. */
  onSubmit: (email: string, newsletter: boolean) => Promise<void>;
  onPrompt?: () => void;
  /** sent = she sent it (false: closed or "no thanks"). */
  onClose: (sent: boolean) => void;
}) {
  const [email, setEmail] = useState("");
  const [list, setList] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const sentRef = useRef(false);
  // Set up once: host re-renders must not move the cursor or flicker the scroll lock while she types.
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    onPrompt?.();
    inputRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current(sentRef.current);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Please check your email address.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await onSubmit(email.trim(), askConsent ? list : true);
      markEmailGiven();
      sentRef.current = true;
      setSent(true);
      setTimeout(() => closeRef.current(true), 1800);
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "We couldn't send it just now. Please try again in a minute.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-[#1A1033]/60 p-0 sm:items-center sm:p-4 print:hidden"
      onClick={() => closeRef.current(sentRef.current)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="email-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-2xl border-[2.5px] border-[#1A1033] bg-white p-6 text-left text-[#1A1033] shadow-[4px_4px_0_#1A1033] sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="email-title" className="text-2xl font-black leading-tight">
            {sent ? "Sent ✓" : heading}
          </h3>
          <button
            type="button"
            onClick={() => closeRef.current(sentRef.current)}
            aria-label="Close"
            className="h-9 w-9 shrink-0 rounded-lg border-2 border-[#1A1033] text-lg font-black"
          >
            ×
          </button>
        </div>
        {sent ? (
          <p role="status" className="mt-3 font-semibold">
            It&apos;s on its way to your inbox (check spam just in case). Here&apos;s your result 👇
          </p>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="mt-2 font-semibold">
              {askConsent ? "Want a copy in your inbox? It takes 5 seconds." : "Want a copy in your inbox? Plus a new quiz like this about once a week."}
            </p>
            <label htmlFor="popup-email" className="sr-only">
              Your email
            </label>
            <input
              ref={inputRef}
              id="popup-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              enterKeyHint="send"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="mt-4 w-full rounded-xl border-[2.5px] border-[#1A1033] bg-white px-4 py-3 text-lg text-[#1A1033]"
            />
            {askConsent && (
              <label className="mt-3 flex items-start gap-2 text-sm">
                <input type="checkbox" checked={list} onChange={(e) => setList(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#1A1033]" />
                <span>Also send me new quizzes and the occasional offer (max 1 a week)</span>
              </label>
            )}
            <button
              type="submit"
              disabled={busy}
              aria-busy={busy}
              className={`mt-4 w-full rounded-xl bg-[#FF4FA3] px-4 py-3 text-lg font-black text-white disabled:opacity-70 ${pressable}`}
            >
              {busy ? "Sending…" : "Send me my result 💌"}
            </button>
            {error && (
              <p role="alert" className="mt-3 rounded-lg bg-[#FFF8EC] px-3 py-2 text-sm font-semibold">
                {error}
              </p>
            )}
            <p className="mt-3 text-xs opacity-70">
              {askConsent ? "We only use your email for what you choose here." : "You'll also get new quizzes and the odd offer, max 1 a week. Unsubscribe in one tap."}{" "}
              <a href="/privacy" className="underline">
                Privacy
              </a>
            </p>
            <button type="button" onClick={() => closeRef.current(false)} className="mt-4 block w-full text-center text-sm font-bold underline underline-offset-4">
              No thanks, just show my result
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------- drop-in for any quiz result */

export type ResultEmailSubject =
  | { kind: "tick"; quiz: string; count: number }
  | { kind: "type"; quiz: string; result: string }
  | { kind: "test"; quiz: string; title?: string };

/**
 * Put this where a result shows. It opens the pop-up by itself once (see
 * above) and renders a small "Email me my result" link that reopens it.
 * `quiz` is the page slug, with or without the leading slash.
 */
export function ResultEmail({
  subject,
  aboutFriend = false,
  className = "",
}: {
  subject: ResultEmailSubject;
  aboutFriend?: boolean;
  /** Classes for the small link, so it fits the page it sits on. */
  className?: string;
}) {
  const on = useEmailEnabled();
  const quiz = subject.quiz.replace(/^\/+/, "");
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!on || !shouldAutoAsk(quiz)) return;
    // A short beat so the result appears first and shows behind the pop-up.
    const t = setTimeout(() => {
      markAsked(quiz);
      setOpen(true);
    }, 700);
    return () => clearTimeout(t);
  }, [on, quiz]);

  const submit = useCallback(
    async (email: string, newsletter: boolean) => {
      const res = await fetch("/api/email/result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newsletter, ...subject, quiz }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => null);
        throw new Error(d?.error ?? "We couldn't send it just now. Please try again in a minute.");
      }
      trackEmailSubmit(quiz);
    },
    [subject, quiz]
  );

  const close = useCallback(
    (didSend: boolean) => {
      setOpen(false);
      if (didSend) setSent(true);
      else {
        markEmailSkipped();
        trackEmailSkip(quiz);
      }
    },
    [quiz]
  );

  if (!on) return null;
  return (
    <>
      {sent ? (
        <p role="status" className={`text-center text-sm font-black print:hidden ${className}`}>
          📩 Sent to your inbox ✓
        </p>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`mx-auto block text-center text-sm font-black underline underline-offset-4 print:hidden ${className}`}
        >
          📩 Email me my result
        </button>
      )}
      {open && (
        <EmailModal
          heading={`${aboutFriend ? "Her" : "Your"} result is ready 🎉`}
          askConsent={inUkOrEu()}
          onSubmit={submit}
          onPrompt={() => trackEmailPrompt(quiz)}
          onClose={close}
        />
      )}
    </>
  );
}
