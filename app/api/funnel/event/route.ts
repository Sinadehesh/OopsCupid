import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { FUNNEL_EVENTS, FUNNEL_SOURCES } from "@/lib/funnelCount";

export const dynamic = "force-dynamic";

/**
 * Counts one funnel step: adds 1 to today's row for (step, quiz, source).
 * Aggregates only. No cookies, no ids, no IP or anything personal is stored,
 * so it needs no consent banner and holds nothing worth stealing.
 *
 * Read the funnel with:
 *   SELECT event, sum(n) FROM "FunnelCount" WHERE day > now() - interval '14 days'
 *   GROUP BY event ORDER BY 2 DESC;
 */
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|bingpreview/i;
// ":" lets homepage taps keep their button name (problem:x, flagship:x, xmas-band:x); it was dropped before Dec 13.
const QUIZ = /^[a-z0-9][a-z0-9/_:-]{0,79}$/;

export async function POST(req: NextRequest) {
  try {
    if (BOT.test(req.headers.get("user-agent") ?? "")) return new NextResponse(null, { status: 204 });
    const body = (await req.json().catch(() => null)) as { e?: unknown; q?: unknown; s?: unknown } | null;
    const e = typeof body?.e === "string" ? body.e : "";
    if (!FUNNEL_EVENTS.includes(e as (typeof FUNNEL_EVENTS)[number])) return new NextResponse(null, { status: 204 });
    const rawQ = typeof body?.q === "string" ? body.q.toLowerCase().replace(/^\/+/, "") : "";
    const q = QUIZ.test(rawQ) ? rawQ : "";
    const s = typeof body?.s === "string" && FUNNEL_SOURCES.includes(body.s as (typeof FUNNEL_SOURCES)[number]) ? body.s : "";
    await prisma.$executeRaw`
      INSERT INTO "FunnelCount" ("day", "event", "quiz", "source", "n")
      VALUES (CURRENT_DATE, ${e}, ${q}, ${s}, 1)
      ON CONFLICT ("day", "event", "quiz", "source") DO UPDATE SET "n" = "FunnelCount"."n" + 1`;
  } catch (err) {
    console.error("[funnel/event]", err instanceof Error ? err.message : err);
  }
  // Always quiet: counting must never break a page.
  return new NextResponse(null, { status: 204 });
}
