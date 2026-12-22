import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, ownsManual, readAccessToken } from "@/lib/stripe/access";
import { isManualSlug } from "@/lib/manual/catalogue";
import { manualFor } from "@/lib/manual/content";

export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };

/**
 * THE OWNER'S MANUAL (Dec 22, 2026): the paid text.
 *
 * GET ?quiz=<slug>&type=<result>. Only a signed cookie holding
 * "<slug>:manual" gets it, still with its {name} tokens: names, photos and
 * notes are filled in on the buyer's device and never reach the server.
 *
 * `keep` is the buyer's own way back in: Stripe's success link for this
 * purchase, for opening the manual in another browser (an app's built-in
 * browser often can't save files). It is checked with Stripe again there.
 */
export async function GET(req: NextRequest) {
  const quiz = req.nextUrl.searchParams.get("quiz");
  const type = req.nextUrl.searchParams.get("type") ?? "";
  if (!isManualSlug(quiz)) return NextResponse.json({ error: "Unknown manual." }, { status: 404, headers: noStore });
  const claims = readAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
  if (!ownsManual(claims, quiz)) return NextResponse.json({ owned: false }, { status: 402, headers: noStore });
  const manual = manualFor(quiz, type);
  // Owned, but no such result: the page asks which one she wants.
  if (!manual) return NextResponse.json({ owned: true }, { headers: noStore });
  const keep = claims?.sku === "owners-manual" ? `/unlocked?session_id=${encodeURIComponent(claims.sid)}` : undefined;
  return NextResponse.json({ owned: true, manual, keep }, { headers: noStore });
}
