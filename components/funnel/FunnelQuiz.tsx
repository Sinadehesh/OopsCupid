"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import QuizEngine, { type ResultContext } from "@/components/funnel/QuizEngine";
import WhyPoll from "@/components/features/WhyPoll";
import WhoPoll from "@/components/features/WhoPoll";
import StoryCardBar from "@/components/share/StoryCardBar";
import ComparePanel, { CompareInvite } from "@/components/compare/ComparePanel";
import ManualOffer from "@/components/manual/ManualOffer";
import { priceOf } from "@/lib/pricing";
import { isManualSlug } from "@/lib/manual/catalogue";
import type { ManualPreview } from "@/lib/manual/types";
import { answersFromLetters, funnelRows, lettersOf, readChallenge, type Challenge, type CompareRow } from "@/lib/compare";
import { funnelCard, quizShortName } from "@/lib/share/receipt";
import { croEvent, croOnce } from "@/lib/analytics";
import { funnelQuiz, skuFor } from "@/lib/funnel/registry";
import type { Playbook, PlanPreviewData, ScriptPack, ScriptPreviewData } from "@/lib/funnel/types";
import { currentVia } from "@/lib/creators";
import { soloLabel } from "@/lib/replies/solo";
import ReplyOffer from "@/components/offers/ReplyOffer";
import { countStep } from "@/lib/funnelCount";
import {
  trackCheckoutClick,
  trackCheckoutOpen,
  trackEmailPrompt,
  trackEmailSkip,
  trackEmailSubmit,
  trackPaywallView,
  trackQuizComplete,
  trackQuizHalfway,
  trackQuizStart,
  trackResultView,
  trackShare,
} from "@/lib/track";

const SITE = "https://www.oopscupid.com";

/**
 * The funnel quiz on a live page, wired to the site's money path.
 *
 * - Checkout posts only a SKU to /api/checkout; prices are server-side.
 * - What she owns comes from the signed cookie via /api/access.
 * - The paid content itself (playbooks, script pack) is NOT in this bundle:
 *   it is fetched from /api/funnel/content, which checks the cookie again.
 * - Answers are saved in localStorage by the engine, so the result is still
 *   there when Stripe sends her back through /unlocked.
 * - What the result sells follows the quiz's bucket (lib/pricing.ts):
 *   pure_comedy     the story card, The Owner's Manual where the quiz has one, a
 *                   challenge link and the $2.99 Compare & Roast, never the
 *                   breakdown, the scripts or a programme
 *   relatable_pain  the tactical breakdown and scripts, then sharing
 */
