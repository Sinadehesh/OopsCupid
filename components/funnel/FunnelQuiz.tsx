"use client";

import { useCallback, useEffect, useState } from "react";
import QuizEngine from "@/components/funnel/QuizEngine";
import { funnelQuiz, skuFor } from "@/lib/funnel/registry";
import { currentVia } from "@/lib/creators";
import {
  trackCheckoutClick,
  trackPaywallView,
  trackQuizComplete,
  trackQuizHalfway,
  trackQuizStart,
  trackResultView,
  trackShare,
} from "@/lib/track";

/**
 * The funnel quiz on a live page, wired to the site's money path:
 * checkout posts only a SKU to /api/checkout (prices are server-side), and
 * what she owns comes from the signed cookie via /api/access, never from
 * localStorage. Answers are saved in localStorage by the engine, so the
 * result is still there when Stripe sends her back through /unlocked.
 */
export default function FunnelQuiz({ slug }: { slug: string }) {
  const quiz = funnelQuiz(slug)!;
  const [owned, setOwned] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/access", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (cancelled || !d) return;
        const reads: string[] = Array.isArray(d.reads) ? d.reads : [];
        const ids: string[] = [];
        // The €9.99 report unlocks every report on the site, this one included.
        if (d.premiumReport || reads.includes(slug)) ids.push(quiz.unlock.id);
        if (d.premiumReport || reads.includes(`${slug}:scripts`)) ids.push(quiz.orderBump.id);
        setOwned(ids);
      })
      .catch(() => {
        /* fail closed: nothing unlocked */
      });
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
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sku, returnTo: path, via: currentVia() }),
      });
      // The static export (GitHub Pages / the Android app) has no API routes.
      if (res.status === 404) {
        window.location.href = `https://www.oopscupid.com${path}`;
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.url) throw new Error(data?.error ?? "Checkout is unavailable right now. Please try again.");
      window.location.href = data.url;
      // Keep the modal busy while the browser leaves for Stripe.
      await new Promise(() => {});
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
      else if (event === "share_success" || (event === "share_click" && p.method === "text")) trackShare(slug, String(p.method ?? "image"));
    },
    [slug, quiz.questions.length]
  );

  return (
    <QuizEngine
      quiz={quiz}
      owned={owned}
      onCheckout={onCheckout}
      onEvent={onEvent}
      currency={{ symbol: "€", code: "EUR" }}
      shareUrl={`https://www.oopscupid.com/${slug}`}
      guarantee="Not useful? Email us within 7 days for a full refund, no questions asked."
      showFaq={false}
    />
  );
}
