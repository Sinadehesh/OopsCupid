import { NextResponse } from "next/server";
import { aiHealth, type Health } from "@/lib/ai/client";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 30;

/**
 * GET /api/ai/status: can the paid reads be written right now?
 *
 * Asks each AI provider one tiny question and says which model answered, so a
 * retired model or an empty account shows up here before a buyer meets it. The
 * $4.99 offer (components/tick/QuickRead.tsx) hides itself when `ok` is false.
 * Nothing secret in it: provider, model, an HTTP status and the time taken.
 *
 * Kept for ten minutes (one when it failed) here and at the CDN, so it costs a
 * few tokens an hour however many people open a page.
 */
let kept: { until: number; health: Health } | null = null;

export async function GET() {
  if (!kept || Date.now() > kept.until) {
    const health = await aiHealth();
    if (!health.ok) console.error("[ai/status] no AI provider answers:", JSON.stringify(health.checks));
    kept = { until: Date.now() + (health.ok ? 600_000 : 60_000), health };
  }
  const { health } = kept;
  return NextResponse.json(health, { headers: { "Cache-Control": `public, max-age=0, s-maxage=${health.ok ? 600 : 60}` } });
}