export default function FunnelQuiz({
  slug,
  preview,
  planPreview,
  manuals,
}: {
  slug: string;
  preview?: ScriptPreviewData;
  planPreview?: PlanPreviewData;
  /** The look inside each result's Owner's Manual, where this quiz sells one. */
  manuals?: Record<string, ManualPreview>;
}) {
  const quiz = funnelQuiz(slug)!;
  const comedy = quiz.bucket === "pure_comedy";
  const [owned, setOwned] = useState<string[]>([]);
  const [ownsCompare, setOwnsCompare] = useState(false);
  const [ownsManual, setOwnsManual] = useState(false);
  // A challenge link: someone else's answers in ?vs= (lib/compare). Comedy quizzes only.
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const questionIds = useMemo(() => quiz.questions.map((q) => q.id), [quiz]);

  useEffect(() => {
    if (!comedy) return;
    const c = readChallenge(window.location.search, window.location.hash, { kind: "funnel", questionIds });
    if (!c) return;
    // Read from the address after mount: the server renders the page without it.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChallenge(c);
    croOnce(`p2:${slug}:${c.vs}`, () => croEvent("challenge_opened_by_player2", slug, { extra: { mode: c.mode } }));
  }, [comedy, slug, questionIds]);
  const [content, setContent] = useState<{ playbooks?: Record<string, Playbook> | null; scriptPack?: ScriptPack | null }>();
  const [pending, setPending] = useState(false);
  // The email pop-up shows only once the site can send (RESEND_API_KEY set in Vercel).
  const [emailOn, setEmailOn] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/email/status", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d?.enabled) setEmailOn(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const onEmailCapture = useCallback(
    async (email: string, opts: { newsletter: boolean; resultId: string }) => {
      const res = await fetch("/api/email/result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, quiz: slug, result: opts.resultId, newsletter: opts.newsletter }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => null);
        throw new Error(d?.error ?? "We couldn't send it just now. Please try again in a minute.");
      }
    },
    [slug]
  );

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/access", { cache: "no-store" });
        const d = res.ok ? await res.json().catch(() => null) : null;
        if (cancelled || !d) return;
        const reads: string[] = Array.isArray(d.reads) ? d.reads : [];
        if (reads.includes(`${slug}:compare`)) setOwnsCompare(true);
        if (reads.includes(`${slug}:manual`)) setOwnsManual(true);
        const ids: string[] = [];
        // The $19.99 report unlocks every report on the site, this one included, and a
        // Quick Read bought here before this page became a funnel quiz still counts.
        if (d.premiumReport || reads.includes(`${slug}:breakdown`) || reads.includes(slug)) ids.push(quiz.unlock.id);
        if (d.premiumReport || reads.includes(`${slug}:scripts`)) ids.push(quiz.orderBump.id);
        if (ids.length === 0) return;
        setOwned(ids);
        setPending(true);
        const c = await fetch(`/api/funnel/content?slug=${encodeURIComponent(slug)}`, { cache: "no-store" });
        const data = c.ok ? await c.json().catch(() => null) : null;
        if (!cancelled && data) setContent({ playbooks: data.playbooks, scriptPack: data.scriptPack });
      } catch {
        /* fail closed: nothing unlocked */
      } finally {
        if (!cancelled) setPending(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug, quiz.unlock.id, quiz.orderBump.id]);

  const onCheckout = useCallback(
    async (items: { item_id: string }[]) => {
      const sku = skuFor(
        quiz,
        items.map((i) => i.item_id)
      );
      const path = `/${slug}`;
      trackCheckoutClick(path, sku);
      let res: Response;
      try {
        res = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sku, returnTo: path, via: currentVia() }),
        });
      } catch {
        countStep("checkout_failed", slug);
        throw new Error("Couldn't reach checkout. Check your connection and try again.");
      }
      // The static export (GitHub Pages / the Android app) has no API routes: hosts answer
      // 404 or 405, often with an HTML page. Send her to the website to pay there.
      const json = (res.headers.get("content-type") ?? "").includes("application/json");
      if (res.status === 404 || res.status === 405 || !json) {
        window.location.href = `${SITE}${path}`;
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.url) {
        countStep("checkout_failed", slug);
        throw new Error(data?.error ?? "Checkout is unavailable right now. Please try again.");
      }
      countStep("checkout_ready", slug);
      window.location.href = data.url;
      // Keep the button busy while the browser leaves for Stripe; give up after a few seconds.
      await new Promise((r) => setTimeout(r, 5000));
    },
    [quiz, slug]
  );

  // Same funnel names the rest of the site reports, so the dashboards line up.
  const onEvent = useCallback(
    (event: string, p: Record<string, unknown>) => {
      const result = String(p.result_id ?? "");
      if (event === "quiz_start") trackQuizStart(slug);
      else if (event === "quiz_progress") trackQuizHalfway(slug, quiz.questions.length);
      else if (event === "quiz_complete") trackQuizComplete(slug, quiz.questions.length);
      else if (event === "result_view") trackResultView(slug, result);
      else if (event === "paywall_view") trackPaywallView(slug, result);
      // The paywall's main button was at least half on screen (paywall_view fires on its first pixel).
      else if (event === "paywall_cta_seen") countStep("paywall_cta_seen", slug);
      else if (event === "checkout_open") trackCheckoutOpen(slug, String(p.item_id ?? ""));
      else if (event === "email_optin") trackEmailSubmit(slug);
      else if (event === "email_prompt") trackEmailPrompt(slug);
      else if (event === "email_skip") trackEmailSkip(slug);
      else if (event === "share_success" || (event === "share_click" && p.method === "text")) trackShare(slug, String(p.method ?? "image"));
      // "What stopped you?" after "No thanks" on the paywall: nobuy_price / _unsure / _fun / _trust.
      else if (event === "decline_reason") countStep(`nobuy_${String(p.reason ?? "")}`, slug);
      // "Did we get it right?" under the verdict: rate_yes / rate_partly / rate_no.
      else if (event === "accuracy_rate") countStep(`rate_${String(p.rating ?? "")}`, slug);
    },
    [slug, quiz.questions.length]
  );

  const ownsBreakdown = owned.includes(quiz.unlock.id);

  // The story card and the challenge buttons, after the verdict and the matching offer.
  const renderSharing = useCallback(
    ({ answers, result }: ResultContext) => (
      <StoryCardBar
        card={funnelCard(quiz, answers, result, `oopscupid.com/${slug}`)}
        slug={slug}
        quizName={quizShortName(quiz)}
        challengeVs={comedy ? lettersOf(questionIds, answers) || undefined : undefined}
      />
    ),
    [quiz, slug, comedy, questionIds]
  );

  const compareFor = useCallback(
    (answers: ResultContext["answers"]) => {
      if (!challenge) return null;
      const theirs = answersFromLetters(questionIds, challenge.vs)!;
      const rows = funnelRows(quiz.questions, theirs, answers);
      // A quiz about a friend never puts quotes about her on a card that gets posted.
      const cardRows: CompareRow[] | undefined =
        quiz.shareMode === "about-friend"
          ? quiz.questions.map((q, i) => ({ ...rows[i], a: quiz.patternNames[theirs[q.id]], b: quiz.patternNames[answers[q.id]] }))
          : undefined;
      return (
        <ComparePanel
          slug={slug}
          quizName={quizShortName(quiz)}
          kind="funnel"
          challenge={challenge}
          me={lettersOf(questionIds, answers)}
          rows={rows}
          cardRows={cardRows}
          owned={ownsCompare}
        />
      );
    },
    [challenge, questionIds, quiz, slug, ownsCompare]
  );

  // Comedy: what fits the joke, in place of the breakdown paywall (a breakdown bought before Dec 17 still opens).
  // Someone who came from a challenge sees that first. Everyone else gets a solo purchase option, then the challenge.
  const renderOffer = useCallback(
    ({ answers, result }: ResultContext) => {
      const letters = lettersOf(questionIds, answers);
      const manual = manuals?.[result.id];
      return (
        compareFor(answers) ?? (
          <>
            {manual && isManualSlug(slug) && (
              <ManualOffer key={result.id} slug={slug} type={result.id} letters={letters.toLowerCase()} preview={manual} owned={ownsManual} />
            )}
            {!isManualSlug(slug) && <ReplyOffer slug={slug} />}
            <CompareInvite slug={slug} quizName={quizShortName(quiz)} vs={letters} />
          </>
        )
      );
    },
    [compareFor, slug, quiz, questionIds, manuals, ownsManual]
  );

  return (
    <QuizEngine
      quiz={quiz}
      owned={owned}
      content={content}
      contentPending={pending}
      scriptPreview={preview}
      planPreview={planPreview}
      introOffer={
        ownsBreakdown ? undefined
          : manuals && isManualSlug(slug) && !challenge
            ? `Optional gift · Print an Owner’s Manual for ${priceOf("ownersManual")}`
            : comedy && !challenge
              ? `Optional · ${soloLabel}`
              : comedy
                ? `Optional · Compare & Roast for ${priceOf("compare")} after you both play`
                : `Optional · Your breakdown and 7-day plan for ${priceOf("tactical")}`
      }
      notice={
        challenge
          ? `⚔️ ${challenge.name || "Someone"} sent you this. Answer it yourself, then see every answer you two disagreed on.`
          : ownsBreakdown
            ? "✅ You already have access here. Take the quiz and your full breakdown opens at the end."
            : undefined
      }
      onCheckout={onCheckout}
      onEvent={onEvent}
      onEmailCapture={emailOn ? onEmailCapture : undefined}
      currency={{ symbol: "$", code: "USD" }}
      shareUrl={`${SITE}/${slug}`}
      guarantee="Not useful? Email us within 7 days for a full refund, no questions asked."
      showFaq={false}
      renderSharing={renderSharing}
      renderOffer={comedy && !ownsBreakdown ? renderOffer : undefined}
      afterResult={
        <>
          <WhyPoll quiz={slug} />
          <WhoPoll quiz={slug} />
        </>
      }
    />
  );
}
