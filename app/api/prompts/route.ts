import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, ownsPromptPack, readAccessToken } from "@/lib/stripe/access";
import { buildPack, cleanAnswers, previewOf } from "@/lib/prompts/engine";
import { MIN_SLOTS } from "@/lib/prompts/questions";

export const dynamic = "force-dynamic";

/**
 * THE HINGE PROMPT WRITER (Dec 18, 2026).
 *
 * POST { answers, seed? } with her answers to the writer's questions.
 * Everyone gets her vibe and three answers; the whole Prompt Pack (every
 * prompt in three tones, openers and bios) only goes to someone whose signed
 * cookie holds "prompts:pack". The pack is written here, from her answers,
 * by lib/prompts/engine.ts: no AI, nothing stored, nothing that costs money.
 */
export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as { answers?: unknown; seed?: unknown } | null;
  const answers = cleanAnswers(body?.answers);
  if (!answers) {
    return NextResponse.json(
      { error: `Answer at least ${MIN_SLOTS} of the questions so I have something to write from.` },
      { status: 422, headers: { "Cache-Control": "no-store" } }
    );
  }
  const seed = typeof body?.seed === "number" && Number.isInteger(body.seed) && body.seed >= 0 && body.seed < 1000 ? body.seed : 0;
  const claims = readAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
  // The free preview never moves with the seed, so it can't be shuffled into the whole pack.
  const result = ownsPromptPack(claims) ? buildPack(answers, seed) : previewOf(buildPack(answers, 0));
  return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
}
