import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, readAccessToken } from "@/lib/stripe/access";
import { compareKindOf } from "@/lib/monetization";
import { FUNNEL_QUIZZES } from "@/lib/funnel/registry";
import { TICK_TESTS } from "@/lib/quizzes/tickTests";
import { answersFromLetters, cleanName, funnelRows, selectedFromMask, summarise, tickRows, type CompareRow } from "@/lib/compare";
import { roastFor } from "@/lib/compare/roast";
import type { QuizDefinition } from "@/lib/funnel/types";

export const dynamic = "force-dynamic";

/**
 * COMPARE & ROAST, the paid half (Dec 17, 2026). Released only to someone
 * whose signed cookie holds "<slug>:compare" (the $2.99 unlock, sku "compare").
 *
 * POST { slug, vs, me, n?, m? }
 *   vs  the answers in the link (the person who sent it)
 *   me  the answers of the person looking (from their own quiz)
 *   n   the sender's name, m "p" (partner) or "f" (friend)
 *
 * Both answer sets are rebuilt against the server's own copy of the quiz, so
 * nothing the browser sends is trusted beyond "which option did they pick".
 * Nothing is stored: the answers live in the link and the visitor's browser.
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const slug = typeof body?.slug === "string" ? body.slug.replace(/^\/+/, "") : "";
  const kind = compareKindOf(slug);
  if (!kind) return NextResponse.json({ error: "This quiz has no Compare & Roast." }, { status: 404 });

  const claims = readAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
  if (!claims?.reads?.includes(`${slug}:compare`)) {
    return NextResponse.json({ error: "Not unlocked." }, { status: 403 });
  }

  let rows: CompareRow[] | null = null;
  const spice: Record<number, number> = {};
  if (kind === "funnel") {
    const quiz = (FUNNEL_QUIZZES as Record<string, QuizDefinition>)[slug];
    const ids = quiz.questions.map((q) => q.id);
    const a = answersFromLetters(ids, body?.vs);
    const b = answersFromLetters(ids, body?.me);
    if (a && b) {
      rows = funnelRows(quiz.questions, a, b);
      quiz.questions.forEach((q, i) => {
        const pa = q.options.find((o) => o.key === a[q.id])?.points ?? 0;
        const pb = q.options.find((o) => o.key === b[q.id])?.points ?? 0;
        spice[i + 1] = Math.abs(pa - pb);
      });
    }
  } else {
    const test = TICK_TESTS.find((t) => t.slug === slug)!;
    const ids = test.items.map((i) => i.id);
    const a = selectedFromMask(ids, body?.vs);
    const b = selectedFromMask(ids, body?.me);
    if (a && b) rows = tickRows(test.items, a, b);
  }
  if (!rows) return NextResponse.json({ error: "Those answers don't match this quiz." }, { status: 400 });

  const summary = summarise(rows);
  const roast = roastFor({
    kind,
    slug,
    rows,
    band: summary.band,
    mode: body?.m === "p" ? "partner" : "friend",
    sender: cleanName(body?.n),
    spice,
  });
  return NextResponse.json(
    { summary: { same: summary.same, total: summary.total, disagreed: summary.disagreed }, ...roast },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
